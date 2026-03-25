'use client';

/**
 * Inline SVG illustrations of Stitch (Experiment 626)
 * Stylized 2D vector art that fits the warm, whimsical aesthetic
 * 
 * @param {'happy'|'eating'|'surfing'|'sleeping'|'waving'|'logo'} mood
 * @param {number} size - width/height in px
 */
export default function StitchMascot({ mood = 'happy', size = 80, className = '', style = {} }) {
    const moods = {
        happy: <StitchHappy size={size} />,
        eating: <StitchEating size={size} />,
        surfing: <StitchSurfing size={size} />,
        sleeping: <StitchSleeping size={size} />,
        waving: <StitchWaving size={size} />,
        logo: <StitchLogo size={size} />,
    };

    return (
        <div className={className} style={{ width: size, height: size, flexShrink: 0, ...style }}>
            {moods[mood] || moods.happy}
        </div>
    );
}

/* ========== Stitch - Happy (completed goals) ========== */
function StitchHappy({ size }) {
    return (
        <svg viewBox="0 0 120 120" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <ellipse cx="60" cy="68" rx="30" ry="32" fill="#4169E1" />
            {/* Belly */}
            <ellipse cx="60" cy="75" rx="18" ry="16" fill="#7EB6E8" />
            {/* Head */}
            <circle cx="60" cy="42" r="24" fill="#4169E1" />
            {/* Left ear */}
            <ellipse cx="32" cy="22" rx="12" ry="20" fill="#4169E1" transform="rotate(-20 32 22)" />
            <ellipse cx="32" cy="22" rx="7" ry="14" fill="#6B8DD6" transform="rotate(-20 32 22)" />
            <ellipse cx="32" cy="22" rx="4" ry="10" fill="#FF9ECE" transform="rotate(-20 32 22)" />
            {/* Right ear */}
            <ellipse cx="88" cy="22" rx="12" ry="20" fill="#4169E1" transform="rotate(20 88 22)" />
            <ellipse cx="88" cy="22" rx="7" ry="14" fill="#6B8DD6" transform="rotate(20 88 22)" />
            <ellipse cx="88" cy="22" rx="4" ry="10" fill="#FF9ECE" transform="rotate(20 88 22)" />
            {/* Eyes */}
            <ellipse cx="50" cy="38" rx="7" ry="8" fill="white" />
            <ellipse cx="70" cy="38" rx="7" ry="8" fill="white" />
            <circle cx="52" cy="38" r="3.5" fill="#1a1a2e" />
            <circle cx="68" cy="38" r="3.5" fill="#1a1a2e" />
            <circle cx="53" cy="36" r="1.2" fill="white" />
            <circle cx="69" cy="36" r="1.2" fill="white" />
            {/* Nose */}
            <ellipse cx="60" cy="44" rx="3.5" ry="2.5" fill="#2a2a4e" />
            <ellipse cx="59" cy="43.5" rx="1" ry="0.7" fill="#5a5a8e" />
            {/* Happy mouth */}
            <path d="M50 50 Q55 57 60 56 Q65 57 70 50" stroke="#1a1a2e" strokeWidth="2" fill="none" strokeLinecap="round" />
            {/* Cheek spots */}
            <circle cx="40" cy="45" r="3" fill="rgba(255, 158, 206, 0.4)" />
            <circle cx="80" cy="45" r="3" fill="rgba(255, 158, 206, 0.4)" />
            {/* Arms */}
            <ellipse cx="35" cy="68" rx="8" ry="5" fill="#4169E1" transform="rotate(-15 35 68)" />
            <ellipse cx="85" cy="68" rx="8" ry="5" fill="#4169E1" transform="rotate(15 85 68)" />
            {/* Feet */}
            <ellipse cx="48" cy="96" rx="10" ry="5" fill="#4169E1" />
            <ellipse cx="72" cy="96" rx="10" ry="5" fill="#4169E1" />
            {/* Stars around */}
            <text x="16" y="15" fontSize="10" opacity="0.6">✨</text>
            <text x="95" y="12" fontSize="8" opacity="0.5">⭐</text>
        </svg>
    );
}

/* ========== Stitch - Eating (meal logging) ========== */
function StitchEating({ size }) {
    return (
        <svg viewBox="0 0 120 120" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <ellipse cx="60" cy="70" rx="30" ry="32" fill="#4169E1" />
            <ellipse cx="60" cy="77" rx="18" ry="16" fill="#7EB6E8" />
            {/* Head */}
            <circle cx="60" cy="42" r="24" fill="#4169E1" />
            {/* Left ear */}
            <ellipse cx="32" cy="22" rx="12" ry="20" fill="#4169E1" transform="rotate(-25 32 22)" />
            <ellipse cx="32" cy="22" rx="7" ry="14" fill="#6B8DD6" transform="rotate(-25 32 22)" />
            <ellipse cx="32" cy="22" rx="4" ry="10" fill="#FF9ECE" transform="rotate(-25 32 22)" />
            {/* Right ear */}
            <ellipse cx="88" cy="22" rx="12" ry="20" fill="#4169E1" transform="rotate(25 88 22)" />
            <ellipse cx="88" cy="22" rx="7" ry="14" fill="#6B8DD6" transform="rotate(25 88 22)" />
            <ellipse cx="88" cy="22" rx="4" ry="10" fill="#FF9ECE" transform="rotate(25 88 22)" />
            {/* Eyes - excited */}
            <ellipse cx="50" cy="38" rx="7" ry="8" fill="white" />
            <ellipse cx="70" cy="38" rx="7" ry="8" fill="white" />
            <circle cx="52" cy="37" r="4" fill="#1a1a2e" />
            <circle cx="68" cy="37" r="4" fill="#1a1a2e" />
            <circle cx="53.5" cy="35.5" r="1.5" fill="white" />
            <circle cx="69.5" cy="35.5" r="1.5" fill="white" />
            {/* Nose */}
            <ellipse cx="60" cy="44" rx="3.5" ry="2.5" fill="#2a2a4e" />
            {/* Open happy mouth */}
            <ellipse cx="60" cy="52" rx="7" ry="5" fill="#1a1a2e" />
            <ellipse cx="60" cy="50" rx="5" ry="2" fill="#FF6B8A" />
            {/* Cheeks */}
            <circle cx="40" cy="46" r="3.5" fill="rgba(255, 158, 206, 0.4)" />
            <circle cx="80" cy="46" r="3.5" fill="rgba(255, 158, 206, 0.4)" />
            {/* Left arm holding bowl */}
            <ellipse cx="32" cy="68" rx="9" ry="5" fill="#4169E1" transform="rotate(-30 32 68)" />
            {/* Right arm */}
            <ellipse cx="88" cy="68" rx="9" ry="5" fill="#4169E1" transform="rotate(20 88 68)" />
            {/* Bowl of food */}
            <ellipse cx="38" cy="62" rx="12" ry="5" fill="#E8D5A3" />
            <path d="M26 62 Q32 72 50 62" fill="#C4856A" opacity="0.6" />
            <circle cx="34" cy="59" r="2" fill="#A8B89C" />
            <circle cx="40" cy="58" r="1.5" fill="#C75B5B" />
            <circle cx="37" cy="60" r="1.8" fill="#E8D5A3" />
            {/* Feet */}
            <ellipse cx="48" cy="98" rx="10" ry="5" fill="#4169E1" />
            <ellipse cx="72" cy="98" rx="10" ry="5" fill="#4169E1" />
        </svg>
    );
}

/* ========== Stitch - Surfing (activity streak) ========== */
function StitchSurfing({ size }) {
    return (
        <svg viewBox="0 0 140 120" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Wave */}
            <path d="M0 95 Q20 80 40 90 Q60 100 80 88 Q100 76 120 85 Q130 90 140 88 L140 120 L0 120Z" fill="#A8D4E8" opacity="0.4" />
            <path d="M0 100 Q25 88 50 95 Q75 102 100 92 Q120 84 140 92 L140 120 L0 120Z" fill="#A8D4E8" opacity="0.25" />
            {/* Surfboard */}
            <ellipse cx="70" cy="82" rx="30" ry="4" fill="#E8D5A3" transform="rotate(-5 70 82)" />
            <line x1="42" y1="83" x2="98" y2="79" stroke="#C4856A" strokeWidth="1" opacity="0.5" />
            {/* Stitch body on surfboard */}
            <ellipse cx="70" cy="60" rx="18" ry="20" fill="#4169E1" />
            <ellipse cx="70" cy="65" rx="11" ry="10" fill="#7EB6E8" />
            {/* Head */}
            <circle cx="70" cy="38" r="16" fill="#4169E1" />
            {/* Ears flapping */}
            <ellipse cx="50" cy="22" rx="8" ry="14" fill="#4169E1" transform="rotate(-35 50 22)" />
            <ellipse cx="50" cy="22" rx="5" ry="9" fill="#6B8DD6" transform="rotate(-35 50 22)" />
            <ellipse cx="90" cy="22" rx="8" ry="14" fill="#4169E1" transform="rotate(35 90 22)" />
            <ellipse cx="90" cy="22" rx="5" ry="9" fill="#6B8DD6" transform="rotate(35 90 22)" />
            {/* Eyes */}
            <ellipse cx="64" cy="35" rx="5" ry="6" fill="white" />
            <ellipse cx="76" cy="35" rx="5" ry="6" fill="white" />
            <circle cx="65.5" cy="35" r="2.5" fill="#1a1a2e" />
            <circle cx="74.5" cy="35" r="2.5" fill="#1a1a2e" />
            {/* Nose */}
            <ellipse cx="70" cy="40" rx="2.5" ry="1.8" fill="#2a2a4e" />
            {/* Big smile */}
            <path d="M63 44 Q67 49 70 48 Q73 49 77 44" stroke="#1a1a2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Arms spread for balance */}
            <line x1="52" y1="55" x2="38" y2="48" stroke="#4169E1" strokeWidth="6" strokeLinecap="round" />
            <line x1="88" y1="55" x2="102" y2="48" stroke="#4169E1" strokeWidth="6" strokeLinecap="round" />
            {/* Feet on board */}
            <ellipse cx="62" cy="78" rx="6" ry="3" fill="#4169E1" />
            <ellipse cx="78" cy="77" rx="6" ry="3" fill="#4169E1" />
            {/* Splash */}
            <text x="15" y="90" fontSize="10" opacity="0.4">💦</text>
            <text x="115" y="85" fontSize="8" opacity="0.3">🌊</text>
        </svg>
    );
}

/* ========== Stitch - Sleeping (empty states/night) ========== */
function StitchSleeping({ size }) {
    return (
        <svg viewBox="0 0 120 120" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body curled up */}
            <ellipse cx="60" cy="75" rx="34" ry="26" fill="#4169E1" />
            <ellipse cx="60" cy="80" rx="20" ry="14" fill="#7EB6E8" />
            {/* Head resting */}
            <circle cx="46" cy="52" r="22" fill="#4169E1" />
            {/* Ears drooped */}
            <ellipse cx="26" cy="36" rx="10" ry="16" fill="#4169E1" transform="rotate(-40 26 36)" />
            <ellipse cx="26" cy="36" rx="6" ry="11" fill="#6B8DD6" transform="rotate(-40 26 36)" />
            <ellipse cx="66" cy="34" rx="10" ry="16" fill="#4169E1" transform="rotate(10 66 34)" />
            <ellipse cx="66" cy="34" rx="6" ry="11" fill="#6B8DD6" transform="rotate(10 66 34)" />
            {/* Closed eyes - peaceful lines */}
            <path d="M36 49 Q40 52 44 49" stroke="#1a1a2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            <path d="M48 49 Q52 52 56 49" stroke="#1a1a2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            {/* Nose */}
            <ellipse cx="46" cy="55" rx="3" ry="2" fill="#2a2a4e" />
            {/* Slight smile */}
            <path d="M42 58 Q46 61 50 58" stroke="#1a1a2e" strokeWidth="1.2" fill="none" strokeLinecap="round" />
            {/* Tail curled */}
            <path d="M88 68 Q95 55 90 48 Q85 42 80 48" stroke="#4169E1" strokeWidth="6" fill="none" strokeLinecap="round" />
            {/* Z's floating */}
            <text x="70" y="30" fontSize="14" fill="#B8A9C9" fontFamily="serif" fontWeight="bold" opacity="0.7">Z</text>
            <text x="82" y="20" fontSize="10" fill="#B8A9C9" fontFamily="serif" fontWeight="bold" opacity="0.5">z</text>
            <text x="90" y="14" fontSize="7" fill="#B8A9C9" fontFamily="serif" fontWeight="bold" opacity="0.3">z</text>
            {/* Stars */}
            <circle cx="100" cy="25" r="1.5" fill="#E8D5A3" opacity="0.4" />
            <circle cx="95" cy="10" r="1" fill="#E8D5A3" opacity="0.3" />
        </svg>
    );
}

/* ========== Stitch - Waving (greeting/hello) ========== */
function StitchWaving({ size }) {
    return (
        <svg viewBox="0 0 120 120" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <ellipse cx="60" cy="70" rx="28" ry="30" fill="#4169E1" />
            <ellipse cx="60" cy="76" rx="17" ry="15" fill="#7EB6E8" />
            {/* Head */}
            <circle cx="60" cy="42" r="23" fill="#4169E1" />
            {/* Left ear */}
            <ellipse cx="34" cy="22" rx="11" ry="18" fill="#4169E1" transform="rotate(-18 34 22)" />
            <ellipse cx="34" cy="22" rx="6" ry="12" fill="#6B8DD6" transform="rotate(-18 34 22)" />
            <ellipse cx="34" cy="22" rx="3.5" ry="8" fill="#FF9ECE" transform="rotate(-18 34 22)" />
            {/* Right ear - perked up */}
            <ellipse cx="86" cy="18" rx="11" ry="18" fill="#4169E1" transform="rotate(25 86 18)" />
            <ellipse cx="86" cy="18" rx="6" ry="12" fill="#6B8DD6" transform="rotate(25 86 18)" />
            <ellipse cx="86" cy="18" rx="3.5" ry="8" fill="#FF9ECE" transform="rotate(25 86 18)" />
            {/* Eyes */}
            <ellipse cx="51" cy="39" rx="6.5" ry="7.5" fill="white" />
            <ellipse cx="69" cy="39" rx="6.5" ry="7.5" fill="white" />
            <circle cx="53" cy="39" r="3.2" fill="#1a1a2e" />
            <circle cx="67" cy="39" r="3.2" fill="#1a1a2e" />
            <circle cx="54" cy="37" r="1.2" fill="white" />
            <circle cx="68" cy="37" r="1.2" fill="white" />
            {/* Nose */}
            <ellipse cx="60" cy="45" rx="3.2" ry="2.2" fill="#2a2a4e" />
            {/* Wide happy smile */}
            <path d="M50 50 Q55 56 60 55 Q65 56 70 50" stroke="#1a1a2e" strokeWidth="1.8" fill="none" strokeLinecap="round" />
            {/* Left arm down */}
            <ellipse cx="36" cy="70" rx="7" ry="4.5" fill="#4169E1" transform="rotate(-10 36 70)" />
            {/* Right arm waving up */}
            <path d="M84 60 Q92 48 96 38" stroke="#4169E1" strokeWidth="8" fill="none" strokeLinecap="round" />
            {/* Waving hand */}
            <circle cx="98" cy="35" r="5" fill="#4169E1" />
            <line x1="100" y1="30" x2="103" y2="26" stroke="#4169E1" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="98" y1="30" x2="99" y2="25" stroke="#4169E1" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="96" y1="30" x2="95" y2="26" stroke="#4169E1" strokeWidth="2.5" strokeLinecap="round" />
            {/* Feet */}
            <ellipse cx="48" cy="96" rx="9" ry="4.5" fill="#4169E1" />
            <ellipse cx="72" cy="96" rx="9" ry="4.5" fill="#4169E1" />
            {/* Sparkle near wave */}
            <text x="104" y="22" fontSize="10" opacity="0.5">✨</text>
        </svg>
    );
}

/* ========== Stitch - Logo/Icon (minimal silhouette) ========== */
function StitchLogo({ size }) {
    return (
        <svg viewBox="0 0 80 80" width={size} height={size} fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Head */}
            <circle cx="40" cy="42" r="20" fill="#4169E1" />
            {/* Left ear */}
            <ellipse cx="18" cy="20" rx="9" ry="16" fill="#4169E1" transform="rotate(-20 18 20)" />
            <ellipse cx="18" cy="20" rx="4.5" ry="10" fill="#7EB6E8" transform="rotate(-20 18 20)" />
            {/* Right ear */}
            <ellipse cx="62" cy="20" rx="9" ry="16" fill="#4169E1" transform="rotate(20 62 20)" />
            <ellipse cx="62" cy="20" rx="4.5" ry="10" fill="#7EB6E8" transform="rotate(20 62 20)" />
            {/* Eyes */}
            <ellipse cx="33" cy="39" rx="5" ry="6" fill="white" />
            <ellipse cx="47" cy="39" rx="5" ry="6" fill="white" />
            <circle cx="34.5" cy="39" r="2.5" fill="#1a1a2e" />
            <circle cx="45.5" cy="39" r="2.5" fill="#1a1a2e" />
            <circle cx="35.5" cy="37.5" r="1" fill="white" />
            <circle cx="46.5" cy="37.5" r="1" fill="white" />
            {/* Nose */}
            <ellipse cx="40" cy="44" rx="2.5" ry="1.8" fill="#2a2a4e" />
            {/* Smile */}
            <path d="M34 48 Q37 52 40 51 Q43 52 46 48" stroke="#1a1a2e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            {/* Body hint */}
            <ellipse cx="40" cy="66" rx="16" ry="12" fill="#4169E1" />
            <ellipse cx="40" cy="68" rx="10" ry="7" fill="#7EB6E8" />
        </svg>
    );
}
