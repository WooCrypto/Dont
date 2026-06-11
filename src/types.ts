export interface NFTAttribute {
  trait_type: string;
  value: string;
}

export interface NFTMetadata {
  name: string;
  description: string;
  image: string;
  attributes: NFTAttribute[];
}

export interface StakerAccount {
  depositedAmount: number;
  depositTimestamp: number; // UNIX timestamp in seconds
  lastClaimTimestamp: number;
  multiplier: number;
  penaltyBypass: boolean; // bypasses standard 7D penalty cooldown
  penaltyReduction: number; // e.g. 0% is full bypass
  accumulatedRewards: number;
}

export interface LedgerTransaction {
  id: string;
  signature: string;
  timestamp: number;
  type: 'DEPOSIT' | 'WITHDRAW_EARLY' | 'WITHDRAW_MATURE' | 'YIELD_SHARE' | 'NFT_MINT' | 'NFT_EQUIP';
  wallet: string;
  amount: number;
  penaltyApplied?: number;
  treasuryShare?: number;
  poolShare?: number;
  details: string;
  status: 'SUCCESS' | 'FAILED';
}

export const TRAIT_LIBRARIES = {
  Background: {
    Common: ["Dull Concrete", "Dim Dungeon", "Institutional Gray"],
    Rare: ["Matrix Code Rain", "Retro Vaporwave Grid", "Infrared Night-Vision"],
    Epic: ["Glowing Bitcoin Orange", "Sol-Summer Purple Gradient", "Glitch Matrix"],
    Legendary: ["Hyper-Speed Space Warp", "Emerald Green Candlesticks"]
  },
  Cell: {
    Common: ["Rusty Iron Bars", "Cracked Wooden Planks"],
    Rare: ["Brushed Chrome", "High-Tech Polycarbonate Glass Tubes"],
    Epic: ["Neon Plasma Laser Beams", "Carbon Fiber Mesh"],
    Legendary: ["24K Solid Gilded Gold", "Sparkling Diamond Pillars"]
  },
  Body: {
    Common: ["Crumpled Loose-Leaf Notebook", "Cardboard Box"],
    Rare: ["Polished Redwood", "Frosted Safe-Deposit Glass"],
    Epic: ["Liquid Mercury Mirror", "Matte Black Stealth Carbon"],
    Legendary: ["Flawless Chiseled Diamond", "Shimmering Gold Leaf"]
  },
  Eyes: {
    Common: ["Crying Red Eyes", "Panic Wide Eyes", "Sweat-Drop Face"],
    Rare: ["Pit Viper Shades", "8-Bit Deal With It Sunglasses", "Clout Goggles"],
    Epic: ["Cyberpunk VR Visor", "Glowing Emerald Laser Eyes", "Pure Faith Blindfold"],
    Legendary: ["Solid Gold Aviators", "Diamond-Encrusted Frames"]
  },
  Accessory: {
    Common: ["Anxious Finger Biting", "Paper Handcuffs"],
    Rare: ["Mint Disposable Vape", "Rolled Blunt"],
    Epic: ["HODL Protest Sign", "Gold Ethereum Chain"],
    Legendary: ["Smoking a Ledger Cigar", "Holding the Crown"]
  }
};

export const GOD_METADATA_PRESET: NFTMetadata = {
  name: "Paperhand Penitentiary #777 (THE WARDEN)",
  description: "The absolute 1-of-1 ruler of the Paperand Penitentiary ecosystem. Granted permanent immunity from early unstaking penalties and commands a 3.0x pool yield multiplier.",
  image: "https://arweave.net/YOUR_GOD_IMAGE_HASH",
  attributes: [
    { trait_type: "Tier", value: "God" },
    { trait_type: "Multiplier", value: "3.0" },
    { trait_type: "Penalty Code", value: "Immune" },
    { trait_type: "Background", value: "Holy Ethereal Golden Aura" },
    { trait_type: "Cell Structure", value: "Open Divine Gates" },
    { trait_type: "Body Texture", value: "Iridescent Cosmic Hologram" },
    { trait_type: "Eyes", value: "Ascended Third Eye" },
    { trait_type: "Accessory", value: "Key to the City" }
  ]
};

// Procedural NFT Builder mimicking the python randomness EXACTLY!
export function generateProceduralNFT(tokenId: number, customSeed?: number): NFTMetadata {
  if (tokenId === 777) {
    return GOD_METADATA_PRESET;
  }

  // Consistent hashing based on token ID (so reloading same token ID gets the same traits!)
  const seed = customSeed !== undefined ? customSeed : tokenId;
  
  // Custom pseudo-random based on seed
  const lcg = (s: number) => {
    return function() {
      s = (s * 1664525 + 1013904223) % 4294967296;
      return s / 4294967296;
    };
  };

  const rand = lcg(seed);

  const roll = rand();
  let tier: 'Common' | 'Rare' | 'Epic' | 'Legendary' = 'Common';
  let multiplier = '1.0';
  let penalty = 'Standard';

  if (roll < 0.60) {
    tier = "Common";
    multiplier = "1.0";
    penalty = "Standard";
  } else if (roll < 0.85) {
    tier = "Rare";
    multiplier = "1.25";
    penalty = "Standard";
  } else if (roll < 0.95) {
    tier = "Epic";
    multiplier = "1.5";
    penalty = "Standard";
  } else {
    tier = "Legendary";
    multiplier = "2.0";
    penalty = "Bailout_30D";
  }

  const selectAttr = (library: string[]) => {
    const idx = Math.floor(rand() * library.length);
    return library[idx];
  };

  return {
    name: `Paperhand Penitentiary #${tokenId}`,
    description: "Locked up for safety, or breaking out early? A gamified yield experiment.",
    image: `https://arweave.net/YOUR_COLLECTION_IMAGE_FOLDER_HASH/${tokenId}.png`,
    attributes: [
      { trait_type: "Tier", value: tier },
      { trait_type: "Multiplier", value: multiplier },
      { trait_type: "Penalty Code", value: penalty },
      { trait_type: "Background", value: selectAttr(TRAIT_LIBRARIES.Background[tier]) },
      { trait_type: "Cell Structure", value: selectAttr(TRAIT_LIBRARIES.Cell[tier]) },
      { trait_type: "Body Texture", value: selectAttr(TRAIT_LIBRARIES.Body[tier]) },
      { trait_type: "Eyes", value: selectAttr(TRAIT_LIBRARIES.Eyes[tier]) },
      { trait_type: "Accessory", value: selectAttr(TRAIT_LIBRARIES.Accessory[tier]) }
    ]
  };
}
