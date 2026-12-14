export function TopographicalBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft radial botanical glows */}
      <div className="absolute -top-40 left-1/4 h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[#165C38]/30 blur-[130px]" />
      <div className="absolute top-20 right-1/6 h-[380px] w-[380px] rounded-full bg-[#C5E84A]/10 blur-[120px]" />

      {/* Subtle topographical contour lines */}
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.14]"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#165C38" strokeWidth="1.2">
          <path d="M-120 180C120 120 340 260 580 190C820 120 1020 30 1260 110C1420 160 1520 140 1600 100" />
          <path d="M-140 260C100 190 360 330 610 250C860 170 1060 90 1310 175C1460 225 1540 210 1620 170" />
          <path d="M-100 350C140 280 390 400 650 320C910 240 1110 165 1350 250C1490 300 1560 290 1620 260" />
          <path d="M-80 440C170 375 420 480 680 400C940 320 1140 255 1380 340C1510 385 1580 380 1640 355" />
          <path d="M-120 540C150 470 430 570 710 490C990 410 1190 350 1430 435C1540 475 1600 475 1660 450" />
          <path d="M-100 640C190 575 460 665 740 590C1020 515 1230 455 1470 535C1570 570 1630 570 1680 545" />
          <ellipse cx="1090" cy="240" rx="210" ry="110" strokeOpacity="0.6" />
          <ellipse cx="1090" cy="240" rx="140" ry="70" stroke="#C5E84A" strokeOpacity="0.35" />
          <ellipse cx="280" cy="520" rx="230" ry="115" strokeOpacity="0.5" />
        </g>
      </svg>

      {/* Bottom fade into primary canvas */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0C1710] to-transparent" />
    </div>
  );
}
