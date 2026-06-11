import React, { useState } from 'react';
import { generateProceduralNFT } from '../types';
import { Download, Search, Check, Copy, Settings, ListFilter, Braces, Sparkles, Files, BarChart } from 'lucide-react';

export default function MetadataLab() {
  const [activeTokenId, setActiveTokenId] = useState<number>(777);
  const [tokenIdInput, setTokenIdInput] = useState<string>('777');
  const [copiedScript, setCopiedScript] = useState<boolean>(false);
  const [copiedJson, setCopiedJson] = useState<boolean>(false);

  // Generate metadata structure for active target id
  const activeMetadata = generateProceduralNFT(activeTokenId);

  const pythonScript = `import json
import os
import random

# Create output directory for your metadata files
output_dir = "./metadata"
os.makedirs(output_dir, exist_ok=True)

TOTAL_SUPPLY = 1111

# Define our trait libraries grouped by rarity tier
TRAITS = {
    "Background": {
        "Common": ["Dull Concrete", "Dim Dungeon", "Institutional Gray"],
        "Rare": ["Matrix Code Rain", "Retro Vaporwave Grid", "Infrared Night-Vision"],
        "Epic": ["Glowing Bitcoin Orange", "Sol-Summer Purple Gradient", "Glitch Matrix"],
        "Legendary": ["Hyper-Speed Space Warp", "Emerald Green Candlesticks"]
    },
    "Cell": {
        "Common": ["Rusty Iron Bars", "Cracked Wooden Planks"],
        "Rare": ["Brushed Chrome", "High-Tech Polycarbonate Glass Tubes"],
        "Epic": ["Neon Plasma Laser Beams", "Carbon Fiber Mesh"],
        "Legendary": ["24K Solid Gilded Gold", "Sparkling Diamond Pillars"]
    },
    "Body": {
        "Common": ["Crumpled Loose-Leaf Notebook", "Cardboard Box"],
        "Rare": ["Polished Redwood", "Frosted Safe-Deposit Glass"],
        "Epic": ["Liquid Mercury Mirror", "Matte Black Stealth Carbon"],
        "Legendary": ["Flawless Chiseled Diamond", "Shimmering Gold Leaf"]
    },
    "Eyes": {
        "Common": ["Crying Red Eyes", "Panic Wide Eyes", "Sweat-Drop Face"],
        "Rare": ["Pit Viper Shades", "8-Bit Deal With It Sunglasses", "Clout Goggles"],
        "Epic": ["Cyberpunk VR Visor", "Glowing Emerald Laser Eyes", "Pure Faith Blindfold"],
        "Legendary": ["Solid Gold Aviators", "Diamond-Encrusted Frames"]
    },
    "Accessory": {
        "Common": ["Anxious Finger Biting", "Paper Handcuffs"],
        "Rare": ["Mint Disposable Vape", "Rolled Blunt"],
        "Epic": ["HODL Protest Sign", "Gold Ethereum Chain"],
        "Legendary": ["Smoking a Ledger Cigar", "Holding the Crown"]
    }
}

# The 1-of-1 God configuration
GOD_METADATA = {
    "name": "Paperhand Penitentiary #777 (THE WARDEN)",
    "description": "The absolute 1-of-1 ruler of the Paperand Penitentiary ecosystem. Granted permanent immunity from early unstaking penalties and commands a 3.0x pool yield multiplier.",
    "image": "https://arweave.net/YOUR_GOD_IMAGE_HASH",
    "attributes": [
        {"trait_type": "Tier", "value": "God"},
        {"trait_type": "Multiplier", "value": "3.0"},
        {"trait_type": "Penalty Code", "value": "Immune"},
        {"trait_type": "Background", "value": "Holy Ethereal Golden Aura"},
        {"trait_type": "Cell Structure", "value": "Open Divine Gates"},
        {"trait_type": "Body Texture", "value": "Iridescent Cosmic Hologram"},
        {"trait_type": "Eyes", "value": "Ascended Third Eye"},
        {"trait_type": "Accessory", "value": "Key to the City"}
    ]
}

# Pick a dedicated number for the 1-of-1 to hide in the mint sequence
GOD_TOKEN_ID = 777

def get_tier():
    """Determines rarity tier using configured percentages"""
    roll = random.random()
    if roll < 0.60: return "Common", "1.0", "Standard"
    elif roll < 0.85: return "Rare", "1.25", "Standard"
    elif roll < 0.95: return "Epic", "1.5", "Standard"
    else: return "Legendary", "2.0", "Bailout_30D"

# Loop to generate all files
for token_id in range(1, TOTAL_SUPPLY + 1):
    if token_id == GOD_TOKEN_ID:
        # Inject the 1-of-1 God Asset
        with open(f"{output_dir}/{token_id}.json", "w") as f:
            json.dump(GOD_METADATA, f, indent=4)
        continue
        
    tier, multiplier, penalty = get_tier()
    
    # Generate the standard metadata structure compatible with Solana Candy Machine
    metadata = {
        "name": f"Paperhand Penitentiary #{token_id}",
        "description": "Locked up for safety, or breaking out early? A gamified yield experiment.",
        "image": f"https://arweave.net/YOUR_COLLECTION_IMAGE_FOLDER_HASH/{token_id}.png",
        "attributes": [
            {"trait_type": "Tier", "value": tier},
            {"trait_type": "Multiplier", "value": multiplier},
            {"trait_type": "Penalty Code", "value": penalty},
            {"trait_type": "Background", "value": random.choice(TRAITS["Background"][tier])},
            {"trait_type": "Cell Structure", "value": random.choice(TRAITS["Cell"][tier])},
            {"trait_type": "Body Texture", "value": random.choice(TRAITS["Body"][tier])},
            {"trait_type": "Eyes", "value": random.choice(TRAITS["Eyes"][tier])},
            {"trait_type": "Accessory", "value": random.choice(TRAITS["Accessory"][tier])}
        ]
    }
    
    # Write out individual JSON file
    with open(f"{output_dir}/{token_id}.json", "w") as f:
        json.dump(metadata, f, indent=4)

print(f" Successfully compiled {TOTAL_SUPPLY} metadata JSON assets in '{output_dir}' folder!")
`;

  const copyScriptToClipboard = () => {
    navigator.clipboard.writeText(pythonScript);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2000);
  };

  const copyJsonToClipboard = () => {
    navigator.clipboard.writeText(JSON.stringify(activeMetadata, null, 2));
    setCopiedJson(true);
    setTimeout(() => setCopiedJson(false), 2000);
  };

  const downloadJsonFile = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeMetadata, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${activeTokenId}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handlesTokenIDChange = (idStr: string) => {
    setTokenIdInput(idStr);
    const intVal = parseInt(idStr, 10);
    if (!isNaN(intVal) && intVal >= 1 && intVal <= 1111) {
      setActiveTokenId(intVal);
    }
  };

  return (
    <div id="metadata-lab" className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      
      {/* Search and Asset inspector split */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Token Search Bar */}
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-base font-bold font-serif text-neutral-900 tracking-tight flex items-center space-x-1.5">
                <Settings className="w-4 h-4 text-yellow-500" />
                <span>Metaplex Procedural Compiler</span>
              </h3>
              <p className="text-xs text-neutral-500 mt-1">
                Enter any token ID (1 to 1111) to simulate the on-chain Metaplex metadata parsing.
              </p>
            </div>

            {/* Input target */}
            <div className="relative w-full sm:w-44 flex items-center">
              <input 
                type="number"
                min="1"
                max="1111"
                value={tokenIdInput}
                onChange={(e) => handlesTokenIDChange(e.target.value)}
                className="w-full bg-neutral-50 border border-neutral-200 outline-none focus:border-yellow-400 py-2.5 pl-3 pr-10 rounded-xl text-neutral-800 text-xs font-mono font-bold"
                placeholder="Token ID (1-1111)"
              />
              <div className="absolute right-3 text-neutral-400">
                <Search className="w-4 h-4" />
              </div>
            </div>
          </div>

          {/* Prompt quick selects */}
          <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-dashed border-neutral-150 text-[11px] text-neutral-500">
            <span className="font-bold">Quick Inspect:</span>
            <button 
              onClick={() => handlesTokenIDChange('777')}
              className={`px-2.5 py-1 rounded-lg border font-mono transition-all ${activeTokenId === 777 ? 'bg-yellow-400 text-neutral-950 border-yellow-400 font-bold' : 'bg-neutral-50 hover:bg-neutral-100 border-neutral-200'}`}
            >
              #777 (Warden God 1-of-1)
            </button>
            <button 
              onClick={() => handlesTokenIDChange('100')}
              className={`px-2.5 py-1 rounded-lg border font-mono transition-all ${activeTokenId === 100 ? 'bg-yellow-400 text-neutral-950 border-yellow-400 font-bold' : 'bg-neutral-50 hover:bg-neutral-100 border-neutral-200'}`}
            >
              #100 (Seed Sample)
            </button>
            <button 
              onClick={() => handlesTokenIDChange('550')}
              className={`px-2.5 py-1 rounded-lg border font-mono transition-all ${activeTokenId === 550 ? 'bg-yellow-400 text-neutral-950 border-yellow-400 font-bold' : 'bg-neutral-50 hover:bg-neutral-100 border-neutral-200'}`}
            >
              #550 (Seed Sample)
            </button>
          </div>
        </div>

        {/* NFT Attribute Card */}
        <div className="bg-white border border-neutral-200 rounded-3xl p-6 shadow-sm space-y-5">
          <div className="flex justify-between items-center border-b border-dashed border-neutral-200 pb-4">
            <div className="flex items-center space-x-2">
              {/* Colored tier dot */}
              <div className={`w-3 h-3 rounded-full ${
                activeMetadata.attributes[0].value === 'God' ? 'bg-yellow-500 animate-pulse' :
                activeMetadata.attributes[0].value === 'Legendary' ? 'bg-purple-500 animate-pulse' :
                activeMetadata.attributes[0].value === 'Epic' ? 'bg-cyan-500' :
                activeMetadata.attributes[0].value === 'Rare' ? 'bg-blue-400' : 'bg-neutral-400'
              }`} />
              <h4 className="text-sm font-bold font-serif text-neutral-900 tracking-tight">
                {activeMetadata.name}
              </h4>
            </div>

            <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold tracking-wider uppercase border ${
              activeMetadata.attributes[0].value === 'God' ? 'bg-yellow-400/10 text-yellow-800 border-yellow-500/20' :
              activeMetadata.attributes[0].value === 'Legendary' ? 'bg-purple-100 text-purple-800 border-purple-200' :
              activeMetadata.attributes[0].value === 'Epic' ? 'bg-cyan-100 text-cyan-800 border-cyan-200' :
              activeMetadata.attributes[0].value === 'Rare' ? 'bg-blue-100 text-blue-800 border-blue-200' :
              'bg-neutral-100 text-neutral-600 border-neutral-200'
            }`}>
              {activeMetadata.attributes[0].value} Tier
            </span>
          </div>

          <p className="text-xs text-neutral-500 italic leading-relaxed font-serif">
            "{activeMetadata.description}"
          </p>

          {/* Visual representations of traits */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
            {activeMetadata.attributes.map((attr, idx) => (
              <div key={idx} className="bg-neutral-50 border border-neutral-200/60 rounded-2xl p-3 text-center shadow-sm">
                <span className="text-[10px] font-mono uppercase tracking-wider text-neutral-400 block mb-1">
                  {attr.trait_type}
                </span>
                <span className="text-xs font-bold text-neutral-800 truncate block text-ellipsis overflow-hidden" title={attr.value}>
                  {attr.value}
                </span>
              </div>
            ))}
          </div>

          {/* Key metadata rules underlay */}
          <div className="bg-neutral-50 border border-neutral-200 rounded-2xl p-4 flex items-start space-x-3 text-xs">
            <Sparkles className="w-4.5 h-4.5 text-yellow-500 mt-0.5 flex-shrink-0" />
            <div className="space-y-1">
              <span className="font-bold text-neutral-800 block">Staking Vault Parameters</span>
              <div className="grid grid-cols-2 gap-x-6 gap-y-1 text-neutral-600">
                <div>• Staking Multiplier: <b className="text-neutral-800 font-mono">{activeMetadata.attributes[1].value}x</b></div>
                <div>• Cooldown Penalty: <b className="text-neutral-800 font-mono">
                  {activeMetadata.attributes[0].value === 'God' ? '0% at all times' : '33% under 7 Days'}
                </b></div>
                <div className="col-span-2">• Special Bypass: <b className="text-neutral-800 font-serif">
                  {activeMetadata.attributes[0].value === 'God' ? 'Immune to all penalties' :
                   activeMetadata.attributes[0].value === 'Legendary' ? 'Bypasses 30-day early cooldown checks' : 'Standard Lock'}
                </b></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Exporter raw files (Side bar console output) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Raw JSON inspection tabs */}
        <div className="bg-[#141416] text-[#e4e4e7] rounded-3xl border border-neutral-800 shadow-2xl overflow-hidden flex flex-col">
          <div className="bg-[#1b1c1e] px-4 py-3 border-b border-neutral-800 flex justify-between items-center">
            <span className="text-xs font-mono font-bold text-neutral-400 flex items-center space-x-1.5 uppercase">
              <Braces className="w-3.5 h-3.5 text-yellow-400" />
              <span>Metaplex Standard Metadata</span>
            </span>

            <div className="flex items-center space-x-1.5">
              <button 
                id="btn-copy-json"
                onClick={copyJsonToClipboard}
                className="p-1 px-2 hover:bg-[#111] bg-neutral-900 border border-neutral-800 text-neutral-300 font-bold rounded-lg text-[10px] transition-all flex items-center space-x-1"
                title="Copy current active token JSON asset"
              >
                {copiedJson ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedJson ? 'Copied' : 'Copy'}</span>
              </button>

              <button 
                id="btn-dl-json"
                onClick={downloadJsonFile}
                className="p-1 px-2 hover:bg-[#111] bg-neutral-900 border border-neutral-800 text-neutral-300 font-bold rounded-lg text-[10px] transition-all flex items-center space-x-1"
                title="Download JSON File"
              >
                <Download className="w-3 h-3" />
                <span>Save File</span>
              </button>
            </div>
          </div>

          <div className="bg-[#0b0c0d] p-4 text-[10px] font-mono leading-relaxed max-h-56 overflow-y-auto text-[#888]">
            <pre className="text-emerald-400">
              {JSON.stringify(activeMetadata, null, 2)}
            </pre>
          </div>
        </div>

        {/* Python compiler exporter tabs */}
        <div className="bg-white border border-neutral-200 rounded-3xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center border-b border-neutral-100 pb-3">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                1111 NFT Metadata Compiler
              </h4>
              <p className="text-[10px] text-neutral-500 mt-0.5">
                Bulk output compatible with Solana Candy Machine.
              </p>
            </div>

            <button 
              id="btn-copy-script"
              onClick={copyScriptToClipboard}
              className="p-1.5 px-3 bg-neutral-900 text-white rounded-xl text-[10px] font-bold hover:bg-neutral-800 transition-all flex items-center space-x-1 shadow-sm"
            >
              {copiedScript ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
              <span>{copiedScript ? 'Copied Script' : 'Copy Python'}</span>
            </button>
          </div>

          <div className="text-[11px] leading-relaxed text-neutral-600 font-sans space-y-2">
            <p>
              Your Python bulk asset metadata generator is complete! It creates a <code className="bg-neutral-100 text-rose-500 px-1 rounded text-[10px]">/metadata</code> folder containing the 1111 exact individual JSON files.
            </p>
            <p>
              It assigns traits following strict rarities (60% Common, 25% Rare, 10% Epic, 5% Legendary) and overrides token ID <code className="bg-neutral-100 text-rose-500 px-1 rounded text-[10px]">#777</code> with the custom 1-of-1 God (The Warden).
            </p>
            <p className="font-bold text-neutral-800 pt-1">To run it locally:</p>
            <ol className="list-decimal list-inside space-y-1 bg-neutral-50 p-2.5 border border-neutral-200 rounded-xl text-[10px] font-mono leading-relaxed text-neutral-600">
              <li>mkdir penitentiary_nfts</li>
              <li>Save code above as <code className="text-neutral-800 font-bold">generate.py</code></li>
              <li>Run <code className="text-[#333] font-bold">python generate.py</code></li>
            </ol>
          </div>
        </div>

      </div>
    </div>
  );
}
