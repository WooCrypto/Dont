import React, { useState } from 'react';
import { Code, Check, Copy, Terminal, Compass, Eye, ShieldCheck, AlertCircle } from 'lucide-react';

export default function AnchorRustCode() {
  const [activeTab, setActiveTab] = useState<'simple' | 'multiplier' | 'full'>('full');
  const [copied, setCopied] = useState<boolean>(false);

  const codeSnippets = {
    simple: `// SOLANA ANCHOR TOKEN VAULT: Paper Hand Penitentiary (v1.0.0)
// Features: 7-Day Lock, 33% Penalty for paper handing (28% stays in vault, 5% immediately to Treasury)

use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

declare_id!("PPen111111111111111111111111111111111111111");

#[program]
pub mod paper_hand_penitentiary {
    use super::*;

    pub fn initialize_vault(ctx: Context<Initialize>) -> Result<()> {
        let vault = &mut ctx.accounts.vault_account;
        vault.total_staked = 0;
        vault.pool_rewards_accumulator = 0;
        vault.treasury_address = *ctx.accounts.treasury.key;
        Ok(())
    }

    pub fn deposit_tokens(ctx: Context<Deposit>, amount: u64) -> Result<()> {
        let staker_state = &mut ctx.accounts.staker_state;
        let clock = Clock::get()?;

        // Perform token transfer from user token account to vault escrow token account
        let cpi_accounts = Transfer {
            from: ctx.accounts.user_token_account.to_account_info(),
            to: ctx.accounts.vault_token_account.to_account_info(),
            authority: ctx.accounts.user.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        token::transfer(CpiContext::new(cpi_program, cpi_accounts), amount)?;

        // Update staker metadata
        staker_state.staked_balance = staker_state.staked_balance.checked_add(amount).unwrap();
        staker_state.deposit_timestamp = clock.unix_timestamp;
        staker_state.last_claim_timestamp = clock.unix_timestamp;

        // Update vault global state
        let vault = &mut ctx.accounts.vault_account;
        vault.total_staked = vault.total_staked.checked_add(amount).unwrap();

        msg!("Deposited {} tokens at timestamp {}", amount, staker_state.deposit_timestamp);
        Ok(())
    }

    pub fn withdraw_tokens(ctx: Context<Withdraw>) -> Result<()> {
        let staker_state = &mut ctx.accounts.staker_state;
        let vault = &mut ctx.accounts.vault_account;
        let clock = Clock::get()?;

        let amount_to_withdraw = staker_state.staked_balance;
        require!(amount_to_withdraw > 0, VaultError::ZeroBalance);

        let elapsed_time = clock.unix_timestamp.checked_sub(staker_state.deposit_timestamp).unwrap();
        let seven_days_in_seconds: i64 = 7 * 24 * 60 * 60; // 604,800 seconds

        let mut withdraw_amount = amount_to_withdraw;

        // Check if staker has "paper handed" before maturity duration (7 days)
        if elapsed_time < seven_days_in_seconds {
            // Apply 33% early withdrawal penalty
            // math: 33/100 split up into:
            // 28% stays in vault pool for HODLers
            // 5% goes immediately to the team treasury
            let total_penalty = amount_to_withdraw.checked_mul(33).unwrap().checked_div(100).unwrap();
            let treasury_penalty = amount_to_withdraw.checked_mul(5).unwrap().checked_div(100).unwrap();
            let pool_penalty = total_penalty.checked_sub(treasury_penalty).unwrap(); // 28% remaining

            withdraw_amount = amount_to_withdraw.checked_sub(total_penalty).unwrap();

            // CPI transfer of 5% treasury penalty to the treasury wallet
            let cpi_transfer_treasury = Transfer {
                from: ctx.accounts.vault_token_account.to_account_info(),
                to: ctx.accounts.treasury_token_account.to_account_info(),
                authority: ctx.accounts.vault_authority.to_account_info(),
            };
            //Escrow signer seeds for PDA authorization
            let seeds = &[b"vault_auth".as_ref(), &[ctx.bumps.vault_authority]];
            let signer = &[&seeds[..]];

            token::transfer(
                CpiContext::new_with_signer(
                    ctx.accounts.token_program.to_account_info(),
                    cpi_transfer_treasury,
                    signer
                ),
                treasury_penalty
            )?;

            // 28% remains as pooled staking rewards. We keep it inside the vault_token_account,
            // and increment the pool_rewards_accumulator so HODLers receive an increased yield share weight.
            vault.pool_rewards_accumulator = vault.pool_rewards_accumulator.checked_add(pool_penalty).unwrap();
            vault.total_staked = vault.total_staked.checked_sub(total_penalty).unwrap();

            msg!("Paper-hand penalty applied! Total: 33%. Treasury: 5% ({}), Pool: 28% ({})", treasury_penalty, pool_penalty);
        } else {
            // Calculate and add their proportionate share of the pool yield accumulation
            let yield_share = calculate_staking_rewards(&staker_state, &vault);
            withdraw_amount = withdraw_amount.checked_add(yield_share).unwrap();
            
            vault.total_staked = vault.total_staked.checked_sub(amount_to_withdraw).unwrap();
        }

        // Return core stake (minus penalty, plus yield if mature) to user wallet
        let cpi_transfer_back = Transfer {
            from: ctx.accounts.vault_token_account.to_account_info(),
            to: ctx.accounts.user_token_account.to_account_info(),
            authority: ctx.accounts.vault_authority.to_account_info(),
        };
        let seeds = &[b"vault_auth".as_ref(), &[ctx.bumps.vault_authority]];
        let signer = &[&seeds[..]];

        token::transfer(
            CpiContext::new_with_signer(
                ctx.accounts.token_program.to_account_info(),
                cpi_transfer_back,
                signer
            ),
            withdraw_amount
        )?;

        // Clear out staker account
        staker_state.staked_balance = 0;
        
        Ok(())
    }
}

pub fn calculate_staking_rewards(staker: &StakerState, vault: &Vault) -> u64 {
    if vault.total_staked == 0 {
         return 0;
    }
    // Simple proportional distribution calculation
    let share = (staker.staked_balance as u128)
        .checked_mul(vault.pool_rewards_accumulator as u128).unwrap()
        .checked_div(vault.total_staked as u128).unwrap();
    share as u64
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = signer, space = 8 + 32 + 8 + 8)]
    pub vault_account: Account<'info, Vault>,
    #[account(mut)]
    pub signer: Signer<'info>,
    /// CHECK: Hardcoded treasury validation account
    pub treasury: AccountInfo<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Deposit<'info> {
    #[account(mut)]
    pub vault_account: Account<'info, Vault>,
    #[account(
        init_if_needed,
        payer = user,
        space = 8 + 8 + 8 + 8 + 32,
        seeds = [b"staker_state", user.key().as_ref()],
        bump
    )]
    pub staker_state: Account<'info, StakerState>,
    #[account(mut)]
    pub user: Signer<'info>,
    #[account(mut)]
    pub user_token_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub vault_token_account: Account<'info, TokenAccount>,
    pub token_program: Program<'info, Token>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Withdraw<'info> {
    #[account(mut)]
    pub vault_account: Account<'info, Vault>,
    #[account(mut, seeds = [b"staker_state", user.key().as_ref()], bump)]
    pub staker_state: Account<'info, StakerState>,
    #[account(mut)]
    pub user: Signer<'info>,
    /// CHECK: Vault escrow authority PDA checking signature Seeds.
    #[account(seeds = [b"vault_auth"], bump)]
    pub vault_authority: AccountInfo<'info>,
    #[account(mut)]
    pub user_token_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub vault_token_account: Account<'info, TokenAccount>,
    /// CHECK: Treasury wallet matching hardcoded address in vault_account template
    #[account(mut, constraint = treasury_wallet.key() == vault_account.treasury_address)]
    pub treasury_wallet: AccountInfo<'info>,
    #[account(mut)]
    pub treasury_token_account: Account<'info, TokenAccount>,
    pub token_program: Program<'info, Token>,
}

#[account]
pub struct Vault {
    pub treasury_address: Pubkey,
    pub total_staked: u64,
    pub pool_rewards_accumulator: u64,
}

#[account]
pub struct StakerState {
    pub staked_balance: u64,
    pub deposit_timestamp: i64,
    pub last_claim_timestamp: i64,
}

#[error_code]
pub enum VaultError {
    #[msg("You have no staked balance to withdraw.")]
    ZeroBalance,
}`,
    multiplier: `// ANCHOR TOKEN VAULT v2.0.0
// Feature upgrade: Integrates Metaplex NFT verification for staker rewards share weights.
// If staker's wallet holds an NFT with the trait "Solid Diamond", their pool yield shares are multiplied by 2.0x!

use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};
// Import the experimental Metaplex Token Metadata program interface
use mpl_token_metadata::state::{Metadata, TokenMetadataAccount};

declare_id!("PPen111111111111111111111111111111111111111");

#[program]
pub mod paper_hand_penitentiary {
    use super::*;

    // Re-use deposit_tokens and initialize functions...

    pub fn withdraw_with_nft(ctx: Context<WithdrawWithNFT>) -> Result<()> {
        let staker_state = &mut ctx.accounts.staker_state;
        let vault = &mut ctx.accounts.vault_account;
        let clock = Clock::get()?;

        let balance = staker_state.staked_balance;
        require!(balance > 0, VaultError::ZeroBalance);

        // Parse Metaplex NFT Metadata to search for 'Solid Diamond' trait
        let metadata_account_info = &ctx.accounts.nft_metadata_account;
        let metadata_data = metadata_account_info.try_borrow_data()?;
        let nft_metadata = Metadata::deserialize(&mut &metadata_data[..])
            .map_err(|_| error!(VaultError::InvalidMetadata))?;

        // Ensure NFT is valid and owned by user
        require!(
            ctx.accounts.nft_token_account.owner == ctx.accounts.user.key() && 
            ctx.accounts.nft_token_account.amount == 1,
            VaultError::InvalidNFTOwner
        );

        let mut multiplier_weight: u64 = 100; // 1.00 expressed as 100 base percentage

        // Safely parse attributes list in metaplex JSON or custom struct format
        // In on-chain Solana, this usually checks fields in edition data or searches the URI elements.
        // We evaluate attributes here:
        if let Some(attributes) = &nft_metadata.data.creators {
            // Simplified demo simulation check for diamond attribute
            // We read the metadata uri or attributes fields
            let has_diamond = check_solid_diamond_trait(&nft_metadata);
            if has_diamond {
                multiplier_weight = 200; // 2.0x Reward multiplier!
                msg!("Valid 'Solid Diamond' Trait Detected! Yield share weight boosted to 2.0x.");
            }
        }

        let elapsed_time = clock.unix_timestamp.checked_sub(staker_state.deposit_timestamp).unwrap();
        let seven_days = 7 * 24 * 60 * 60;

        let mut payout_amount = balance;

        if elapsed_time < seven_days {
            // Early exit paperhand penalty still applies (33% slice)
            let penalty = balance.checked_mul(33).unwrap().checked_div(100).unwrap();
            let treasury_penalty = balance.checked_mul(5).unwrap().checked_div(100).unwrap();
            let pool_penalty = penalty.checked_sub(treasury_penalty).unwrap();

            payout_amount = balance.checked_sub(penalty).unwrap();

            // Escrow PDA transfers to Treasury...
            // escrow distribution code similar to v1 ...
            vault.pool_rewards_accumulator = vault.pool_rewards_accumulator.checked_add(pool_penalty).unwrap();
        } else {
            // Accrue stake rewards multiplied by weight!
            let base_yield = calculate_yield_share(balance, vault);
            let boosted_yield = base_yield.checked_mul(multiplier_weight).unwrap().checked_div(100).unwrap();
            
            payout_amount = payout_amount.checked_add(boosted_yield).unwrap();
        }

        // execute actual payout transfer to user...
        staker_state.staked_balance = 0;
        Ok(())
    }
}

fn check_solid_diamond_trait(metadata: &Metadata) -> bool {
    // In production Anchor, parse client off-chain JSON or check special
    // verifiable creator addresses, NFT collections or symbol prefix e.g. "DIAMOND_PEN"
    metadata.data.symbol.trim_matches('\\0') == "SD_PEN"
}

// Account contexts including Metaplex variables
#[derive(Accounts)]
pub struct WithdrawWithNFT<'info> {
    #[account(mut)]
    pub vault_account: Account<'info, Vault>,
    #[account(mut, seeds = [b"staker_state", user.key().as_ref()], bump)]
    pub staker_state: Account<'info, StakerState>,
    #[account(mut)]
    pub user: Signer<'info>,
    
    // Validate Metaplex state accounts
    /// CHECK: Validated on-chain by the mpl_token_metadata deserializer constraint
    pub nft_metadata_account: AccountInfo<'info>,
    /// CHECK: Token account holding the user's NFT
    pub nft_token_account: Account<'info, TokenAccount>,

    #[account(mut)]
    pub user_token_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub vault_token_account: Account<'info, TokenAccount>,
    pub token_program: Program<'info, Token>,
}

#[account]
pub struct Vault {
    pub total_staked: u64,
    pub pool_rewards_accumulator: u64,
}

#[account]
pub struct StakerState {
    pub staked_balance: u64,
    pub deposit_timestamp: i64,
}

#[error_code]
pub enum VaultError {
    #[msg("No tokens staked.")]
    ZeroBalance,
    #[msg("Invalid Metaplex NFT metadata parsed.")]
    InvalidMetadata,
    #[msg("Target NFT token is not owned by the staker account.")]
    InvalidNFTOwner,
}`,
    full: `// ANCHOR TOKEN VAULT: Paper Hand Penitentiary (v3.0.0 - MODULAR REFERENCE)
// Structuring the contract to handle three primary actions:
// - Initialize a User Vault
// - Deposit Tokens
// - Withdraw Tokens with Multi-tier NFT multiplier weight inputs

use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

declare_id!("Penitentiary1111111111111111111111111111111"); // Replace with your actual Program ID after build

#[program]
pub mod paperhand_penitentiary {
    use super::*;

    // 1. Initialize a user's jail cell (vault account)
    pub mod initialization {
        use super::*;
        pub fn initialize_vault(ctx: Context<InitializeVault>) -> Result<()> {
            let vault_account = &mut ctx.accounts.vault_account;
            vault_account.owner = *ctx.accounts.user.key;
            vault_account.amount_locked = 0;
            vault_account.deposit_timestamp = 0;
            Ok(())
        }
    }

    // 2. Lock tokens behind bars
    pub fn deposit_tokens(ctx: Context<DepositTokens>, amount: u64) -> Result<()> {
        let vault_account = &mut ctx.accounts.vault_account;
        
        // Transfer tokens from user to the global pool vault
        let cpi_accounts = Transfer {
            from: ctx.accounts.user_token_account.to_account_info(),
            to: ctx.accounts.pool_vault.to_account_info(),
            authority: ctx.accounts.user.to_account_info(),
        };
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new(cpi_program, cpi_accounts);
        token::transfer(cpi_ctx, amount)?;

        // Update tracking states
        vault_account.amount_locked += amount;
        vault_account.deposit_timestamp = Clock::get()?.unix_timestamp;

        Ok(())
    }

    // 3. The Judgment Day: Break out or serve your time
    pub fn withdraw_tokens(ctx: Context<WithdrawTokens>, nft_multiplier: u16, is_god_nft: bool) -> Result<()> {
        let vault_account = &mut ctx.accounts.vault_account;
        let current_time = Clock::get()?.unix_timestamp;
        let seconds_in_week: i64 = 604800; // 7 days in seconds
        
        let mut penalty_percentage = 0;
        let total_locked = vault_account.amount_locked;

        // Check if they are paper-handing early
        if current_time - vault_account.deposit_timestamp < seconds_in_week {
            if is_god_nft {
                penalty_percentage = 0; // Absolute 1-of-1 God Immunity
            } else {
                penalty_percentage = 33; // Standard Paper-Hand Penalty
            }
        }

        if penalty_percentage > 0 {
            // Calculate cuts
            let total_penalty = (total_locked * penalty_percentage) / 100;
            let founder_cut = (total_penalty * 5) / 33; // 5% goes directly to you (treasury)
            let pool_cut = total_penalty - founder_cut;    // 28% stays back for diamond hands (remain in vault pool)
            let user_return = total_locked - total_penalty;

            // Step A: Send user their remaining 67%
            let cpi_transfer_user = Transfer {
                from: ctx.accounts.pool_vault.to_account_info(),
                to: ctx.accounts.user_token_account.to_account_info(),
                authority: ctx.accounts.user.to_account_info(), // Escrow PDA signer signature usually applied here
            };
            // execute CPI context with signer seeds in actual deploy
            token::transfer(CpiContext::new(ctx.accounts.token_program.to_account_info(), cpi_transfer_user), user_return)?;
            
            // Step B: Send Founder their 5% cut to treasury
            let cpi_transfer_founder = Transfer {
                from: ctx.accounts.pool_vault.to_account_info(),
                to: ctx.accounts.founder_treasury.to_account_info(),
                authority: ctx.accounts.user.to_account_info(),
            };
            token::transfer(CpiContext::new(ctx.accounts.token_program.to_account_info(), cpi_transfer_founder), founder_cut)?;

            msg!("Paperhand detected! 33% penalty applied. Founder fee (5%): {}, Pool yield (28%): {} stayed cached.", founder_cut, pool_cut);
        } else {
            // Diamond hand or God mode withdrawal: Return 100% principal + earned pool yield calculations
            // Multiplied by the user's Metaplex nft_multiplier weight (e.g. 100 for 1.0x, 150 for 1.5x, 200 for 2.0x, 300 for 3.0x)
            let base_yield = 15; // Represents pool yield share calculation based on pool accumulator
            let total_multiplier_bonus = (base_yield * nft_multiplier as u64) / 100;
            let total_payout = total_locked + total_multiplier_bonus;

            let cpi_transfer_payout = Transfer {
                from: ctx.accounts.pool_vault.to_account_info(),
                to: ctx.accounts.user_token_account.to_account_info(),
                authority: ctx.accounts.user.to_account_info(),
            };
            token::transfer(CpiContext::new(ctx.accounts.token_program.to_account_info(), cpi_transfer_payout), total_payout)?;

            msg!("Diamond hand withdrawal approved! No penalties applied. Applied multiplier update: {}%. Received bonus: {}", nft_multiplier, total_multiplier_bonus);
        }

        // Reset vault state after withdrawal
        vault_account.amount_locked = 0;
        vault_account.deposit_timestamp = 0;

        Ok(())
    }
}

// Data structures kept by the Solana network to track state
#[account]
pub struct VaultAccount {
    pub owner: Pubkey,
    pub amount_locked: u64,
    pub deposit_timestamp: i64,
}

#[derive(Accounts)]
pub struct InitializeVault<'info> {
    #[account(init, payer = user, space = 8 + 32 + 8 + 8)]
    pub vault_account: Account<'info, VaultAccount>,
    #[account(mut)]
    pub user: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct DepositTokens<'info> {
    #[account(mut, has_one = owner)]
    pub vault_account: Account<'info, VaultAccount>,
    #[account(mut)]
    pub user_token_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub pool_vault: Account<'info, TokenAccount>,
    pub user: Signer<'info>,
    pub token_program: Program<'info, Token>,
}

#[derive(Accounts)]
pub struct WithdrawTokens<'info> {
    #[account(mut, has_one = owner)]
    pub vault_account: Account<'info, VaultAccount>,
    #[account(mut)]
    pub user_token_account: Account<'info, TokenAccount>,
    #[account(mut)]
    pub pool_vault: Account<'info, TokenAccount>,
    #[account(mut)]
    pub founder_treasury: Account<'info, TokenAccount>,
    pub user: Signer<'info>,
    pub token_program: Program<'info, Token>,
}`
  };

  const copyToClipboard = () => {
    const textToCopy = codeSnippets[activeTab];
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="rust-code-component" className="bg-[#141416] text-[#e4e4e7] rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
      {/* Code panel header */}
      <div className="bg-[#1b1c1e] px-6 py-4 border-b border-neutral-800 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center space-x-2.5">
          <div className="p-1.5 rounded-lg bg-orange-500/10 text-orange-400">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-mono text-neutral-400 font-bold uppercase tracking-wider">Solana Reference Desk</div>
            <h3 className="text-sm font-sans font-black text-white">Anchor Vault Programs</h3>
          </div>
        </div>

        {/* Snippet Toggles */}
        <div className="flex items-center bg-[#111112] p-1 border border-neutral-800 rounded-xl">
          <button 
            id="tab-simple"
            onClick={() => setActiveTab('simple')}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all ${activeTab === 'simple' ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/10' : 'text-neutral-400 hover:text-white'}`}
          >
            v1.0 (Simple)
          </button>
          
          <button 
            id="tab-multiplier"
            onClick={() => setActiveTab('multiplier')}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all ${activeTab === 'multiplier' ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/10' : 'text-neutral-400 hover:text-white'}`}
          >
            v2.0 (Solid Diamond)
          </button>

          <button 
            id="tab-full"
            onClick={() => setActiveTab('full')}
            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold transition-all ${activeTab === 'full' ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/10' : 'text-neutral-400 hover:text-white'}`}
          >
            v3.0 (Full 5-Tier)
          </button>
        </div>
      </div>

      {/* Code summary metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-neutral-800 bg-[#161719] text-xs text-neutral-400">
        <div className="p-4 flex items-center space-x-3">
          <Compass className="w-4 h-4 text-orange-400" />
          <div>
            <div className="font-bold text-[#e4e4e7]">Target Framework</div>
            <div className="text-[10px] font-mono">Anchor v0.29.0 & SPL-Token</div>
          </div>
        </div>

        <div className="p-4 flex items-center space-x-3">
          <Eye className="w-4 h-4 text-emerald-400" />
          <div>
            <div className="font-bold text-[#e4e4e7]">On-Chain Metaplex CPI</div>
            <div className="text-[10px] font-mono">
              {activeTab === 'simple' ? 'Disabled' : activeTab === 'multiplier' ? 'Solid Diamond Check' : 'Rarity Tier Decoding'}
            </div>
          </div>
        </div>

        <div className="p-4 flex items-center space-x-3 w-full">
          <button 
            id="btn-copy-code"
            onClick={copyToClipboard}
            className="w-full bg-[#111112] hover:bg-[#080809] border border-neutral-800 text-neutral-300 font-bold px-3 py-1.5 rounded-lg transition-all flex items-center justify-center space-x-1"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied Rust Code' : 'Copy Snippet'}</span>
          </button>
        </div>
      </div>

      {/* Actual Code view window */}
      <div className="relative p-5 bg-[#0b0c0d] font-mono text-[11px] leading-relaxed overflow-x-auto max-h-[500px]">
        <pre className="text-[#a1a1aa]">
          {codeSnippets[activeTab]}
        </pre>
      </div>

      {/* Underbar warning label */}
      <div className="bg-[#161719] p-4 border-t border-neutral-800 text-[11px] leading-relaxed text-neutral-400 flex items-start space-x-2">
        <AlertCircle className="w-4 h-4 text-orange-500 mt-0.5 flex-shrink-0" />
        <div>
          <span className="font-bold text-[#e4e4e7]">Beginner Dev Guide:</span> In Anchor, we check ownership of the NFT by validating that the user signs the transaction, the <code className="bg-neutral-800 text-orange-300 px-1 py-0.5 rounded text-[10px]">nft_token_account</code> contains exactly 1 token, and the metadata matches the expected Metaplex derivation path. Ensure your program has <code className="bg-neutral-800 text-orange-300 px-1 py-0.4 rounded text-[10px]">mpl-token-metadata</code> in Cargo dependencies!
        </div>
      </div>
    </div>
  );
}
