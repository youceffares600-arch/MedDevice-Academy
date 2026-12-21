import type { DeviceLesson, Language } from '../types/academy.ts';
import { pickText } from '../data/i18n.ts';
import { useTheme } from '../context/ThemeContext.tsx';

interface DeviceDiagramProps {
  device: DeviceLesson;
  lang: Language;
  interactive?: boolean;
  selectedComponentId?: string | null;
  onSelectComponent?: (id: string) => void;
  compact?: boolean;
}

function renderSchematic(kind: DeviceLesson['diagramKind'], isDark: boolean) {
  const strokeMain = isDark ? '#38BDF8' : '#0A5C8A';
  const strokeAccent = isDark ? '#2DD4BF' : '#0D9488';
  const strokeBlue = isDark ? '#60A5FA' : '#0284C7';
  const fillSoft = isDark ? '#14263D' : '#EBF5FB';
  const fillTeal = isDark ? '#0C2E32' : '#E6F7F6';
  const fillCard = isDark ? '#0F1E31' : '#FFFFFF';
  const fillFrame = isDark ? '#0D1C2E' : '#F8FAFC';
  const fillScreen = isDark ? '#061322' : '#0B2545';
  const textBody = isDark ? '#CBD5E1' : '#475569';
  const textSub = isDark ? '#94A3B8' : '#334155';
  const textTeal = isDark ? '#5EEAD4' : '#0F766E';
  const textBlue = isDark ? '#7DD3FC' : '#0369A1';
  const textIndigo = isDark ? '#93C5FD' : '#1E40AF';
  const textIndigoSub = isDark ? '#BFDBFE' : '#3B82F6';
  const redFill = isDark ? '#2A1219' : '#FEF2F2';
  const redStroke = isDark ? '#F87171' : '#DC2626';
  const redText = isDark ? '#FCA5A5' : '#B91C1C';
  const redSub = isDark ? '#FECACA' : '#7F1D1D';
  const gantryStroke = isDark ? '#334155' : '#CBD5E1';
  const gridFill = isDark ? '#1E293B' : '#E2E8F0';
  const gridLine = isDark ? '#94A3B8' : '#0F172A';
  const toolStroke = isDark ? '#CBD5E1' : '#334155';
  const blueLine = isDark ? '#60A5FA' : '#2563EB';
  const blueBoxStroke = isDark ? '#3B82F6' : '#1D4ED8';

  switch (kind) {
    case 'ecg':
      return (
        <g>
          {/* Lead cables */}
          <rect x="30" y="130" width="90" height="60" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <circle cx="52" cy="152" r="6" fill={strokeAccent} />
          <circle cx="75" cy="152" r="6" fill={strokeMain} />
          <circle cx="98" cy="152" r="6" fill={strokeBlue} />
          <path d="M120 160 H165" stroke={strokeMain} strokeWidth="2.5" markerEnd="url(#arrow)" />
          {/* Isolation CF */}
          <rect x="165" y="122" width="100" height="76" rx="8" fill={fillCard} stroke={strokeMain} strokeWidth="2" strokeDasharray="5 3" />
          <text x="215" y="156" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeMain}>CF Isolation</text>
          <text x="215" y="172" textAnchor="middle" fontSize="9.5" fill={textBody}>&lt; 10 µA</text>
          <path d="M265 160 H295 V125 H305" stroke={strokeMain} strokeWidth="2" fill="none" />
          {/* Instrumentation Amp triangle */}
          <polygon points="305,90 305,160 375,125" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="330" y="129" fontSize="10" fontWeight="600" fill={strokeAccent}>INA</text>
          {/* DRL loop */}
          <rect x="305" y="185" width="70" height="32" rx="6" fill={fillSoft} stroke={strokeMain} strokeWidth="1.5" />
          <text x="340" y="205" textAnchor="middle" fontSize="10" fontWeight="600" fill={strokeMain}>DRL</text>
          <path d="M375 125 H415 V160 H425" stroke={strokeMain} strokeWidth="2" fill="none" />
          {/* Filter + ADC */}
          <rect x="425" y="128" width="95" height="64" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="472" y="155" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>0.05–150 Hz</text>
          <text x="472" y="172" textAnchor="middle" fontSize="9.5" fill={textBody}>ADC 24-bit</text>
          <path d="M520 160 H548" stroke={strokeMain} strokeWidth="2" />
          {/* Display waveform */}
          <rect x="548" y="108" width="118" height="104" rx="8" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <path
            d="M558 164 H576 L582 156 L588 164 H596 L601 174 L608 128 L615 182 L620 164 H632 L640 151 L648 164 H658"
            stroke="#2DD4BF"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="607" y="198" textAnchor="middle" fontSize="9" fill="#94A3B8">25 mm/s · 10 mm/mV</text>
        </g>
      );

    case 'ultrasound':
      return (
        <g>
          {/* Transducer & Acoustic wave */}
          <rect x="50" y="125" width="76" height="72" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="88" y="158" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeMain}>PZT</text>
          <text x="88" y="174" textAnchor="middle" fontSize="9.5" fill={textBody}>2–15 MHz</text>
          <path d="M132 140 Q150 161 132 182" stroke={strokeAccent} strokeWidth="2" fill="none" />
          <path d="M144 132 Q168 161 144 190" stroke={strokeAccent} strokeWidth="1.6" fill="none" opacity="0.65" />
          {/* T/R Switch */}
          <path d="M170 155 H206" stroke={strokeMain} strokeWidth="2" />
          <rect x="206" y="114" width="104" height="62" rx="8" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <text x="258" y="142" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Pulser / RX</text>
          <text x="258" y="158" textAnchor="middle" fontSize="9.5" fill={textBody}>T/R Switch</text>
          {/* Beamformer */}
          <path d="M310 145 H342" stroke={strokeMain} strokeWidth="2" />
          <rect x="342" y="114" width="108" height="62" rx="8" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="396" y="142" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeAccent}>Beamformer</text>
          <text x="396" y="158" textAnchor="middle" fontSize="9.5" fill={textTeal}>Delay &amp; Sum</text>
          {/* TGC & Doppler */}
          <path d="M450 145 L478 190 H488" stroke={strokeMain} strokeWidth="2" fill="none" />
          <rect x="488" y="162" width="96" height="62" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="536" y="190" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>TGC + FFT</text>
          <text x="536" y="206" textAnchor="middle" fontSize="9.5" fill={textBody}>Doppler Mode</text>
          {/* Sector display */}
          <path d="M584 190 L612 135" stroke={strokeMain} strokeWidth="2" />
          <rect x="576" y="64" width="96" height="82" rx="8" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <path d="M624 76 L588 134 A68 68 0 0 0 660 134 Z" fill="#0E7490" opacity="0.45" stroke="#2DD4BF" strokeWidth="1.5" />
          <path d="M604 114 Q624 102 644 116" stroke="#5EEAD4" strokeWidth="1.5" fill="none" />
        </g>
      );

    case 'mri':
      return (
        <g>
          {/* Faraday room frame */}
          <rect x="115" y="42" width="445" height="236" rx="14" fill={fillFrame} stroke={strokeMain} strokeWidth="2" strokeDasharray="8 4" />
          <text x="542" y="64" textAnchor="end" fontSize="10" fontWeight="600" fill={strokeMain}>Faraday Cage (RF Shield)</text>
          {/* Magnet cross section */}
          <rect x="190" y="76" width="280" height="44" rx="12" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="330" y="102" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeMain}>B₀ Cryostat · He 4.2 K (1.5T / 3T)</text>
          <rect x="190" y="204" width="280" height="44" rx="12" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="330" y="230" textAnchor="middle" fontSize="10.5" fill={strokeMain}>Superconducting Coils</text>
          {/* Gradient coils */}
          <rect x="215" y="128" width="230" height="16" rx="6" fill={fillTeal} stroke={strokeAccent} strokeWidth="1.5" />
          <rect x="215" y="180" width="230" height="16" rx="6" fill={fillTeal} stroke={strokeAccent} strokeWidth="1.5" />
          <text x="196" y="164" textAnchor="end" fontSize="10" fontWeight="600" fill={strokeAccent}>Gx Gy Gz</text>
          {/* Patient Bore & RF Coil */}
          <rect x="242" y="150" width="176" height="24" rx="8" fill={fillCard} stroke={strokeBlue} strokeWidth="2" />
          <text x="330" y="166" textAnchor="middle" fontSize="10" fontWeight="600" fill={textBlue}>RF Coil · ω₀ = γ·B₀</text>
          {/* Console */}
          <rect x="580" y="150" width="90" height="104" rx="8" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <circle cx="625" cy="194" r="24" fill="#164E63" stroke="#2DD4BF" strokeWidth="1.6" />
          <circle cx="625" cy="194" r="10" fill="#38BDF8" opacity="0.7" />
          <text x="625" y="240" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">k-Space FFT</text>
          <path d="M460 162 H580" stroke={strokeAccent} strokeWidth="2" strokeDasharray="4 3" />
        </g>
      );

    case 'ct':
      return (
        <g>
          {/* Gantry Ring */}
          <circle cx="340" cy="160" r="118" fill="none" stroke={gantryStroke} strokeWidth="18" />
          <circle cx="340" cy="160" r="118" fill="none" stroke={strokeMain} strokeWidth="2" strokeDasharray="8 6" />
          <circle cx="340" cy="160" r="46" fill={fillCard} stroke="#94A3B8" strokeWidth="2" />
          <ellipse cx="340" cy="160" rx="22" ry="14" fill={fillSoft} stroke={strokeMain} strokeWidth="1.6" />
          {/* X-ray tube */}
          <rect x="298" y="42" width="84" height="32" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="340" y="62" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>X-Ray Tube</text>
          {/* Collimator */}
          <rect x="308" y="88" width="64" height="16" rx="4" fill={fillTeal} stroke={strokeAccent} strokeWidth="1.6" />
          {/* Fan beam */}
          <polygon points="340,74 260,248 420,248" fill="#0EA5E9" opacity={isDark ? '0.2' : '0.16'} stroke={strokeBlue} strokeWidth="1.2" />
          {/* Detector arc */}
          <path d="M242 232 Q340 286 438 232" stroke={strokeAccent} strokeWidth="10" fill="none" strokeLinecap="round" />
          <text x="340" y="294" textAnchor="middle" fontSize="10" fontWeight="600" fill={strokeAccent}>64–320 Detector Rows</text>
          <text x="150" y="164" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Slip Ring</text>
          {/* Reconstruction Station */}
          <path d="M442 222 H534" stroke={strokeMain} strokeWidth="2" />
          <rect x="534" y="118" width="118" height="108" rx="8" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <circle cx="593" cy="162" r="28" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
          <circle cx="593" cy="162" r="14" fill="#94A3B8" opacity="0.6" />
          <text x="593" y="210" textAnchor="middle" fontSize="9.5" fill="#5EEAD4">HU · CTDIvol</text>
        </g>
      );

    case 'xray':
      return (
        <g>
          {/* HV Generator */}
          <rect x="44" y="82" width="116" height="80" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="102" y="118" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeMain}>HV Gen</text>
          <text x="102" y="136" textAnchor="middle" fontSize="9.5" fill={textBody}>40–150 kV</text>
          <path d="M160 116 H208" stroke={strokeMain} strokeWidth="2.4" />
          {/* X-Ray Tube */}
          <rect x="208" y="62" width="118" height="72" rx="12" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <line x1="230" y1="84" x2="230" y2="112" stroke={redStroke} strokeWidth="3" />
          <polygon points="292,76 308,98 292,120" fill={isDark ? '#94A3B8' : '#64748B'} />
          <text x="267" y="126" textAnchor="middle" fontSize="9" fill={textBody}>Tungsten Anode</text>
          {/* Collimator */}
          <rect x="228" y="150" width="78" height="26" rx="5" fill={fillTeal} stroke={strokeAccent} strokeWidth="1.8" />
          <text x="267" y="167" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={strokeAccent}>Collimator + Al</text>
          {/* Beam to patient / DR */}
          <polygon points="267,134 220,256 314,256" fill="#0EA5E9" opacity={isDark ? '0.2' : '0.16'} />
          {/* Horizontal schematic continuation for grid & DR */}
          <rect x="422" y="88" width="24" height="156" rx="4" fill={gridFill} stroke={textBody} strokeWidth="1.6" />
          <line x1="434" y1="96" x2="434" y2="236" stroke={gridLine} strokeWidth="1" strokeDasharray="4 4" />
          <text x="434" y="264" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={textSub}>Grid + AEC</text>
          <path d="M314 166 H422" stroke={strokeBlue} strokeWidth="2" strokeDasharray="6 4" />
          <path d="M446 166 H510" stroke={strokeAccent} strokeWidth="2.4" />
          {/* DR Flat Panel */}
          <rect x="510" y="82" width="124" height="168" rx="10" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <rect x="526" y="98" width="92" height="114" rx="4" fill="#1E3A5F" stroke="#2DD4BF" strokeWidth="1.5" />
          <line x1="572" y1="112" x2="572" y2="196" stroke="#E0F2FE" strokeWidth="7" strokeLinecap="round" opacity="0.85" />
          <text x="572" y="234" textAnchor="middle" fontSize="9.5" fill="#5EEAD4">DR Panel (DICOM)</text>
        </g>
      );

    case 'monitor':
      return (
        <g>
          {/* Left sensor modules */}
          <rect x="44" y="68" width="160" height="54" rx="8" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="124" y="99" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeAccent}>ECG / Resp Module</text>
          <rect x="44" y="138" width="160" height="54" rx="8" fill={fillSoft} stroke={strokeBlue} strokeWidth="2" />
          <text x="124" y="169" textAnchor="middle" fontSize="11" fontWeight="600" fill={textBlue}>SpO₂ Optical Module</text>
          <rect x="44" y="208" width="160" height="54" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="124" y="239" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeMain}>NIBP Pneumatic Mod.</text>
          {/* Links */}
          <path d="M204 95 H264 M204 165 H264 M204 235 H264" stroke={strokeMain} strokeWidth="2" />
          {/* Main Display CPU */}
          <rect x="264" y="60" width="248" height="206" rx="12" fill={fillScreen} stroke={strokeMain} strokeWidth="2.5" />
          <path d="M282 108 H316 L324 88 L332 124 L340 108 H410" stroke="#2DD4BF" strokeWidth="2.4" fill="none" />
          <text x="456" y="114" textAnchor="middle" fontSize="22" fontWeight="700" fill="#2DD4BF">72</text>
          <path d="M282 162 Q296 142 310 162 T338 162 T366 162 T394 162" stroke="#38BDF8" strokeWidth="2.2" fill="none" />
          <text x="456" y="168" textAnchor="middle" fontSize="22" fontWeight="700" fill="#38BDF8">98%</text>
          <text x="342" y="224" textAnchor="middle" fontSize="18" fontWeight="700" fill="#F8FAFC">120 / 80</text>
          <text x="456" y="224" textAnchor="middle" fontSize="11" fill="#FCD34D">IEC 60601-1-8</text>
          {/* Network / Battery */}
          <path d="M512 165 H556" stroke={strokeAccent} strokeWidth="2" strokeDasharray="4 3" />
          <rect x="556" y="116" width="110" height="98" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="611" y="158" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Central HL7</text>
          <text x="611" y="178" textAnchor="middle" fontSize="9.5" fill={textBody}>Li-ion ≥ 2h</text>
        </g>
      );

    case 'defibrillator':
      return (
        <g>
          <rect x="44" y="176" width="128" height="68" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="108" y="206" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Li-ion Battery</text>
          <text x="108" y="222" textAnchor="middle" fontSize="9" fill={textBody}>Charge &lt; 5 s</text>
          <path d="M172 200 H226 V134 H240" stroke={strokeMain} strokeWidth="2.2" fill="none" />
          {/* HV Capacitor */}
          <rect x="240" y="92" width="124" height="82" rx="10" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="302" y="128" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeAccent}>HV Capacitor</text>
          <text x="302" y="148" textAnchor="middle" fontSize="9.5" fill={textTeal}>E = ½ C V²</text>
          <path d="M364 133 H396" stroke={strokeMain} strokeWidth="2.2" />
          {/* H-Bridge */}
          <rect x="396" y="92" width="114" height="82" rx="10" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <text x="453" y="124" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>H-Bridge</text>
          <path d="M416 150 H428 V138 H448 V162 H470 V150 H488" stroke={strokeBlue} strokeWidth="2" fill="none" />
          {/* Sync ECG module */}
          <rect x="240" y="198" width="124" height="58" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="1.8" />
          <text x="302" y="226" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>ECG Sync (R-wave)</text>
          <path d="M364 226 H453 V174" stroke={strokeAccent} strokeWidth="1.8" fill="none" strokeDasharray="4 3" />
          {/* Paddles */}
          <path d="M510 133 H546" stroke={strokeMain} strokeWidth="2.2" />
          <rect x="546" y="84" width="108" height="132" rx="14" fill={redFill} stroke={redStroke} strokeWidth="2" />
          <text x="600" y="138" textAnchor="middle" fontSize="11" fontWeight="600" fill={redText}>Sternum</text>
          <line x1="566" y1="150" x2="634" y2="150" stroke={redStroke} strokeWidth="1.5" strokeDasharray="4 3" />
          <text x="600" y="172" textAnchor="middle" fontSize="11" fontWeight="600" fill={redText}>Apex</text>
          <text x="600" y="198" textAnchor="middle" fontSize="9.5" fill={redSub}>50 Ω ref</text>
        </g>
      );

    case 'ventilator':
      return (
        <g>
          {/* Gas supply & Blender */}
          <rect x="44" y="82" width="132" height="72" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="110" y="114" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Air / O₂ Blender</text>
          <text x="110" y="132" textAnchor="middle" fontSize="9.5" fill={textBody}>FiO₂ 21–100%</text>
          <path d="M176 118 H222 V92 H234" stroke={strokeMain} strokeWidth="2.2" fill="none" />
          {/* Sensors */}
          <rect x="234" y="58" width="144" height="62" rx="8" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="306" y="86" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeAccent}>Flow · P · O₂ Cell</text>
          <text x="306" y="102" textAnchor="middle" fontSize="9.5" fill={textTeal}>Safety Monitoring</text>
          {/* Patient Circuit */}
          <path d="M378 88 H446 V154" stroke={strokeBlue} strokeWidth="3" fill="none" />
          <rect x="404" y="128" width="114" height="64" rx="12" fill={fillCard} stroke={strokeBlue} strokeWidth="2" />
          <text x="461" y="156" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={textBlue}>HME / HEPA</text>
          <text x="461" y="174" textAnchor="middle" fontSize="9.5" fill={textBody}>Patient Y-Piece</text>
          {/* Expiratory return & PEEP */}
          <path d="M404 166 H378 V224" stroke={strokeMain} strokeWidth="2.4" fill="none" />
          <rect x="234" y="196" width="144" height="62" rx="8" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="306" y="224" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Exp. Valve (PEEP)</text>
          <text x="306" y="240" textAnchor="middle" fontSize="9.5" fill={textBody}>Active Control</text>
          {/* Display */}
          <rect x="554" y="66" width="112" height="106" rx="10" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <path d="M568 106 L584 84 H612 L620 106 H652" stroke="#2DD4BF" strokeWidth="2.2" fill="none" />
          <path d="M568 144 Q594 118 612 144 Q626 160 652 144" stroke="#38BDF8" strokeWidth="2" fill="none" />
          <text x="610" y="164" textAnchor="middle" fontSize="8.5" fill="#CBD5E1">P · Flow · Vol</text>
        </g>
      );

    case 'infusion':
      return (
        <g>
          {/* Air-in-line detector */}
          <rect x="54" y="76" width="132" height="68" rx="10" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="120" y="106" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeAccent}>Air Detector</text>
          <text x="120" y="124" textAnchor="middle" fontSize="9" fill={textTeal}>Ultrasonic</text>
          <path d="M186 110 H244" stroke={strokeBlue} strokeWidth="4" />
          {/* Peristaltic pump */}
          <rect x="244" y="96" width="152" height="100" rx="12" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          <circle cx="290" cy="146" r="10" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <circle cx="320" cy="146" r="10" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <circle cx="350" cy="146" r="10" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <text x="320" y="182" textAnchor="middle" fontSize="10" fontWeight="600" fill={strokeMain}>Stepper Peristaltic</text>
          {/* Anti-free-flow */}
          <rect x="266" y="212" width="108" height="44" rx="8" fill={redFill} stroke={redStroke} strokeWidth="1.8" />
          <text x="320" y="238" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={redText}>Anti-Free-Flow</text>
          {/* Occlusion sensor */}
          <path d="M396 146 H430 V204 H440" stroke={strokeBlue} strokeWidth="3.5" fill="none" />
          <rect x="440" y="176" width="126" height="62" rx="10" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <text x="503" y="204" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Pressure Sensor</text>
          <text x="503" y="220" textAnchor="middle" fontSize="9" fill={textBody}>Occlusion / Anti-bolus</text>
          {/* DERS screen */}
          <rect x="530" y="64" width="128" height="86" rx="10" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <text x="594" y="102" textAnchor="middle" fontSize="17" fontWeight="700" fill="#2DD4BF">12.5 mL/h</text>
          <text x="594" y="128" textAnchor="middle" fontSize="9.5" fill="#94A3B8">DERS Safety Library</text>
        </g>
      );

    case 'nibp':
      return (
        <g>
          {/* Cuff */}
          <rect x="54" y="104" width="132" height="112" rx="18" fill={fillSoft} stroke={strokeMain} strokeWidth="2.2" />
          <text x="120" y="156" textAnchor="middle" fontSize="11.5" fontWeight="600" fill={strokeMain}>NIBP Cuff</text>
          <text x="120" y="174" textAnchor="middle" fontSize="9.5" fill={textBody}>Brachial Artery</text>
          <path d="M186 160 H238" stroke={strokeMain} strokeWidth="3" />
          <path d="M238 160 V108 H258 M238 160 V212 H258" stroke={strokeMain} strokeWidth="2" fill="none" />
          {/* Pump & Valve */}
          <rect x="258" y="76" width="116" height="62" rx="8" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="316" y="111" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeAccent}>Micro-Pump</text>
          <rect x="258" y="182" width="116" height="62" rx="8" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <text x="316" y="217" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Release Valve</text>
          {/* Pressure sensor */}
          <path d="M374 108 H408 V160 H420 M374 212 H408 V160" stroke={strokeMain} strokeWidth="2" fill="none" />
          <rect x="420" y="116" width="104" height="88" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="472" y="154" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Piezo Sensor</text>
          <text x="472" y="172" textAnchor="middle" fontSize="9.5" fill={textBody}>DC + AC Pulse</text>
          {/* Display & envelope */}
          <path d="M524 160 H548" stroke={strokeMain} strokeWidth="2" />
          <rect x="548" y="96" width="118" height="128" rx="10" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <path d="M562 150 Q607 104 652 150" stroke="#2DD4BF" strokeWidth="2" fill="none" />
          <circle cx="607" cy="127" r="4" fill="#FCD34D" />
          <text x="607" y="182" textAnchor="middle" fontSize="14" fontWeight="700" fill="#F8FAFC">120 / 80</text>
          <text x="607" y="204" textAnchor="middle" fontSize="9.5" fill="#38BDF8">MAP = 93 mmHg</text>
        </g>
      );

    case 'spo2':
      return (
        <g>
          {/* LEDs */}
          <rect x="128" y="54" width="128" height="48" rx="8" fill={redFill} stroke={redStroke} strokeWidth="2" />
          <text x="192" y="83" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={redText}>660 nm · 940 nm</text>
          {/* Optical arrows */}
          <line x1="176" y1="102" x2="176" y2="212" stroke={redStroke} strokeWidth="2" strokeDasharray="4 3" />
          <line x1="208" y1="102" x2="208" y2="212" stroke={strokeMain} strokeWidth="2" strokeDasharray="4 3" />
          {/* Tissue */}
          <rect x="116" y="132" width="152" height="54" rx="26" fill={fillSoft} stroke={strokeBlue} strokeWidth="2" />
          <text x="192" y="163" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={textBlue}>Arterial Bed (AC/DC)</text>
          {/* Photodiode */}
          <rect x="128" y="212" width="128" height="48" rx="8" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="192" y="241" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeAccent}>Photodiode</text>
          {/* Signal path */}
          <path d="M256 236 H344 V160 H364" stroke={strokeMain} strokeWidth="2.2" fill="none" />
          <rect x="364" y="114" width="132" height="92" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="430" y="150" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>AC/DC Ratio R</text>
          <text x="430" y="172" textAnchor="middle" fontSize="9.5" fill={textBody}>Beer-Lambert</text>
          <path d="M496 160 H536" stroke={strokeAccent} strokeWidth="2.2" />
          {/* Display */}
          <rect x="536" y="96" width="130" height="128" rx="10" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <text x="601" y="144" textAnchor="middle" fontSize="26" fontWeight="700" fill="#2DD4BF">98%</text>
          <path d="M550 184 Q566 158 582 184 T614 184 T646 184" stroke="#38BDF8" strokeWidth="2.2" fill="none" />
          <text x="601" y="208" textAnchor="middle" fontSize="9.5" fill="#94A3B8">Pleth Waveform</text>
        </g>
      );

    case 'hemodialysis':
      return (
        <g>
          {/* Blood pump */}
          <circle cx="128" cy="140" r="42" fill={redFill} stroke={redStroke} strokeWidth="2.2" />
          <text x="128" y="136" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={redText}>Blood</text>
          <text x="128" y="152" textAnchor="middle" fontSize="9.5" fill={redSub}>Pump</text>
          <path d="M170 140 H266" stroke={redStroke} strokeWidth="3" />
          {/* Dialyzer */}
          <rect x="266" y="66" width="166" height="96" rx="14" fill={fillCard} stroke={strokeMain} strokeWidth="2.5" />
          <line x1="286" y1="88" x2="412" y2="88" stroke={redStroke} strokeWidth="2" />
          <line x1="286" y1="114" x2="412" y2="114" stroke={strokeAccent} strokeWidth="2" strokeDasharray="5 3" />
          <line x1="286" y1="140" x2="412" y2="140" stroke={strokeBlue} strokeWidth="2" />
          <text x="349" y="106" textAnchor="middle" fontSize="9.5" fontWeight="600" fill={strokeMain}>Counter-current Dialyzer</text>
          {/* Air trap & Clamp */}
          <path d="M432 140 H494" stroke={blueLine} strokeWidth="3" />
          <rect x="494" y="96" width="132" height="88" rx="12" fill={fillSoft} stroke={blueBoxStroke} strokeWidth="2" />
          <text x="560" y="136" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={textIndigo}>Air Detector</text>
          <text x="560" y="154" textAnchor="middle" fontSize="9.5" fill={textIndigoSub}>+ Venous Clamp</text>
          {/* Dialysate prep & BLD */}
          <rect x="166" y="206" width="152" height="62" rx="10" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="242" y="234" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeAccent}>RO Water + 37 °C</text>
          <text x="242" y="250" textAnchor="middle" fontSize="9.5" fill={textTeal}>Conductivity</text>
          <rect x="378" y="206" width="152" height="62" rx="10" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <text x="454" y="234" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>BLD + UF Control</text>
          <text x="454" y="250" textAnchor="middle" fontSize="9.5" fill={textBody}>TMP Monitoring</text>
          <path d="M294 206 V162 M404 162 V206" stroke={strokeAccent} strokeWidth="2" />
        </g>
      );

    case 'laboratory':
      return (
        <g>
          {/* Centrifuge */}
          <rect x="52" y="96" width="160" height="114" rx="12" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <circle cx="132" cy="144" r="30" fill={fillCard} stroke={strokeAccent} strokeWidth="2" />
          <line x1="112" y1="144" x2="152" y2="144" stroke={strokeMain} strokeWidth="2.5" />
          <text x="132" y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={strokeMain}>Centrifuge (RCF)</text>
          {/* Spectrophotometer */}
          <rect x="266" y="48" width="166" height="94" rx="12" fill={fillTeal} stroke={strokeAccent} strokeWidth="2" />
          <text x="349" y="88" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeAccent}>Spectrophotometer</text>
          <text x="349" y="108" textAnchor="middle" fontSize="9.5" fill={textTeal}>A = ε · c · l</text>
          {/* Microscope */}
          <rect x="266" y="176" width="166" height="94" rx="12" fill={fillCard} stroke={strokeMain} strokeWidth="2" />
          <text x="349" y="218" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeMain}>Optical Microscope</text>
          <text x="349" y="238" textAnchor="middle" fontSize="9.5" fill={textBody}>Objectives &amp; Condenser</text>
          {/* Hematology Coulter */}
          <rect x="488" y="96" width="160" height="114" rx="12" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <text x="568" y="142" textAnchor="middle" fontSize="11" fontWeight="600" fill="#2DD4BF">Hematology</text>
          <text x="568" y="162" textAnchor="middle" fontSize="9.5" fill="#CBD5E1">Coulter Impedance</text>
          <text x="568" y="182" textAnchor="middle" fontSize="9" fill="#38BDF8">ISO 15189 · CQI</text>
          <path d="M212 152 H266 M432 95 H488 M432 222 H488" stroke={strokeMain} strokeWidth="1.8" strokeDasharray="4 3" />
        </g>
      );

    case 'surgical':
      return (
        <g>
          {/* Manual instruments */}
          <rect x="46" y="64" width="150" height="106" rx="12" fill={fillSoft} stroke={strokeMain} strokeWidth="2" />
          <line x1="80" y1="100" x2="162" y2="128" stroke={toolStroke} strokeWidth="4" strokeLinecap="round" />
          <line x1="80" y1="128" x2="162" y2="100" stroke={toolStroke} strokeWidth="2.5" strokeLinecap="round" />
          <text x="121" y="154" textAnchor="middle" fontSize="10" fontWeight="600" fill={strokeMain}>316L / Titanium</text>
          {/* ESU Generator */}
          <rect x="256" y="68" width="184" height="102" rx="12" fill={fillTeal} stroke={strokeAccent} strokeWidth="2.2" />
          <text x="348" y="106" textAnchor="middle" fontSize="11" fontWeight="600" fill={strokeAccent}>HF ESU (&gt; 300 kHz)</text>
          <path d="M292 138 Q304 120 316 138 T340 138 T364 138 T388 138" stroke={textTeal} strokeWidth="2" fill="none" />
          <text x="348" y="158" textAnchor="middle" fontSize="9.5" fill={textTeal}>Cut / Coag / Bipolar</text>
          {/* Return Pad */}
          <rect x="270" y="200" width="156" height="62" rx="10" fill={redFill} stroke={redStroke} strokeWidth="2" />
          <text x="348" y="228" textAnchor="middle" fontSize="10.5" fontWeight="600" fill={redText}>Return Pad (REM)</text>
          <text x="348" y="246" textAnchor="middle" fontSize="9.5" fill={redSub}>Contact Monitoring</text>
          <path d="M348 170 V200" stroke={redStroke} strokeWidth="2" strokeDasharray="4 3" />
          {/* Autoclave */}
          <rect x="498" y="76" width="152" height="156" rx="12" fill={fillScreen} stroke={strokeMain} strokeWidth="2" />
          <text x="574" y="138" textAnchor="middle" fontSize="12" fontWeight="600" fill="#2DD4BF">Autoclave</text>
          <text x="574" y="160" textAnchor="middle" fontSize="10.5" fill="#F8FAFC">134 °C · 18 min</text>
          <text x="574" y="182" textAnchor="middle" fontSize="9" fill="#94A3B8">Bowie-Dick Daily</text>
          <path d="M196 116 H256 M440 116 H498" stroke={strokeMain} strokeWidth="1.8" strokeDasharray="4 3" />
        </g>
      );
  }
}

export function DeviceDiagram({
  device,
  lang,
  interactive = false,
  selectedComponentId = null,
  onSelectComponent,
  compact = false,
}: DeviceDiagramProps) {
  const { resolvedTheme } = useTheme();
  const isDark = resolvedTheme === 'dark';

  return (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#DDE7F0] dark:border-[#1E334D] bg-white dark:bg-[#0B1728] transition-colors ${
        compact ? 'aspect-[4/3]' : 'aspect-[16/9] min-h-[260px]'
      }`}
    >
      <svg
        viewBox="0 0 700 320"
        className="h-full w-full"
        role="img"
        aria-label={pickText(device.title, lang)}
      >
        <defs>
          <pattern id="medgrid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke={isDark ? '#162942' : '#EBF2F8'}
              strokeWidth="0.9"
            />
          </pattern>
          <marker
            id="arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill={isDark ? '#38BDF8' : '#0A5C8A'} />
          </marker>
        </defs>
        <rect width="700" height="320" fill={isDark ? '#0B1728' : '#FBFDFF'} />
        <rect width="700" height="320" fill="url(#medgrid)" />
        {renderSchematic(device.diagramKind, isDark)}
      </svg>

      {interactive &&
        device.components.map((comp, idx) => {
          const isSelected = selectedComponentId === comp.id;
          return (
            <button
              key={comp.id}
              type="button"
              onClick={() => onSelectComponent?.(comp.id)}
              style={{ left: `${comp.hotspotX}%`, top: `${comp.hotspotY}%` }}
              aria-label={`${idx + 1}. ${pickText(comp.name, lang)}`}
              className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold tabular-nums transition-transform cursor-pointer ${
                isSelected
                  ? 'bg-[#0D9488] dark:bg-[#14B8A6] text-white scale-115 ring-4 ring-[#0D9488]/25 dark:ring-[#2DD4BF]/30'
                  : 'bg-[#0A5C8A] dark:bg-[#0C72A8] text-white hover:scale-110 ring-2 ring-white dark:ring-[#0F1E31] shadow-sm'
              }`}
            >
              {idx + 1}
            </button>
          );
        })}
    </div>
  );
}
