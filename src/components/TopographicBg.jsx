export default function TopographicBg() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Subtle coordinate grid */}
      <div className="absolute inset-0 carto-grid opacity-70" />

      {/* Atmospheric teal & gold glows inspired by the covers */}
      <div
        className="absolute -top-32 left-1/2 h-[540px] w-[960px] -translate-x-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(21,63,60,0.9) 0%, rgba(118,187,162,0.12) 45%, transparent 75%)',
        }}
      />
      <div
        className="absolute top-[38%] -right-40 h-[500px] w-[500px] rounded-full opacity-20 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(233,186,104,0.4) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute top-[68%] -left-32 h-[520px] w-[520px] rounded-full opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(21,63,60,0.95) 0%, transparent 70%)',
        }}
      />

      {/* Topographic contour lines (top right) */}
      <svg
        className="absolute -top-10 -right-24 w-[420px] h-[420px] sm:w-[580px] sm:h-[580px] text-[#76BBA2] opacity-[0.08]"
        viewBox="0 0 500 500"
        fill="none"
      >
        <path
          d="M90 10C120 90 210 110 260 170C310 230 290 310 380 350C430 372 470 400 500 440"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M140 0C165 75 245 95 290 150C335 205 320 280 405 315C445 332 480 355 505 385"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M195 0C215 62 280 80 320 130C360 180 350 245 430 278C460 290 485 305 510 325"
          stroke="currentColor"
          strokeWidth="1"
          strokeDasharray="4 5"
        />
        <path
          d="M255 0C270 48 320 65 352 108C384 151 380 205 450 235"
          stroke="#E9BA68"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <circle cx="430" cy="110" r="18" stroke="currentColor" strokeWidth="1" />
        <circle cx="430" cy="110" r="38" stroke="currentColor" strokeWidth="0.9" />
        <circle cx="430" cy="110" r="64" stroke="currentColor" strokeWidth="0.8" />
        <circle cx="430" cy="110" r="96" stroke="currentColor" strokeWidth="0.7" />
      </svg>

      {/* Topographic contour lines (bottom left) */}
      <svg
        className="absolute -bottom-16 -left-24 w-[420px] h-[420px] sm:w-[560px] sm:h-[560px] text-[#76BBA2] opacity-[0.07]"
        viewBox="0 0 500 500"
        fill="none"
      >
        <path
          d="M-10 120C80 140 130 205 180 265C230 325 320 340 390 420C425 460 445 485 465 510"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path
          d="M-10 185C65 200 108 255 150 308C192 361 275 375 335 445C360 475 375 495 390 515"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M-10 250C48 262 82 308 118 352C154 396 225 408 278 468"
          stroke="#E9BA68"
          strokeOpacity="0.6"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <circle cx="70" cy="410" r="24" stroke="currentColor" strokeWidth="1" />
        <circle cx="70" cy="410" r="52" stroke="currentColor" strokeWidth="0.85" />
        <circle cx="70" cy="410" r="88" stroke="currentColor" strokeWidth="0.7" />
      </svg>
    </div>
  );
}
