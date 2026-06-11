import React from 'react';

interface GildedWardenLogoProps {
  className?: string;
  size?: 'logo' | 'sm' | 'md' | 'lg' | 'giant' | 'inline';
  animated?: boolean;
}

export default function GildedWardenLogo({ 
  className = '', 
  size = 'md', 
  animated = true 
}: GildedWardenLogoProps) {
  // Dimension mapping
  const sizeClasses = {
    logo: 'w-10 h-10',
    sm: 'w-24 h-24',
    md: 'w-64 h-64 md:w-80 md:h-80',
    lg: 'w-full max-w-[400px] aspect-square',
    giant: 'w-full max-w-[550px] aspect-square',
    inline: 'w-6 h-6 inline-block',
  };

  return (
    <div className={`relative select-none ${sizeClasses[size]} ${className}`}>
      <svg 
        viewBox="0 0 500 500" 
        width="100%" 
        height="100%" 
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        <defs>
          {/* Glowing Filter Definitions */}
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

          {/* Golden Palette Gradients */}
          <linearGradient id="gold-metal-bright" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff3bf" />
            <stop offset="30%" stopColor="#ffd43b" />
            <stop offset="70%" stopColor="#f59e0b" />
            <stop offset="100%" stopColor="#b45309" />
          </linearGradient>

          <linearGradient id="gold-bars-grad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#78350f" />
            <stop offset="35%" stopColor="#d97706" />
            <stop offset="70%" stopColor="#facc15" />
            <stop offset="100%" stopColor="#fef08a" />
          </linearGradient>

          <linearGradient id="crystal-facet-light" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="50%" stopColor="#e2e8f0" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>

          <linearGradient id="crystal-facet-medium" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#cbd5e1" />
            <stop offset="60%" stopColor="#94a3b8" />
            <stop offset="100%" stopColor="#64748b" />
          </linearGradient>

          <linearGradient id="crystal-facet-dark" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#64748b" />
            <stop offset="50%" stopColor="#475569" />
            <stop offset="100%" stopColor="#334155" />
          </linearGradient>

          {/* Electric Eye Ray */}
          <radialGradient id="eye-glow-rad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7ed" />
            <stop offset="25%" stopColor="#fbbf24" />
            <stop offset="65%" stopColor="#ea580c" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#7c2d12" stopOpacity="0" />
          </radialGradient>

          {/* Ambient Dark radial underlying */}
          <radialGradient id="vignette-black" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#111116" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#050507" stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* 1. Underlying dark frame canvas backing */}
        <rect width="500" height="500" fill="url(#vignette-black)" rx="24" />
        
        {/* Subtle background tech matrix lines */}
        <g stroke="#ffffff" strokeWidth="0.5" opacity="0.04">
          <line x1="0" y1="50" x2="500" y2="50" />
          <line x1="0" y1="100" x2="500" y2="100" />
          <line x1="0" y1="150" x2="500" y2="150" />
          <line x1="0" y1="200" x2="500" y2="200" />
          <line x1="0" y1="250" x2="500" y2="250" />
          <line x1="0" y1="300" x2="500" y2="300" />
          <line x1="0" y1="350" x2="500" y2="350" />
          <line x1="0" y1="400" x2="500" y2="400" />
          <line x1="0" y1="450" x2="500" y2="450" />
          <line x1="50" y1="0" x2="50" y2="500" />
          <line x1="100" y1="0" x2="100" y2="500" />
          <line x1="150" y1="0" x2="150" y2="500" />
          <line x1="200" y1="0" x2="200" y2="500" />
          <line x1="250" y1="0" x2="250" y2="500" />
          <line x1="300" y1="0" x2="300" y2="500" />
          <line x1="350" y1="0" x2="350" y2="500" />
          <line x1="400" y1="0" x2="400" y2="500" />
          <line x1="450" y1="0" x2="450" y2="500" />
        </g>

        {/* 2. outer neon wireframes & circuit pathways */}
        <g stroke="url(#gold-metal-bright)" strokeWidth="1.5" fill="none" filter="url(#gold-neon-glow)" opacity="0.65">
          {/* Double nested golden squares */}
          <rect x="90" y="90" width="320" height="320" rx="4" strokeWidth="1" strokeDasharray="300,10,20,10" />
          <rect x="98" y="98" width="304" height="304" rx="2" strokeWidth="2.5" />
          <rect x="106" y="106" width="288" height="288" rx="1" strokeWidth="0.8" opacity="0.5" strokeDasharray="5,5" />

          {/* Circuit nodes / orthogonal pathways protruding */}
          <path d="M 90,150 L 60,150 L 60,180" />
          <circle cx="60" cy="180" r="3" fill="url(#gold-metal-bright)" />
          
          <path d="M 410,150 L 440,150 L 440,180" />
          <circle cx="440" cy="180" r="3" fill="url(#gold-metal-bright)" />

          <path d="M 90,350 L 50,350 L 50,320" />
          <circle cx="50" cy="320" r="3.5" fill="url(#gold-metal-bright)" />

          <path d="M 410,350 L 450,350 L 450,320" />
          <circle cx="450" cy="320" r="3.5" fill="url(#gold-metal-bright)" />

          <path d="M 210,90 L 210,65 L 180,65" />
          <circle cx="180" cy="65" r="2.5" fill="url(#gold-metal-bright)" />

          <path d="M 290,90 L 290,65 L 320,65" />
          <circle cx="320" cy="65" r="2.5" fill="url(#gold-metal-bright)" />
        </g>

        {/* Delicate golden stardust particles drifting outwards */}
        <g fill="url(#gold-metal-bright)" opacity="0.75" className={animated ? "animate-pulse" : ""}>
          <circle cx="120" cy="80" r="2" />
          <circle cx="380" cy="80" r="1.5" />
          <circle cx="85" cy="220" r="1.2" />
          <circle cx="420" cy="240" r="2" />
          <circle cx="130" cy="420" r="1.5" />
          <circle cx="370" cy="425" r="2" />
          <circle cx="210" cy="40" r="1" />
          <circle cx="280" cy="40" r="1.8" />
          
          {/* Small diamond sparkles */}
          <polygon points="70,110 73,115 70,120 67,115" />
          <polygon points="425,115 428,120 425,125 422,120" />
          <polygon points="435,390 437,393 435,396 433,393" opacity="0.5" />
          <polygon points="65,390 67,393 65,396 63,393" opacity="0.5" />
        </g>

        {/* 3. Golden Soundwave Stacked Bars (Left & Right Sides) */}
        {/* Left stack (Stepped soundwave pillars) */}
        <g filter="url(#gold-neon-glow)" stroke="#000000" strokeWidth="1" opacity="0.95">
          {/* Pillar 1 */}
          <rect x="115" y="240" width="12" height="100" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 2 */}
          <rect x="131" y="220" width="12" height="130" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 3 */}
          <rect x="147" y="195" width="12" height="170" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 4 */}
          <rect x="163" y="170" width="12" height="210" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 5 (Anchor block) */}
          <rect x="179" y="150" width="12" height="240" fill="url(#gold-bars-grad)" rx="2" />
        </g>

        {/* Right stack (Stepped soundwave pillars symmetrically mapped) */}
        <g filter="url(#gold-neon-glow)" stroke="#000000" strokeWidth="1" opacity="0.95">
          {/* Pillar 1 */}
          <rect x="373" y="240" width="12" height="100" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 2 */}
          <rect x="357" y="220" width="12" height="130" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 3 */}
          <rect x="341" y="195" width="12" height="170" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 4 */}
          <rect x="325" y="170" width="12" height="210" fill="url(#gold-bars-grad)" rx="2" />
          {/* Pillar 5 (Anchor block) */}
          <rect x="309" y="150" width="12" height="240" fill="url(#gold-bars-grad)" rx="2" />
        </g>

        {/* 4. Crown Spires (Polygonal Crystals) */}
        <g stroke="#ffffff" strokeWidth="0.5" strokeOpacity="0.15">
          
          {/* Outer Left Spire (#1) */}
          <polygon points="187,170 188,105 210,122" fill="url(#crystal-facet-dark)" />
          <polygon points="210,122 188,105 214,138" fill="url(#crystal-facet-medium)" />

          {/* Outer Right Spire (#5) */}
          <polygon points="313,170 312,105 290,122" fill="url(#crystal-facet-dark)" />
          <polygon points="290,122 312,105 286,138" fill="url(#crystal-facet-medium)" />

          {/* Inner Left Spire (#2) */}
          <polygon points="200,160 201,88 230,111" fill="url(#crystal-facet-medium)" />
          <polygon points="230,111 201,88 237,135" fill="url(#crystal-facet-light)" />

          {/* Inner Right Spire (#4) */}
          <polygon points="300,160 299,88 270,111" fill="url(#crystal-facet-dark)" />
          <polygon points="270,111 299,88 263,135" fill="url(#crystal-facet-medium)" />

          {/* Majestic Center Spire (#3) */}
          <polygon points="250,150 250,25 220,100" fill="url(#crystal-facet-dark)" />
          <polygon points="250,150 250,25 280,100" fill="url(#crystal-facet-light)" />
          <polygon points="220,100 250,25 250,152" fill="url(#crystal-facet-medium)" opacity="0.5" />
          
        </g>

        {/* 5. Gilded Sovereign Crown Band */}
        <g stroke="#000000" strokeWidth="0.5">
          {/* Main Crown metallic block */}
          <polygon points="184,175 186,138 250,115 314,138 316,175" fill="url(#crystal-facet-light)" />
          <polygon points="184,175 250,162 250,115" fill="url(#crystal-facet-medium)" opacity="0.6" />
          <polygon points="316,175 250,162 250,115" fill="url(#crystal-facet-dark)" opacity="0.4" />
          
          {/* Nested Crown jewels */}
          <circle cx="215" cy="148" r="4.5" fill="url(#gold-bars-grad)" />
          <polygon points="215,143 218,148 215,153 212,148" fill="#fff" opacity="0.7" />

          <circle cx="285" cy="148" r="4.5" fill="url(#gold-bars-grad)" />
          <polygon points="285,143 288,148 285,153 282,148" fill="#fff" opacity="0.7" />

          {/* Gilded crest triangle frame at center of crown */}
          <polygon points="230,125 270,125 250,90" fill="url(#gold-bars-grad)" stroke="url(#gold-metal-bright)" strokeWidth="1" filter="url(#gold-neon-glow)" />
          {/* Internal diamond motif */}
          <polygon points="250,96 262,112 250,124 238,112" fill="#0c0a0f" />
          <polygon points="250,100 258,112 250,120 242,112" fill="url(#gold-metal-bright)" />
        </g>

        {/* 6. Inmate Face Mask Chassis (Polygonal low-poly design) */}
        <g stroke="#2d3748" strokeWidth="0.5">
          {/* Crown-to-head transition plate */}
          <polygon points="184,175 316,175 312,205 188,205" fill="url(#crystal-facet-medium)" />
          <polygon points="250,175 316,175 312,205 250,205" fill="url(#crystal-facet-dark)" opacity="0.4" />

          {/* Symmetrical cheeks and temple facets */}
          {/* Left temple */}
          <polygon points="188,205 220,205 190,260" fill="url(#crystal-facet-medium)" />
          {/* Right temple */}
          <polygon points="312,205 280,205 310,260" fill="url(#crystal-facet-dark)" />
          
          {/* Left cheek bone */}
          <polygon points="190,260 220,205 240,250 205,280" fill="url(#crystal-facet-medium)" />
          {/* Right cheek bone */}
          <polygon points="310,260 280,205 260,250 295,280" fill="url(#crystal-facet-dark)" />

          {/* Center forehead plate */}
          <polygon points="220,205 280,205 250,230" fill="url(#crystal-facet-light)" />
          <polygon points="220,205 250,205 250,230" fill="url(#crystal-facet-medium)" opacity="0.3" />

          {/* Chin low-poly base structure */}
          <polygon points="205,280 240,250 250,300" fill="url(#crystal-facet-medium)" />
          <polygon points="295,280 260,250 250,300" fill="url(#crystal-facet-dark)" />

          {/* Jaw panels */}
          <polygon points="205,280 250,300 250,340 200,310" fill="url(#crystal-facet-dark)" />
          <polygon points="295,280 250,300 250,340 300,310" fill="url(#crystal-facet-medium)" opacity="0.8" />
          
          {/* Nose guard facets */}
          <polygon points="240,250 260,250 250,285" fill="url(#crystal-facet-light)" />
          <polygon points="240,250 250,250 250,285" fill="url(#crystal-facet-medium)" opacity="0.5" />
        </g>

        {/* 7. HIGH INTENSITY GLOWING LED VISOR EYES (Angular hexagonal visor) */}
        <g stroke="#ea580c" strokeWidth="1" filter="url(#eye-laser-glow)">
          {/* Symmetrical left glowing energy field */}
          <polygon points="202,218 244,228 238,245 198,235" fill="url(#eye-glow-rad)" />
          <polygon points="205,221 241,229 236,242 201,234" fill="#ffea79" />
          
          {/* Symmetrical right glowing energy field */}
          <polygon points="298,218 256,228 262,245 302,235" fill="url(#eye-glow-rad)" />
          <polygon points="295,221 259,229 264,242 299,234" fill="#ffea79" />
        </g>

        {/* 8. Metal Collar Armor Plate & Chain Medallion */}
        <g stroke="#1e293b" strokeWidth="0.5">
          {/* Base collar segment */}
          <polygon points="200,340 300,340 310,385 190,385" fill="url(#crystal-facet-dark)" />
          <polygon points="250,340 300,340 310,385 250,385" fill="url(#crystal-facet-medium)" opacity="0.4" />
          
          {/* Collar outer gold outline panels */}
          <polygon points="190,385 220,410 250,385" fill="url(#gold-bars-grad)" />
          <polygon points="310,385 280,410 250,385" fill="url(#gold-bars-grad)" />
          
          {/* Nested gold breastplate shield */}
          <polygon points="216,400 284,400 250,455" fill="url(#crystal-facet-medium)" stroke="url(#gold-metal-bright)" strokeWidth="1.2" filter="url(#gold-neon-glow)" />
          <polygon points="250,400 284,400 250,455" fill="url(#crystal-facet-dark)" opacity="0.4" />

          {/* Gilded diamond core icon on collar */}
          <polygon points="250,408 266,424 250,440 234,424" fill="url(#gold-bars-grad)" stroke="url(#gold-metal-bright)" strokeWidth="1" />
          {/* Core high contrast dark center */}
          <polygon points="250,414 258,424 250,434 242,424" fill="#000000" />
          <circle cx="250" cy="424" r="2" fill="#fff" className={animated ? "animate-pulse" : ""} />
        </g>
        
        {/* Symmetrical wire cables on left/right background collar */}
        <path d="M 170,390 L 195,365" stroke="url(#gold-metal-bright)" strokeWidth="1.5" opacity="0.3" />
        <path d="M 330,390 L 305,365" stroke="url(#gold-metal-bright)" strokeWidth="1.5" opacity="0.3" />

      </svg>
    </div>
  );
}
