import React from 'react';
import { NFTMetadata } from '../types';

interface NFTVisualizerProps {
  metadata: NFTMetadata | null;
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'logo';
}

export default function NFTVisualizer({ metadata, className = '', size = 'md' }: NFTVisualizerProps) {
  if (!metadata) {
    return (
      <div className={`aspect-square bg-zinc-950 border border-zinc-900 rounded-2xl flex items-center justify-center ${className}`}>
        <span className="text-zinc-600 text-xs font-mono">NO NFT ATTACHED</span>
      </div>
    );
  }

  // Extract critical traits
  const tier = metadata.attributes.find(a => a.trait_type === 'Tier')?.value || 'Common';
  const background = metadata.attributes.find(a => a.trait_type === 'Background')?.value || 'Dull Concrete';
  const cell = metadata.attributes.find(a => a.trait_type === 'Cell Structure')?.value || 'Rusty Iron Bars';
  const body = metadata.attributes.find(a => a.trait_type === 'Body Texture')?.value || 'Cardboard Box';
  const eyes = metadata.attributes.find(a => a.trait_type === 'Eyes')?.value || 'Panic Wide Eyes';
  const accessory = metadata.attributes.find(a => a.trait_type === 'Accessory')?.value || 'Paper Handcuffs';

  // Sizing mapping
  const sizeClasses = {
    logo: 'w-10 h-10 rounded-lg',
    sm: 'w-24 h-24 rounded-xl',
    md: 'w-full max-w-[280px] aspect-square rounded-2xl',
    lg: 'w-full max-w-[400px] aspect-square rounded-3xl',
  };

  // 1. BACKGROUND GRADIENTS AND EFFECTS
  const getBackgroundStyles = () => {
    switch (background) {
      case 'Holy Ethereal Golden Aura':
        return {
          bg: 'url(#gold-aura-grad)',
          effect: <circle cx="100" cy="100" r="80" fill="url(#holy-glow)" className="animate-[pulse_4s_ease-in-out_infinite]" />
        };
      case 'Emerald Green Candlesticks':
        return {
          bg: '#021810',
          effect: (
            <g opacity="0.35" className="font-mono">
              <line x1="30" y1="20" x2="30" y2="120" stroke="#10b981" strokeWidth="1" />
              <rect x="25" y="40" width="10" height="60" fill="#10b981" />
              <line x1="80" y1="40" x2="80" y2="180" stroke="#10b981" strokeWidth="1" />
              <rect x="75" y="80" width="10" height="70" fill="#10b981" />
              <line x1="140" y1="10" x2="140" y2="90" stroke="#ef4444" strokeWidth="1" />
              <rect x="135" y="30" width="10" height="40" fill="#ef4444" />
              <line x1="170" y1="70" x2="170" y2="190" stroke="#10b981" strokeWidth="1" />
              <rect x="165" y="100" width="10" height="65" fill="#10b981" />
            </g>
          )
        };
      case 'Sol-Summer Purple Gradient':
        return {
          bg: 'linear-gradient(135deg, #1e1b4b, #581c87, #0284c7)',
          effect: (
            <g>
              <circle cx="100" cy="100" r="60" fill="none" stroke="rgba(217,70,239,0.15)" strokeWidth="10" className="animate-[spin_20s_linear_infinite]" />
              <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(6,182,212,0.1)" strokeWidth="2" strokeDasharray="5,10" className="animate-[spin_35s_linear_infinite]" />
            </g>
          )
        };
      case 'Glowing Bitcoin Orange':
        return {
          bg: 'linear-gradient(180deg, #1a0b00 0%, #4c1a00 50%, #1a0b00 100%)',
          effect: <circle cx="100" cy="100" r="75" fill="none" stroke="#f7931a" strokeWidth="1" strokeDasharray="4,8" opacity="0.3" className="animate-[spin_40s_linear_infinite]" />
        };
      case 'Glitch Matrix':
      case 'Matrix Code Rain':
        return {
          bg: '#050705',
          effect: (
            <g opacity="0.4" className="font-mono text-[7px]" fill="#22c55e">
              <text x="15" y="25" className="animate-[pulse_1.5s_infinite]">01101</text>
              <text x="15" y="45" className="animate-[pulse_1.7s_infinite]">11011</text>
              <text x="15" y="65" className="animate-[pulse_1.2s_infinite]">0011</text>
              <text x="175" y="35" className="animate-[pulse_1.9s_infinite]">SOL</text>
              <text x="175" y="75" className="animate-[pulse_2.1s_infinite]">TX6</text>
              <text x="90" y="20" className="animate-[pulse_1.4s_infinite]">HASH</text>
              <text x="80" y="185" className="animate-[pulse_2.5s_infinite]">BLOCK_OUT</text>
            </g>
          )
        };
      case 'Retro Vaporwave Grid':
        return {
          bg: 'linear-gradient(to bottom, #0d001a, #240046 60%, #120024 100%)',
          effect: (
            <g>
              <ellipse cx="100" cy="115" rx="100" ry="2" fill="#ff007f" opacity="0.8" />
              <path d="M 0,115 L 200,115 M 10,115 L 0,200 M 35,115 L 20,200 M 65,115 L 60,200 M 100,115 L 100,200 M 135,115 L 140,200 M 165,115 L 180,200 M 190,115 L 200,200" stroke="#ff007f" strokeWidth="1.5" opacity="0.6" />
              <line x1="0" y1="125" x2="200" y2="125" stroke="#ff007f" strokeWidth="0.8" opacity="0.5" />
              <line x1="0" y1="140" x2="200" y2="140" stroke="#ff007f" strokeWidth="1.2" opacity="0.4" />
              <line x1="0" y1="165" x2="200" y2="165" stroke="#ff007f" strokeWidth="1.5" opacity="0.3" />
            </g>
          )
        };
      case 'Infrared Night-Vision':
        return {
          bg: '#001a07',
          effect: (
            <g>
              <circle cx="100" cy="100" r="95" fill="none" stroke="#22c55e" strokeWidth="0.5" opacity="0.5" />
              <line x1="100" y1="5" x2="100" y2="195" stroke="#22c55e" strokeWidth="0.5" opacity="0.2" />
              <line x1="5" y1="100" x2="195" y2="100" stroke="#22c55e" strokeWidth="0.5" opacity="0.2" />
              <rect x="15" y="15" width="25" height="25" fill="none" stroke="#22c55e" strokeWidth="1" opacity="0.4" />
              <path d="M 15,22 L 22,15 M 33,15 L 40,22" stroke="#22c55e" strokeWidth="1" opacity="0.4" />
            </g>
          )
        };
      case 'Dim Dungeon':
        return {
          bg: 'radial-gradient(circle at center, #1f2937, #111827, #030712)',
          effect: <path d="M 30,30 L 60,30 M 45,15 L 45,45" stroke="#4b5563" strokeWidth="1" opacity="0.3" />
        };
      case 'Dull Concrete':
      default:
        return {
          bg: 'linear-gradient(to bottom, #2d3139, #1b1d24)',
          effect: null
        };
    }
  };

  const bgStyle = getBackgroundStyles();

  // 2. BODY DRAWING FUNCTIONS
  const renderBody = () => {
    switch (body) {
      case 'Iridescent Cosmic Hologram':
        return (
          <g>
            {/* Hologram Projector base */}
            <ellipse cx="100" cy="155" rx="42" ry="24" fill="url(#hologram-grad)" stroke="#c084fc" strokeWidth="1.5" />
            {/* Hologram body column */}
            <path d="M 68,145 C 75,100 75,80 100,80 C 125,80 125,100 132,145 Z" fill="url(#cosmic-body-grad)" opacity="0.85" stroke="#818cf8" strokeWidth="0.5" />
            {/* Dynamic scans */}
            <line x1="60" y1="110" x2="140" y2="110" stroke="#a78bfa" strokeWidth="0.5" opacity="0.7" className="animate-[pulse_1s_infinite]" />
            <line x1="65" y1="130" x2="135" y2="130" stroke="#67e8f9" strokeWidth="0.5" opacity="0.7" className="animate-[pulse_1.4s_infinite]" />
          </g>
        );
      case 'Flawless Chiseled Diamond':
        return (
          <g>
            <path d="M 100,75 L 135,100 L 125,145 L 75,145 L 65,100 Z" fill="url(#diamond-body-grad)" stroke="#818cf8" strokeWidth="1.5" />
            {/* Inner facet lines for diamond refraction effect */}
            <path d="M 100,75 L 100,145 M 100,75 L 75,145 M 100,75 L 125,145 M 65,100 L 135,100 M 65,100 L 100,145 L 135,100" stroke="#e0e7ff" strokeWidth="0.7" opacity="0.6" />
          </g>
        );
      case 'Shimmering Gold Leaf':
        return (
          <g>
            <path d="M 65,150 C 65,100 72,80 100,80 C 128,80 135,100 135,150 Z" fill="url(#gold-leaf-grad)" stroke="#eab308" strokeWidth="1.5" />
            {/* Shiny gold specks */}
            <circle cx="85" cy="110" r="2" fill="#fff" className="animate-ping" style={{ animationDuration: '3s' }} />
            <circle cx="115" cy="130" r="1.5" fill="#fff" className="animate-ping" style={{ animationDuration: '4s' }} />
          </g>
        );
      case 'Liquid Mercury Mirror':
        return (
          <g>
            <path d="M 65,150 Q 100,60 135,150 Z" fill="url(#mercury-grad)" stroke="#94a3b8" strokeWidth="1.5" />
            <ellipse cx="101" cy="110" rx="10" ry="18" fill="#fff" opacity="0.15" />
          </g>
        );
      case 'Matte Black Stealth Carbon':
        return (
          <g>
            <path d="M 64,152 L 100,80 L 136,152 Z" fill="url(#stealth-grad)" stroke="#374151" strokeWidth="2" />
            {/* Carbon weave patterns */}
            <line x1="70" y1="140" x2="130" y2="140" stroke="#1f2937" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="75" y1="120" x2="125" y2="120" stroke="#1f2937" strokeWidth="1" strokeDasharray="2,2" />
            <line x1="85" y1="100" x2="115" y2="100" stroke="#1f2937" strokeWidth="1" strokeDasharray="2,2" />
          </g>
        );
      case 'Polished Redwood':
        return (
          <g>
            <path d="M 68,148 C 68,95 75,85 100,85 C 125,85 132,95 132,148 Z" fill="#7c2d12" stroke="#451a03" strokeWidth="1.5" />
            {/* Tree grain curves */}
            <path d="M 85,148 C 85,115 90,105 100,105 C 110,105 115,115 115,148" fill="none" stroke="#451a03" strokeWidth="1" opacity="0.5" />
            <path d="M 92,148 C 92,130 95,123 100,123 C 105,123 108,130 108,148" fill="none" stroke="#451a03" strokeWidth="1" opacity="0.5" />
          </g>
        );
      case 'Frosted Safe-Deposit Glass':
        return (
          <g>
            <rect x="68" y="90" width="64" height="60" rx="12" fill="url(#frosted-glass-grad)" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3,1" />
            <circle cx="100" cy="120" r="15" fill="none" stroke="#94a3b8" strokeWidth="1.5" opacity="0.5" />
          </g>
        );
      case 'Cardboard Box':
      case 'Crumpled Loose-Leaf Notebook':
      default:
        return (
          <g>
            <rect x="65" y="95" width="70" height="55" rx="4" fill="#b45309" stroke="#78350f" strokeWidth="1.5" />
            {/* Box flaps */}
            <line x1="65" y1="110" x2="135" y2="110" stroke="#78350f" strokeWidth="1.5" />
            <line x1="100" y1="110" x2="100" y2="150" stroke="#78350f" strokeWidth="1.2" />
          </g>
        );
    }
  };

  // 3. EYES / VISOR DRAWING
  const renderEyes = () => {
    switch (eyes) {
      case 'Ascended Third Eye':
        return (
          <g>
            {/* Traditional two eyes looking forward */}
            <circle cx="88" cy="100" r="5" fill="#facc15" />
            <circle cx="89" cy="100" r="2" fill="#000" />
            <circle cx="112" cy="100" r="5" fill="#facc15" />
            <circle cx="111" cy="100" r="2" fill="#000" />
            {/* Pulsing divine third eye on forehead */}
            <g className="animate-[pulse_1.8s_ease-in-out_infinite]">
              <path d="M 90,82 Q 100,70 110,82 Q 100,94 90,82 Z" fill="#eab308" stroke="#fff" strokeWidth="0.8" />
              <circle cx="100" cy="82" r="3" fill="#ef4444" />
              {/* Radiating beams */}
              <line x1="100" y1="82" x2="100" y2="50" stroke="#fef08a" strokeWidth="1" strokeDasharray="2,2" opacity="0.8" />
              <line x1="100" y1="82" x2="70" y2="70" stroke="#fef08a" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
              <line x1="100" y1="82" x2="130" y2="70" stroke="#fef08a" strokeWidth="1" strokeDasharray="2,2" opacity="0.6" />
            </g>
          </g>
        );
      case 'Glowing Emerald Laser Eyes':
        return (
          <g>
            {/* Core eyes */}
            <circle cx="88" cy="103" r="4.5" fill="#022c22" stroke="#10b981" strokeWidth="1.5" />
            <circle cx="112" cy="103" r="4.5" fill="#022c22" stroke="#10b981" strokeWidth="1.5" />
            {/* Massive neon laser blasts */}
            <g opacity="0.8">
              <line x1="88" y1="103" x2="0" y2="120" stroke="#10b981" strokeWidth="3" className="animate-[pulse_0.4s_infinite]" />
              <line x1="88" y1="103" x2="0" y2="120" stroke="#fff" strokeWidth="1" />
              <line x1="112" y1="103" x2="200" y2="120" stroke="#10b981" strokeWidth="3" className="animate-[pulse_0.4s_infinite]" style={{ animationDelay: '0.1s' }} />
              <line x1="112" y1="103" x2="200" y2="120" stroke="#fff" strokeWidth="1" />
            </g>
          </g>
        );
      case 'Cyberpunk VR Visor':
        return (
          <g>
            <rect x="75" y="93" width="50" height="15" rx="3" fill="#0f172a" stroke="#06b6d4" strokeWidth="1.5" />
            <rect x="79" y="97" width="42" height="7" rx="1.5" fill="none" stroke="#22d3ee" strokeWidth="0.8" />
            {/* Cyber Visor text ticker HUD simulation */}
            <line x1="84" y1="100" x2="116" y2="100" stroke="#06b6d4" strokeWidth="1.5" strokeDasharray="4,2" />
            <circle cx="114" cy="100" r="1.5" fill="#ef4444" className="animate-ping" />
          </g>
        );
      case '8-Bit Deal With It Sunglasses':
        return (
          <g>
            {/* Left Pixel Lens */}
            <rect x="74" y="95" width="22" height="13" fill="#000" />
            <rect x="76" y="97" width="4" height="4" fill="#fff" />
            {/* Right Pixel Lens */}
            <rect x="104" y="95" width="22" height="13" fill="#000" />
            <rect x="106" y="97" width="4" height="4" fill="#fff" />
            {/* Center bridge */}
            <rect x="96" y="98" width="8" height="4" fill="#000" />
            {/* Slanting side arms */}
            <rect x="68" y="93" width="6" height="4" fill="#000" />
            <rect x="126" y="93" width="6" height="4" fill="#000" />
          </g>
        );
      case 'Pit Viper Shades':
        return (
          <g>
            {/* Wrap-around hot pink sport sunglasses with gradient neon lens */}
            <polygon points="70,92 130,92 125,110 75,110" fill="url(#shades-grad)" stroke="#ec4899" strokeWidth="1" />
            <line x1="72" y1="94" x2="128" y2="94" stroke="#fdf0d5" strokeWidth="1.2" opacity="0.8" />
          </g>
        );
      case 'Pure Faith Blindfold':
        return (
          <g>
            {/* Purple blindfold wrapped around eyes */}
            <polygon points="68,98 132,98 129,111 71,111" fill="#4a044e" stroke="#c084fc" strokeWidth="1" />
            <text x="100" y="107" fill="#f3e8ff" fontSize="7" fontWeight="bold" textAnchor="middle" letterSpacing="1" className="font-sans">HODL</text>
          </g>
        );
      case 'Clout Goggles':
        return (
          <g>
            {/* Iconic white thick round retro sunglasses */}
            <circle cx="84" cy="101" r="11" fill="#fff" stroke="#94a3b8" strokeWidth="1" />
            <circle cx="84" cy="101" r="8" fill="#18181b" />
            <circle cx="116" cy="101" r="11" fill="#fff" stroke="#94a3b8" strokeWidth="1" />
            <circle cx="116" cy="101" r="8" fill="#18181b" />
            <line x1="95" y1="101" x2="105" y2="101" stroke="#fff" strokeWidth="2" />
          </g>
        );
      case 'Panic Wide Eyes':
      default:
        return (
          <g>
            <circle cx="88" cy="104" r="7" fill="#fff" stroke="#18181b" strokeWidth="1" />
            <circle cx="88" cy="104" r="3.5" fill="#ef4444" />
            <circle cx="88" cy="104" r="1.5" fill="#000" />
            
            <circle cx="112" cy="104" r="7" fill="#fff" stroke="#18181b" strokeWidth="1" />
            <circle cx="112" cy="104" r="3.5" fill="#ef4444" />
            <circle cx="112" cy="104" r="1.5" fill="#000" />
            
            <path d="M 83,93 Q 88,91 93,94" fill="none" stroke="#000" strokeWidth="1.5" />
            <path d="M 107,94 Q 112,91 117,93" fill="none" stroke="#000" strokeWidth="1.5" />
          </g>
        );
    }
  };

  // 4. ACCESSORIES AND CROWNS
  const renderAccessory = () => {
    switch (accessory) {
      case 'Key to the City':
        return (
          <g className="animate-[pulse_1.5s_infinite]">
            {/* Holy glowing gold key inside chest segment */}
            <circle cx="100" cy="130" r="6" fill="none" stroke="#eab308" strokeWidth="2.5" />
            <line x1="100" y1="136" x2="100" y2="149" stroke="#eab308" strokeWidth="2.5" />
            <path d="M 100,143 L 106,143 M 100,148 L 106,148" stroke="#eab308" strokeWidth="2" />
            {/* sparkles */}
            <path d="M 85,130 L 89,130 M 111,130 L 115,130 " stroke="#fef08a" strokeWidth="1" />
          </g>
        );
      case 'Holding the Crown':
      case 'The Warden #777':
      case 'Crown':
        return (
          <g className="animate-[bounce_2.5s_ease-in-out_infinite]">
            {/* Sovereign Warden gold crown hovering high */}
            <polygon points="76,73 83,57 100,66 117,57 124,73" fill="url(#crown-gold-grad)" stroke="#f59e0b" strokeWidth="1.5" />
            <line x1="76" y1="73" x2="124" y2="73" stroke="#d97706" strokeWidth="2" />
            {/* Jewels */}
            <circle cx="83" cy="57" r="2.2" fill="#ef4444" />
            <circle cx="100" cy="66" r="2.5" fill="#3b82f6" />
            <circle cx="117" cy="57" r="2.2" fill="#ef4444" />
            <circle cx="100" cy="73" r="1.5" fill="#10b981" />
          </g>
        );
      case 'Smoking a Ledger Cigar':
        return (
          <g>
            {/* Black ledger crypto hardware cigar */}
            <rect x="110" y="115" width="16" height="5" rx="1" fill="#1e293b" stroke="#000" strokeWidth="1" />
            <rect x="123" y="116" width="3" height="3" fill="#ef4444" className="animate-pulse" />
            {/* Floating gray smoke vector */}
            <path d="M 126,116 Q 132,105 130,95 T 136,80" fill="none" stroke="#cbd5e1" strokeWidth="1" opacity="0.5" strokeDasharray="2,2" className="animate-[pulse_1s_infinite]" />
          </g>
        );
      case 'Gold Ethereum Chain':
        return (
          <path d="M 72,135 C 80,148 120,148 128,135" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="5,2" />
        );
      case 'HODL Protest Sign':
        return (
          <g>
            <rect x="60" y="125" width="40" height="15" rx="1.5" fill="#f3f4f6" stroke="#4b5563" strokeWidth="1" />
            <text x="80" y="135" fill="#1f2937" fontSize="6.5" fontWeight="black" textAnchor="middle" className="font-mono">🔥 HODL</text>
            <line x1="80" y1="140" x2="80" y2="152" stroke="#4b5563" strokeWidth="2" />
          </g>
        );
      case 'Paper Handcuffs':
      default:
        return (
          <g opacity="0.6">
            <circle cx="80" cy="142" r="5" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <circle cx="120" cy="142" r="5" fill="none" stroke="#94a3b8" strokeWidth="1" />
            <line x1="85" y1="142" x2="115" y2="142" stroke="#94a3b8" strokeWidth="0.8" strokeDasharray="1,1" />
          </g>
        );
    }
  };

  // 5. CELL OBSTACLES (PRISON BARS / LASER CHAOS)
  const renderCellObstacles = () => {
    switch (cell) {
      case 'Open Divine Gates':
        return (
          <g opacity="0.8">
            {/* Holy shining beams of freedom */}
            <path d="M 40,0 L 5,200 M 160,0 L 195,200" stroke="#fef08a" strokeWidth="2.5" opacity="0.4" />
            <path d="M 50,0 Q 100,50 150,0" fill="none" stroke="#eab308" strokeWidth="2" />
            {/* Sparkles radiating */}
            <text x="100" y="45" fill="#facc15" fontSize="24" className="animate-[pulse_1.5s_infinite] text-center" textAnchor="middle">✨</text>
          </g>
        );
      case 'Sparkling Diamond Pillars':
        return (
          <g opacity="0.8">
            <line x1="30" y1="0" x2="30" y2="200" stroke="url(#pillar-diam-grad)" strokeWidth="6" />
            <line x1="170" y1="0" x2="170" y2="200" stroke="url(#pillar-diam-grad)" strokeWidth="6" />
            <polygon points="27,0 33,0 30,200" fill="#fff" opacity="0.4" />
            <polygon points="167,0 173,0 170,200" fill="#fff" opacity="0.4" />
          </g>
        );
      case '24K Solid Gilded Gold':
        return (
          <g>
            <line x1="30" y1="0" x2="30" y2="200" stroke="url(#gold-leaf-grad)" strokeWidth="4.5" />
            <line x1="80" y1="0" x2="80" y2="200" stroke="url(#gold-leaf-grad)" strokeWidth="4.5" />
            <line x1="120" y1="0" x2="120" y2="200" stroke="url(#gold-leaf-grad)" strokeWidth="4.5" />
            <line x1="170" y1="0" x2="170" y2="200" stroke="url(#gold-leaf-grad)" strokeWidth="4.5" />
          </g>
        );
      case 'Neon Plasma Laser Beams':
        return (
          <g className="animate-[pulse_0.6s_infinite]">
            <line x1="45" y1="0" x2="45" y2="200" stroke="#f43f5e" strokeWidth="3" opacity="0.9" />
            <line x1="45" y1="0" x2="45" y2="200" stroke="#fff" strokeWidth="0.8" />
            
            <line x1="100" y1="0" x2="100" y2="200" stroke="#d946ef" strokeWidth="2.5" opacity="0.9" />
            <line x1="100" y1="0" x2="100" y2="200" stroke="#fff" strokeWidth="0.8" />
            
            <line x1="155" y1="0" x2="155" y2="200" stroke="#f43f5e" strokeWidth="3" opacity="0.9" />
            <line x1="155" y1="0" x2="155" y2="200" stroke="#fff" strokeWidth="0.8" />
          </g>
        );
      case 'Carbon Fiber Mesh':
        return (
          <g opacity="0.25">
            <line x1="0" y1="30" x2="200" y2="90" stroke="#fff" strokeWidth="1" />
            <line x1="0" y1="70" x2="200" y2="130" stroke="#fff" strokeWidth="1" />
            <line x1="0" y1="110" x2="200" y2="170" stroke="#fff" strokeWidth="1" />
            <line x1="0" y1="90" x2="200" y2="30" stroke="#fff" strokeWidth="1" />
            <line x1="0" y1="130" x2="200" y2="70" stroke="#fff" strokeWidth="1" />
            <line x1="0" y1="170" x2="200" y2="110" stroke="#fff" strokeWidth="1" />
          </g>
        );
      case 'Brushed Chrome':
        return (
          <g>
            <line x1="40" y1="0" x2="40" y2="200" stroke="url(#chrome-pillar-grad)" strokeWidth="4" />
            <line x1="100" y1="0" x2="100" y2="200" stroke="url(#chrome-pillar-grad)" strokeWidth="4" />
            <line x1="160" y1="0" x2="160" y2="200" stroke="url(#chrome-pillar-grad)" strokeWidth="4" />
          </g>
        );
      case 'Rusty Iron Bars':
      default:
        return (
          <g>
            {/* Standard brown heavy bars */}
            <line x1="35" y1="0" x2="35" y2="200" stroke="#5c4d44" strokeWidth="4.5" />
            <line x1="80" y1="0" x2="80" y2="200" stroke="#5c4d44" strokeWidth="4.5" />
            <line x1="120" y1="0" x2="120" y2="200" stroke="#5c4d44" strokeWidth="4.5" />
            <line x1="165" y1="0" x2="165" y2="200" stroke="#5c4d44" strokeWidth="4.5" />
            {/* Rust flecks */}
            <line x1="33" y1="50" x2="37" y2="58" stroke="#d97706" strokeWidth="2.5" opacity="0.6" />
            <line x1="118" y1="160" x2="122" y2="168" stroke="#d97706" strokeWidth="2.5" opacity="0.6" />
          </g>
        );
    }
  };

  return (
    <svg 
      id={`nft-proc-${metadata.name.replace(/\s+/g, '-').toLowerCase()}`}
      viewBox="0 0 200 200" 
      className={`${sizeClasses[size]} ${className} border border-zinc-800 shadow-2xl scale-100 transition-transform duration-300 hover:scale-[1.02] bg-zinc-950 select-none overflow-hidden`}
    >
      <defs>
        {/* Core Linear & Radial Gradients definition pool */}
        <radialGradient id="holy-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fef08a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#facc15" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="gold-aura-grad" cx="50%" cy="50%" r="70%">
          <stop offset="0%" stopColor="#2c1a02" />
          <stop offset="50%" stopColor="#1a0d00" />
          <stop offset="100%" stopColor="#050300" />
        </radialGradient>
        <linearGradient id="cosmic-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#c084fc" stopOpacity="0.5" />
          <stop offset="50%" stopColor="#6366f1" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient id="diamond-body-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="35%" stopColor="#a5b4fc" />
          <stop offset="70%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#312e81" />
        </linearGradient>
        <linearGradient id="gold-leaf-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="30%" stopColor="#facc15" />
          <stop offset="70%" stopColor="#ca8a04" />
          <stop offset="100%" stopColor="#854d0e" />
        </linearGradient>
        <linearGradient id="mercury-grad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="50%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#475569" />
        </linearGradient>
        <linearGradient id="stealth-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#374151" />
          <stop offset="50%" stopColor="#111827" />
          <stop offset="100%" stopColor="#030712" />
        </linearGradient>
        <linearGradient id="hologram-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" stopOpacity="0.4" />
          <stop offset="50%" stopColor="#3b82f6" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="shades-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#3b82f6" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#eab308" />
        </linearGradient>
        <linearGradient id="crown-gold-grad" x1="0%" y1="100%" x2="0%" y2="0%">
          <stop offset="0%" stopColor="#ca8a04" />
          <stop offset="70%" stopColor="#facc15" />
          <stop offset="100%" stopColor="#fef08a" />
        </linearGradient>
        <linearGradient id="chrome-pillar-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#475569" />
          <stop offset="35%" stopColor="#cbd5e1" />
          <stop offset="70%" stopColor="#94a3b8" />
          <stop offset="100%" stopColor="#334155" />
        </linearGradient>
        <linearGradient id="pillar-diam-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#312e81" />
          <stop offset="40%" stopColor="#e0e7ff" />
          <stop offset="60%" stopColor="#818cf8" />
          <stop offset="100%" stopColor="#1e1b4b" />
        </linearGradient>
        <linearGradient id="frosted-glass-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.15)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0.02)" />
        </linearGradient>
      </defs>

      {/* 1. Canvas Background */}
      <rect width="200" height="200" fill={bgStyle.bg.startsWith('url') ? undefined : bgStyle.bg} style={bgStyle.bg.startsWith('url') ? { fill: bgStyle.bg } : undefined} />
      
      {/* 2. Background Special Effect */}
      {bgStyle.effect}

      {/* 3. Render Procedural Core Body */}
      {renderBody()}

      {/* 4. Render Procedural Eyes details */}
      {renderEyes()}

      {/* 5. Accessories */}
      {renderAccessory()}

      {/* 6. Frontal Cell Obstacles layer (Over the body) */}
      {renderCellObstacles()}

      {/* 7. Subtle HUD scanner grid */}
      <rect cx="10" cy="10" width="180" height="180" fill="none" stroke="rgba(147,51,234,0.15)" strokeWidth="0.5" x="10" y="10" />
      <path d="M 10,25 L 10,10 L 25,10 M 175,10 L 190,10 L 190,25 M 190,175 L 190,190 L 175,190 M 25,190 L 10,190 L 10,175" fill="none" stroke="rgba(147,51,234,0.4)" strokeWidth="1" />
    </svg>
  );
}
