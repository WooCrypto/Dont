import React, { useState } from 'react';
import { Download, Copy, Check, Sparkles, Sliders, Palette, Layout, Award, Terminal, ShieldAlert } from 'lucide-react';
import { generateProceduralNFT } from '../types';
import GildedWardenLogo from './GildedWardenLogo';

export default function BrandLogoStudio() {
  const [logoSource, setLogoSource] = useState<'official' | 'sandbox'>('official');
  const [activeTier, setActiveTier] = useState<'god' | 'legendary' | 'epic' | 'rare' | 'common'>('god');
  const [logoTheme, setLogoTheme] = useState<'cosmic' | 'gilded' | 'stealth' | 'neon'>('cosmic');
  const [logoLayout, setLogoLayout] = useState<'full' | 'circle' | 'wordmark'>('full');
  const [copied, setCopied] = useState<boolean>(false);

  // Theme Spec Definitions
  const themeSpecs = {
    cosmic: {
      name: 'Cosmic Electra',
      primaryGrad: ['#c084fc', '#6366f1', '#06b6d4'],
      glow: 'rgba(147, 51, 234, 0.4)',
      bgGrad: 'from-purple-950/20 via-black to-zinc-950/50',
      accentText: 'text-purple-400',
      tagColor: 'border-purple-500/30 text-purple-400 bg-purple-950/20'
    },
    gilded: {
      name: '24K Supreme Gilded',
      primaryGrad: ['#fef08a', '#eab308', '#854d0e'],
      glow: 'rgba(234, 179, 8, 0.4)',
      bgGrad: 'from-amber-950/20 via-black to-zinc-950/50',
      accentText: 'text-yellow-400',
      tagColor: 'border-yellow-500/30 text-yellow-500 bg-yellow-950/20'
    },
    stealth: {
      name: 'Stealth Carbon Matrix',
      primaryGrad: ['#94a3b8', '#374151', '#0f172a'],
      glow: 'rgba(148, 163, 184, 0.25)',
      bgGrad: 'from-zinc-900/30 via-black to-zinc-950/50',
      accentText: 'text-zinc-400',
      tagColor: 'border-zinc-500/30 text-zinc-400 bg-zinc-900/40'
    },
    neon: {
      name: 'Cyberpunk Hot Magenta',
      primaryGrad: ['#ff007f', '#ec4899', '#f43f5e'],
      glow: 'rgba(236, 72, 153, 0.45)',
      bgGrad: 'from-pink-950/20 via-black to-zinc-950/50',
      accentText: 'text-pink-400',
      tagColor: 'border-pink-500/30 text-pink-400 bg-pink-950/25'
    }
  };

  const selectedTheme = themeSpecs[logoTheme];

  const getOfficialSvgString = (): string => {
    return `<svg viewBox="0 0 500 500" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <filter id="gold-neon-glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feMerge>
        <feMergeNode in="blur" />
        <feMergeNode in="blur" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <filter id="eye-laser-glow" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="10" result="blur1" />
      <feGaussianBlur stdDeviation="4" result="blur2" />
      <feMerge>
        <feMergeNode in="blur1" />
        <feMergeNode in="blur2" />
        <feMergeNode in="SourceGraphic" />
      </feMerge>
    </filter>
    <linearGradient id="gold-metal-bright" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#fff3bf" />
      <stop offset="30%" stop-color="#ffd43b" />
      <stop offset="70%" stop-color="#f59e0b" />
      <stop offset="100%" stop-color="#b45309" />
    </linearGradient>
    <linearGradient id="gold-bars-grad" x1="0%" y1="100%" x2="0%" y2="0%">
      <stop offset="0%" stop-color="#78350f" />
      <stop offset="35%" stop-color="#d97706" />
      <stop offset="70%" stop-color="#facc15" />
      <stop offset="100%" stop-color="#fef08a" />
    </linearGradient>
    <linearGradient id="crystal-facet-light" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" />
      <stop offset="50%" stop-color="#e2e8f0" />
      <stop offset="100%" stop-color="#cbd5e1" />
    </linearGradient>
    <linearGradient id="crystal-facet-medium" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#cbd5e1" />
      <stop offset="60%" stop-color="#94a3b8" />
      <stop offset="100%" stop-color="#64748b" />
    </linearGradient>
    <linearGradient id="crystal-facet-dark" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#64748b" />
      <stop offset="50%" stop-color="#475569" />
      <stop offset="100%" stop-color="#334155" />
    </linearGradient>
    <radialGradient id="eye-glow-rad" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#fff7ed" />
      <stop offset="25%" stop-color="#fbbf24" />
      <stop offset="65%" stop-color="#ea580c" stop-opacity="0.8" />
      <stop offset="100%" stop-color="#7c2d12" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="vignette-black" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#111116" stop-opacity="0.5" />
      <stop offset="100%" stop-color="#050507" stop-opacity="1" />
    </radialGradient>
  </defs>
  <rect width="500" height="500" fill="url(#vignette-black)" rx="24" />
  <g stroke="#ffffff" stroke-width="0.5" opacity="0.04">
    <line x1="0" y1="50" x2="500" y2="50" /><line x1="0" y1="100" x2="500" y2="100" />
    <line x1="0" y1="150" x2="500" y2="150" /><line x1="0" y1="200" x2="500" y2="200" />
    <line x1="0" y1="250" x2="500" y2="250" /><line x1="0" y1="300" x2="500" y2="300" />
    <line x1="0" y1="350" x2="500" y2="350" /><line x1="0" y1="400" x2="500" y2="400" />
    <line x1="0" y1="450" x2="500" y2="450" />
    <line x1="50" y1="0" x2="50" y2="500" /><line x1="100" y1="0" x2="100" y2="500" />
    <line x1="150" y1="0" x2="150" y2="500" /><line x1="200" y1="0" x2="200" y2="500" />
    <line x1="250" y1="0" x2="250" y2="500" /><line x1="300" y1="0" x2="300" y2="500" />
    <line x1="350" y1="0" x2="350" y2="500" /><line x1="400" y1="0" x2="400" y2="500" />
    <line x1="450" y1="0" x2="450" y2="500" />
  </g>
  <g stroke="url(#gold-metal-bright)" stroke-width="1.5" fill="none" filter="url(#gold-neon-glow)" opacity="0.65">
    <rect x="90" y="90" width="320" height="320" rx="4" stroke-width="1" stroke-dasharray="300,10,20,10" />
    <rect x="98" y="98" width="304" height="304" rx="2" stroke-width="2.5" />
    <rect x="106" y="106" width="288" height="288" rx="1" stroke-width="0.8" opacity="0.5" stroke-dasharray="5,5" />
    <path d="M 90,150 L 60,150 L 60,180" /><circle cx="60" cy="180" r="3" fill="url(#gold-metal-bright)" />
    <path d="M 410,150 L 440,150 L 440,180" /><circle cx="440" cy="180" r="3" fill="url(#gold-metal-bright)" />
    <path d="M 90,350 L 50,350 L 50,320" /><circle cx="50" cy="320" r="3.5" fill="url(#gold-metal-bright)" />
    <path d="M 410,350 L 450,350 L 450,320" /><circle cx="450" cy="320" r="3.5" fill="url(#gold-metal-bright)" />
    <path d="M 210,90 L 210,65 L 180,65" /><circle cx="180" cy="65" r="2.5" fill="url(#gold-metal-bright)" />
    <path d="M 290,90 L 290,65 L 320,65" /><circle cx="320" cy="65" r="2.5" fill="url(#gold-metal-bright)" />
  </g>
  <g fill="url(#gold-metal-bright)" opacity="0.75">
    <circle cx="120" cy="80" r="2" /><circle cx="380" cy="80" r="1.5" />
    <circle cx="85" cy="220" r="1.2" /><circle cx="420" cy="240" r="2" />
    <circle cx="130" cy="420" r="1.5" /><circle cx="370" cy="425" r="2" />
    <circle cx="210" cy="40" r="1" /><circle cx="280" cy="40" r="1.8" />
    <polygon points="70,110 73,115 70,120 67,115" />
    <polygon points="425,115 428,120 425,125 422,120" />
    <polygon points="435,390 437,393 435,396 433,393" opacity="0.5" />
    <polygon points="65,390 67,393 65,396 63,393" opacity="0.5" />
  </g>
  <g filter="url(#gold-neon-glow)" stroke="#000000" stroke-width="1" opacity="0.95">
    <rect x="115" y="240" width="12" height="100" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="131" y="220" width="12" height="130" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="147" y="195" width="12" height="170" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="163" y="170" width="12" height="210" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="179" y="150" width="12" height="240" fill="url(#gold-bars-grad)" rx="2" />
  </g>
  <g filter="url(#gold-neon-glow)" stroke="#000000" stroke-width="1" opacity="0.95">
    <rect x="373" y="240" width="12" height="100" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="357" y="220" width="12" height="130" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="341" y="195" width="12" height="170" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="325" y="170" width="12" height="210" fill="url(#gold-bars-grad)" rx="2" />
    <rect x="309" y="150" width="12" height="240" fill="url(#gold-bars-grad)" rx="2" />
  </g>
  <g stroke="#ffffff" stroke-width="0.5" stroke-opacity="0.15">
    <polygon points="187,170 188,105 210,122" fill="url(#crystal-facet-dark)" />
    <polygon points="210,122 188,105 214,138" fill="url(#crystal-facet-medium)" />
    <polygon points="313,170 312,105 290,122" fill="url(#crystal-facet-dark)" />
    <polygon points="290,122 312,105 286,138" fill="url(#crystal-facet-medium)" />
    <polygon points="200,160 201,88 230,111" fill="url(#crystal-facet-medium)" />
    <polygon points="230,111 201,88 237,135" fill="url(#crystal-facet-light)" />
    <polygon points="300,160 299,88 270,111" fill="url(#crystal-facet-dark)" />
    <polygon points="270,111 299,88 263,135" fill="url(#crystal-facet-medium)" />
    <polygon points="250,150 250,25 220,100" fill="url(#crystal-facet-dark)" />
    <polygon points="250,150 250,25 280,100" fill="url(#crystal-facet-light)" />
    <polygon points="220,100 250,25 250,152" fill="url(#crystal-facet-medium)" opacity="0.5" />
  </g>
  <g stroke="#000000" stroke-width="0.5">
    <polygon points="184,175 186,138 250,115 314,138 316,175" fill="url(#crystal-facet-light)" />
    <polygon points="184,175 250,162 250,115" fill="url(#crystal-facet-medium)" opacity="0.6" />
    <polygon points="316,175 250,162 250,115" fill="url(#crystal-facet-dark)" opacity="0.4" />
    <circle cx="215" cy="148" r="4.5" fill="url(#gold-bars-grad)" />
    <polygon points="215,143 218,148 215,153 212,148" fill="#fff" opacity="0.7" />
    <circle cx="285" cy="148" r="4.5" fill="url(#gold-bars-grad)" />
    <polygon points="285,143 288,148 285,153 282,148" fill="#fff" opacity="0.7" />
    <polygon points="230,125 270,125 250,90" fill="url(#gold-bars-grad)" stroke="url(#gold-metal-bright)" stroke-width="1" filter="url(#gold-neon-glow)" />
    <polygon points="250,96 262,112 250,124 238,112" fill="#0c0a0f" />
    <polygon points="250,100 258,112 250,120 242,112" fill="url(#gold-metal-bright)" />
  </g>
  <g stroke="#2d3748" stroke-width="0.5">
    <polygon points="184,175 316,175 312,205 188,205" fill="url(#crystal-facet-medium)" />
    <polygon points="250,175 316,175 312,205 250,205" fill="url(#crystal-facet-dark)" opacity="0.4" />
    <polygon points="188,205 220,205 190,260" fill="url(#crystal-facet-medium)" />
    <polygon points="312,205 280,205 310,260" fill="url(#crystal-facet-dark)" />
    <polygon points="190,260 220,205 240,250 205,280" fill="url(#crystal-facet-medium)" />
    <polygon points="310,260 280,205 260,250 295,280" fill="url(#crystal-facet-dark)" />
    <polygon points="220,205 280,205 250,230" fill="url(#crystal-facet-light)" />
    <polygon points="220,205 250,205 250,230" fill="url(#crystal-facet-medium)" opacity="0.3" />
    <polygon points="205,280 240,250 250,300" fill="url(#crystal-facet-medium)" />
    <polygon points="295,280 260,250 250,300" fill="url(#crystal-facet-dark)" />
    <polygon points="205,280 250,300 250,340 200,310" fill="url(#crystal-facet-dark)" />
    <polygon points="295,280 250,300 250,340 300,310" fill="url(#crystal-facet-medium)" opacity="0.8" />
    <polygon points="240,250 260,250 250,285" fill="url(#crystal-facet-light)" />
    <polygon points="240,250 250,250 250,285" fill="url(#crystal-facet-medium)" opacity="0.5" />
  </g>
  <g stroke="#ea580c" stroke-width="1" filter="url(#eye-laser-glow)">
    <polygon points="202,218 244,228 238,245 198,235" fill="url(#eye-glow-rad)" />
    <polygon points="205,221 241,229 236,242 201,234" fill="#ffea79" />
    <polygon points="298,218 256,228 262,245 302,235" fill="url(#eye-glow-rad)" />
    <polygon points="295,221 259,229 264,242 299,234" fill="#ffea79" />
  </g>
  <g stroke="#1e293b" stroke-width="0.5">
    <polygon points="200,340 300,340 310,385 190,385" fill="url(#crystal-facet-dark)" />
    <polygon points="250,340 300,340 310,385 250,385" fill="url(#crystal-facet-medium)" opacity="0.4" />
    <polygon points="190,385 220,410 250,385" fill="url(#gold-bars-grad)" />
    <polygon points="310,385 280,410 250,385" fill="url(#gold-bars-grad)" />
    <polygon points="216,400 284,400 250,455" fill="url(#crystal-facet-medium)" stroke="url(#gold-metal-bright)" stroke-width="1.2" filter="url(#gold-neon-glow)" />
    <polygon points="250,400 284,400 250,455" fill="url(#crystal-facet-dark)" opacity="0.4" />
    <polygon points="250,408 266,424 250,440 234,424" fill="url(#gold-bars-grad)" stroke="url(#gold-metal-bright)" stroke-width="1" />
    <polygon points="250,414 258,424 250,434 242,424" fill="#000000" />
    <circle cx="250" cy="424" r="2" fill="#fff" />
  </g>
  <path d="M 170,390 L 195,365" stroke="url(#gold-metal-bright)" stroke-width="1.5" opacity="0.3" />
  <path d="M 330,390 L 305,365" stroke="url(#gold-metal-bright)" stroke-width="1.5" opacity="0.3" />
</svg>`;
  };

  // Raw interactive SVG code compilation helper
  const compileSvgString = (): string => {
    if (logoSource === 'official') {
      return getOfficialSvgString();
    }
    // Gradient definitions
    const gradDef = `
    <defs>
      <linearGradient id="primary-logo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${selectedTheme.primaryGrad[0]}" />
        <stop offset="50%" stop-color="${selectedTheme.primaryGrad[1]}" />
        <stop offset="100%" stop-color="${selectedTheme.primaryGrad[2] || selectedTheme.primaryGrad[1]}" />
      </linearGradient>
      <linearGradient id="metallic-metal-grad" x1="0%" y1="100%" x2="0%" y2="0%">
        <stop offset="0%" stop-color="#1e293b" />
        <stop offset="50%" stop-color="#94a3b8" />
        <stop offset="100%" stop-color="#cbd5e1" />
      </linearGradient>
      <radialGradient id="logo-glow-filter" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="${selectedTheme.primaryGrad[0]}" stop-opacity="0.3" />
        <stop offset="100%" stop-color="${selectedTheme.primaryGrad[1]}" stop-opacity="0" />
      </radialGradient>
      <filter id="vector-shadow">
        <feDropShadow dx="0" dy="8" stdDeviation="12" flood-color="${selectedTheme.primaryGrad[1]}" flood-opacity="0.3"/>
      </filter>
    </defs>
    `;

    const backgroundElement = `<rect width="500" height="500" rx="40" fill="#040406" stroke="#1f2937" stroke-width="1.5" />
    <circle cx="250" cy="250" r="230" fill="url(#logo-glow-filter)" />`;

    // Mathematical blueprint lines for premium structural asset look
    const guides = `
    <g opacity="0.12" stroke="#4b5563" stroke-width="1">
      <circle cx="250" cy="240" r="190" fill="none" stroke-dasharray="8,4" />
      <circle cx="250" cy="240" r="140" fill="none" />
      <circle cx="250" cy="240" r="95" fill="none" stroke-dasharray="3,3" />
      <line x1="60" y1="240" x2="440" y2="240" />
      <line x1="250" y1="50" x2="250" y2="430" />
      <path d="M 115,105 L 385,375 M 115,375 L 385,105" stroke-dasharray="4,4" />
    </g>
    `;

    // Outer Ring decoration
    const outerRing = `
    <g>
      <circle cx="250" cy="240" r="180" fill="none" stroke="url(#primary-logo-grad)" stroke-width="2" />
      <circle cx="250" cy="240" r="172" fill="none" stroke="#1f2937" stroke-dasharray="3,12" stroke-width="3" />
      {/* Decorative corner ticks */}
      <path d="M 250,55 A 185,185 0 0,1 380,110" fill="none" stroke="url(#primary-logo-grad)" stroke-width="1" stroke-linecap="round" opacity="0.4" />
      <path d="M 250,425 A 185,185 0 0,1 120,370" fill="none" stroke="url(#primary-logo-grad)" stroke-width="1" stroke-linecap="round" opacity="0.4" />
    </g>
    `;

    // Circular brand text wrapping
    const brandTexts = `
    <path id="brand-text-path-top" d="M 80,240 A 170,170 0 0,1 420,240" fill="none" />
    <path id="brand-text-path-bottom" d="M 420,240 A 170,170 0 0,1 80,240" fill="none" />
    <text font-family="monospace" font-size="11" font-weight="900" letter-spacing="4" fill="#94a3b8">
      <textPath href="#brand-text-path-top" startOffset="50%" text-anchor="middle">
        THE PENITENTIARY LABS • SECTOR 3000
      </textPath>
    </text>
    <text font-family="monospace" font-size="10" font-weight="bold" letter-spacing="3" fill="url(#primary-logo-grad)">
      <textPath href="#brand-text-path-bottom" startOffset="50%" text-anchor="middle">
        ★ DIAMENT-HAND IMMUNITY PROTOCOL ★
      </textPath>
    </text>
    `;

    // Center icon graphic representing Warden / Inmate Helmet & Crown
    const centerIcon = `
    <g transform="translate(150, 130)" filter="url(#vector-shadow)">
      {/* Glassmorphic Cyber Shield background backdrop */}
      <circle cx="100" cy="110" r="55" fill="#0c0a0f" stroke="#1f2937" stroke-width="1.5" />
      
      {/* Golden Crown */}
      ${activeTier === 'god' ? `
      <g transform="translate(0, -5)">
        <polygon points="65,92 72,70 100,82 128,70 135,92" fill="url(#primary-logo-grad)" stroke="${selectedTheme.primaryGrad[1]}" stroke-width="1" />
        <circle cx="72" cy="70" r="3" fill="#fff" />
        <circle cx="100" cy="82" r="3.5" fill="#ef4444" />
        <circle cx="128" cy="70" r="3" fill="#fff" />
        <line x1="65" y1="92" x2="135" y2="92" stroke="#111827" stroke-width="1.5" />
      </g>
      ` : `
      <polygon points="75,94 80,82 100,90 120,82 125,94" fill="#475569" stroke="#94a3b8" stroke-width="0.8" />
      `}

      {/* Cyber Inmate Headpiece Helmet Base */}
      <path d="M 60,150 C 60,110 68,100 100,100 C 132,100 140,110 140,150 Z" fill="#14121a" stroke="url(#primary-logo-grad)" stroke-width="2" />
      
      {/* Electronic Eye Plate with custom laser lens */}
      <rect x="72" y="112" width="56" height="15" rx="3.5" fill="#030712" stroke="url(#primary-logo-grad)" stroke-width="1" />
      <line x1="77" y1="120" x2="123" y2="120" stroke="${selectedTheme.primaryGrad[0]}" stroke-width="2" stroke-linecap="round" />
      <circle cx="100" cy="120" r="3" fill="#fff" className="animate-pulse" />

      {/* Grid lines over plate */}
      <line x1="60" y1="140" x2="140" y2="140" stroke="#1f2937" stroke-width="1" stroke-dasharray="2,2" />
      
      {/* Frontal Prison Bars overlaying the centerpiece for structural honesty */}
      <line x1="50" y1="85" x2="50" y2="175" stroke="#334155" stroke-width="3" opacity="0.65" />
      <line x1="85" y1="85" x2="85" y2="175" stroke="#334155" stroke-width="3" opacity="0.65" />
      <line x1="115" y1="85" x2="115" y2="175" stroke="#334155" stroke-width="3" opacity="0.65" />
      <line x1="150" y1="85" x2="150" y2="175" stroke="#334155" stroke-width="3" opacity="0.65" />
    </g>
    `;

    // Horizontal layout bottom wordmark
    const wordmark = `
    <g transform="translate(0, 395)">
      <text x="250" y="40" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-weight="900" font-size="22" letter-spacing="10" fill="#ffffff" text-anchor="middle">
        PAPERHAND
      </text>
      <text x="255" y="60" font-family="monospace" font-weight="black" font-size="10" letter-spacing="5" fill="url(#primary-logo-grad)" text-anchor="middle">
        PENITENTIARY LABS
      </text>
    </g>
    `;

    if (logoLayout === 'circle') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="50 40 400 400" width="100%" height="100%">
        ${gradDef}
        <ellipse cx="250" cy="240" rx="190" ry="190" fill="#040406" stroke="#1f2937" stroke-width="1.5" />
        <circle cx="250" cy="240" r="190" fill="url(#logo-glow-filter)" />
        ${guides}
        ${outerRing}
        ${brandTexts}
        ${centerIcon}
      </svg>`;
    }

    if (logoLayout === 'wordmark') {
      return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 80 500 180" width="100%" height="100%">
        ${gradDef}
        <rect width="500" height="180" rx="20" fill="#040406" stroke="#1f2937" stroke-width="1" />
        <g transform="translate(-110, -50)">
          ${centerIcon}
        </g>
        <g transform="translate(180, 45)">
          <text x="0" y="40" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif" font-weight="900" font-size="28" letter-spacing="6" fill="#ffffff">
            PAPERHAND
          </text>
          <text x="2" y="65" font-family="monospace" font-weight="black" font-size="11" letter-spacing="8" fill="url(#primary-logo-grad)">
            PENITENTIARY LABS
          </text>
          <text x="2" y="85" font-family="monospace" font-size="9" fill="#4b5563" letter-spacing="1.5">
            SOLANA DESTRUCTION experimentos
          </text>
        </g>
      </svg>`;
    }

    // Default Full Layout Lockup
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 500" width="100%" height="100%">
      ${gradDef}
      ${backgroundElement}
      ${guides}
      ${outerRing}
      ${brandTexts}
      ${centerIcon}
      ${wordmark}
    </svg>`;
  };

  const copySvgText = () => {
    navigator.clipboard.writeText(compileSvgString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadSvgFile = () => {
    const dataStr = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(compileSvgString());
    const anchor = document.createElement('a');
    anchor.setAttribute('href', dataStr);
    anchor.setAttribute('download', `paperhand-penitentiary-logo-${logoTheme}-${logoLayout}.svg`);
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
  };

  // Pre-load the active procedural reference
  const mockMetaData = generateProceduralNFT(activeTier === 'god' ? 777 : activeTier === 'legendary' ? 990 : activeTier === 'epic' ? 550 : activeTier === 'rare' ? 100 : 121);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-mono">
      
      {/* Column 1: Config Controller Panel */}
      <section className="lg:col-span-5 bg-zinc-950 border border-zinc-90 w-full rounded-2xl p-6 flex flex-col justify-between space-y-6">
        
        <div className="space-y-6">
          <div className="border-b border-zinc-900 pb-3">
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest block font-bold">Vector Rendering Core</span>
            <h3 className="text-sm font-bold text-white uppercase mt-0.5 flex items-center space-x-1.5">
              <Sliders className="w-4 h-4 text-purple-400" />
              <span>Logo Blueprint Configurator</span>
            </h3>
          </div>

          {/* Logo Source Selection Toggle */}
          <div className="space-y-2">
            <label className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold">
              Select Logo Asset Variant
            </label>
            <div className="grid grid-cols-2 gap-1 bg-zinc-900/50 p-1 rounded-lg border border-zinc-900">
              <button
                onClick={() => setLogoSource('official')}
                className={`py-2 text-[10px] font-black uppercase rounded transition-all text-center cursor-pointer ${
                  logoSource === 'official' 
                    ? 'bg-gradient-to-r from-yellow-500 to-amber-600 text-black' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                👑 Official Gilded
              </button>
              <button
                onClick={() => setLogoSource('sandbox')}
                className={`py-2 text-[10px] font-black uppercase rounded transition-all text-center cursor-pointer ${
                  logoSource === 'sandbox' 
                    ? 'bg-zinc-800 text-white' 
                    : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                ⚙️ Sandbox Builder
              </button>
            </div>
          </div>

          {logoSource === 'official' ? (
            <div className="bg-yellow-950/15 border border-yellow-500/20 p-4 rounded-xl space-y-2 font-mono">
              <span className="text-[9px] font-black text-yellow-400 uppercase tracking-widest flex items-center gap-1.5">
                <Award className="w-4 h-4 text-yellow-400 animate-pulse" /> 
                <span>Official Brand Emblem</span>
              </span>
              <p className="text-[10px] text-zinc-400 leading-relaxed font-sans">
                You have active custody of the **Sacred Gilded Warden**. This premium lockup represents the official website logo and is bundled for immediate deployment.
              </p>
              <div className="text-[9px] text-zinc-500 leading-normal font-sans pt-1 border-t border-zinc-900">
                • Format: **High-precision SVG Vector**<br />
                • Dimensions: **Infinite scalability**<br />
                • Design: **Low-poly silver steel + 24K gold**
              </div>
            </div>
          ) : (
            <>
              {/* Configuration Selector: Character / Tier Rarity Source */}
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold">
                  1. Character Reference Shell
                </label>
                <div className="grid grid-cols-5 gap-1.5 bg-zinc-900/50 p-1 rounded-lg border border-zinc-900">
                  {(['god', 'legendary', 'epic', 'rare', 'common'] as const).map((tier) => (
                    <button
                      key={tier}
                      onClick={() => setActiveTier(tier)}
                      className={`py-2 text-[9px] font-black uppercase rounded transition-all text-center cursor-pointer ${
                        activeTier === tier 
                          ? 'bg-zinc-800 text-white font-black' 
                          : 'text-zinc-500 hover:text-zinc-400'
                      }`}
                    >
                      {tier === 'god' ? '👑 God' : tier}
                    </button>
                  ))}
                </div>
                <p className="text-[9px] text-zinc-500 leading-normal font-sans">
                  Matches attributes modeled from <b className="text-zinc-400">{mockMetaData.name}</b> (Tier: {mockMetaData.attributes[0].value}).
                </p>
              </div>

              {/* Configuration Selector: Branding Theme Preset */}
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5 text-zinc-450" />
                  <span>2. Color Accent Palette</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {(['cosmic', 'gilded', 'stealth', 'neon'] as const).map((t) => (
                    <button
                      key={t}
                      onClick={() => setLogoTheme(t)}
                      className={`p-3 text-left rounded-xl border text-xs flex flex-col justify-between transition-all cursor-pointer ${
                        logoTheme === t
                          ? 'bg-zinc-900 text-white border-zinc-700'
                          : 'bg-zinc-950 text-zinc-400 border-zinc-900 hover:bg-zinc-900/60'
                      }`}
                    >
                      <span className="font-bold text-[10px]">{themeSpecs[t].name}</span>
                      <div className="flex gap-1 mt-2">
                        {themeSpecs[t].primaryGrad.map((c, i) => (
                          <div key={i} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: c }} />
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Configuration Selector: Logo Layout Pattern */}
              <div className="space-y-2">
                <label className="text-[10px] text-zinc-400 uppercase tracking-wider block font-bold flex items-center gap-1">
                  <Layout className="w-3.5 h-3.5 text-zinc-450" />
                  <span>3. Output Lockup Layout</span>
                </label>
                <div className="grid grid-cols-3 gap-1.5 bg-zinc-900/50 p-1 rounded-lg border border-zinc-900">
                  {(['full', 'circle', 'wordmark'] as const).map((l) => (
                    <button
                      key={l}
                      onClick={() => setLogoLayout(l)}
                      className={`py-2 text-[9px] font-black uppercase rounded transition-all text-center cursor-pointer ${
                        logoLayout === l
                          ? 'bg-zinc-800 text-white'
                          : 'text-zinc-500 hover:text-zinc-400'
                      }`}
                    >
                      {l === 'full' ? 'Full Emblem' : l === 'circle' ? 'Token App Icon' : 'Horizontal Wordmark'}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Vector Asset Actions */}
        <div className="space-y-3 pt-6 border-t border-zinc-900">
          <button
            onClick={downloadSvgFile}
            className="w-full bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-black font-extrabold uppercase text-[11px] tracking-wider py-3 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all shadow-[0_0_15px_rgba(234,179,8,0.2)] cursor-pointer"
          >
            <Download className="w-4 h-4 text-black" />
            <span>Save scalable vector (.SVG)</span>
          </button>

          <button
            onClick={copySvgText}
            className="w-full bg-zinc-900 hover:bg-zinc-850 border border-zinc-850 hover:border-zinc-750 text-zinc-300 font-bold uppercase text-[10px] tracking-wider py-2.5 px-4 rounded-xl flex items-center justify-center space-x-2 transition-all cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied code to clipboard!' : 'Copy raw SVG source code'}</span>
          </button>
        </div>

      </section>

      {/* Column 2: Live Digital Rendering View Canvas */}
      <section className="lg:col-span-7 border border-zinc-900 bg-zinc-950/80 rounded-2xl p-6 flex flex-col justify-between align-middle text-center relative overflow-hidden space-y-4">
        
        {/* Neon Backdrop Light Flare */}
        <div 
          className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--tw-gradient-stops))] opacity-10 pointer-events-none transition-all duration-500" 
          style={{ 
            '--tw-gradient-from': `${selectedTheme.primaryGrad[0]}35`, 
            '--tw-gradient-to': 'transparent',
            '--tw-gradient-stops': `var(--tw-gradient-from), var(--tw-gradient-to)`
          } as React.CSSProperties}
        />

        <div className="flex justify-between items-center border-b border-zinc-900 pb-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-[#ebebeb] bg-zinc-900 border border-zinc-850 px-2.5 py-0.5 rounded flex items-center gap-1.5">
            <Award className="w-3 h-3 text-yellow-400 animate-pulse" />
            <span>Pristine Vector Sandbox Render</span>
          </span>
          <span className="text-[9px] text-zinc-500">Scale: Auto scalable vector graphic</span>
        </div>

        {/* Live Scalable SVG Mount Frame */}
        <div className="flex-1 flex items-center justify-center p-4">
          <div 
            className="w-full max-w-[340px] aspect-square transition-all duration-300 transform p-4 bg-black/60 rounded-3xl border border-zinc-900/60 shadow-2xl shadow-black hover:scale-[1.01]"
            dangerouslySetInnerHTML={{ __html: compileSvgString() }}
          />
        </div>

        {/* Dynamic metadata status lines footer */}
        <div className="border-t border-zinc-910/80 bg-zinc-950 p-4 rounded-xl border border-zinc-900 text-left space-y-2">
          <div className="flex items-center space-x-2">
            <Terminal className="w-3.5 h-3.5 text-purple-400" />
            <span className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Asset Metadata Compiler Logs:</span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-[9px] text-zinc-500 font-mono">
            <div>• Grid Precision: <b className="text-zinc-400 font-bold">500x500 Grid Units</b></div>
            <div>• Layer Standard: <b className="text-zinc-400 font-bold">SVG Vector 1.1</b></div>
            <div>• Base character: <b className="text-zinc-400 font-bold">Inmate #{activeTier === 'god' ? '777' : activeTier === 'legendary' ? '990' : 'Inmate'}</b></div>
            <div>• Active Palette: <b className="text-emerald-400 font-bold">{selectedTheme.name}</b></div>
          </div>
        </div>

      </section>

    </div>
  );
}
