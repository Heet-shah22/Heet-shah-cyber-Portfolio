/* ==========================================================================
   HEET SHAH — ORIGINAL NEUTRAL SVG WORK VISUALS & PORTRAIT FALLBACK
   ==========================================================================
   Used for project tiles (with animated CSS sheen/motion) and fallback when
   heet-portrait.png is absent. Does NOT touch local image assets.
   ========================================================================== */

window.PORTFOLIO_ART = {
  projSpend: () => `<span class="proj-logo-frame" style="background:#03081b"><img class="proj-logo-img" src="spendwise-logo.jpg" alt="SpendWise — Smart Finance logo" width="1536" height="1024" decoding="async" /></span>`,
  projPassword: () => `<span class="proj-logo-frame" style="background:#050819"><img class="proj-logo-img" src="password-strength-logo.jpg" alt="Password Strength Checker logo" width="1536" height="1024" decoding="async" /></span>`,
  projTask: () => `<span class="proj-logo-frame" style="background:#f8f9f4"><img class="proj-logo-img" src="task-flow-studio-logo.jpg" alt="Task Flow Studio logo" width="1536" height="1024" decoding="async" /></span>`,

  portraitPlaceholder: (uid = "fb") => `
    <svg viewBox="0 0 420 560" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Portrait placeholder HS for Heet Shah">
      <defs>
        <linearGradient id="portGrad-${uid}" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#E8E8E6"/>
          <stop offset="100%" stop-color="#D4D4D0"/>
        </linearGradient>
      </defs>
      <rect width="420" height="560" fill="url(#portGrad-${uid})"/>
      <rect x="26" y="26" width="368" height="508" rx="22" fill="none" stroke="rgba(20,20,20,0.12)" stroke-width="1.2"/>
      <circle cx="210" cy="250" r="96" fill="#FFFFFF" fill-opacity="0.78" stroke="rgba(20,20,20,0.08)" stroke-width="1.5"/>
      <text x="210" y="274" text-anchor="middle" font-family="'Segoe UI Variable Display','Helvetica Neue',Arial,sans-serif" font-size="72" font-weight="700" letter-spacing="-3" fill="#141414">HS</text>
      <circle cx="336" cy="86" r="8" fill="#F25C19" class="art-pulse"/>
    </svg>`,

  projVehicle: () => `<span class="proj-logo-frame" style="background:#fef7ed"><img class="proj-logo-img" src="vehicle-management-logo.jpg" alt="Vehicle Management System logo" width="1536" height="1024" decoding="async" /></span>`,

  projTree: () => `<span class="proj-logo-frame" style="background:#fff8ee"><img class="proj-logo-img" src="threaded-binary-tree-logo.jpg" alt="Threaded Binary Tree logo" width="1536" height="1024" decoding="async" /></span>`,

  projLinkedList: () => `<span class="proj-logo-frame" style="background:#fcf8ef"><img class="proj-logo-img" src="linked-list-logo.jpg" alt="Linked List Implementation logo" width="1536" height="1024" decoding="async" /></span>`,

  projNetwork: () => `
    <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="420" fill="#E8E8E5"/>
      <g stroke="#141414" stroke-opacity="0.3" stroke-width="3" stroke-dasharray="8 8" class="art-dash">
        <line x1="320" y1="112" x2="178" y2="226"/><line x1="320" y1="112" x2="462" y2="226"/>
        <line x1="178" y1="226" x2="98" y2="334"/><line x1="178" y1="226" x2="258" y2="334"/>
        <line x1="462" y1="226" x2="382" y2="334"/><line x1="462" y1="226" x2="542" y2="334"/>
      </g>
      <circle cx="320" cy="112" r="40" fill="#141414"/>
      <text x="320" y="119" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="16" font-weight="700" fill="#FFFFFF">R1</text>
      <rect x="130" y="200" width="96" height="52" rx="14" fill="#F25C19"/>
      <text x="178" y="232" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="15" font-weight="700" fill="#FFFFFF">SW-A</text>
      <rect x="414" y="200" width="96" height="52" rx="14" fill="#F25C19"/>
      <text x="462" y="232" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="15" font-weight="700" fill="#FFFFFF">SW-B</text>
      <g fill="#FFFFFF" stroke="#141414" stroke-width="2.5">
        <rect x="66" y="310" width="64" height="46" rx="10"/><rect x="226" y="310" width="64" height="46" rx="10"/>
        <rect x="350" y="310" width="64" height="46" rx="10"/><rect x="510" y="310" width="64" height="46" rx="10"/>
      </g>
      <g font-family="ui-monospace,Consolas,monospace" font-size="12" font-weight="700" text-anchor="middle" fill="#141414">
        <text x="98" y="338">PC1</text><text x="258" y="338">PC2</text><text x="382" y="338">PC3</text><text x="542" y="338">PC4</text>
      </g>
      <circle class="art-pulse" cx="320" cy="60" r="8" fill="#F25C19"/>
    </svg>`,

  projSecurity: () => `
    <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="420" fill="#ECECE9"/>
      <g class="art-spin-slow" transform="translate(320 202)">
        <circle r="136" fill="none" stroke="#141414" stroke-opacity="0.14" stroke-width="1.5" stroke-dasharray="10 10"/>
        <circle r="102" fill="none" stroke="#F25C19" stroke-opacity="0.45" stroke-width="2" stroke-dasharray="8 8"/>
      </g>
      <rect x="196" y="114" width="248" height="176" rx="28" fill="#FFFFFF" stroke="#141414" stroke-width="2"/>
      <path d="M320 144 L364 162 V202 C364 232 346 250 320 264 C294 250 276 232 276 202 V162 Z" fill="#141414"/>
      <circle class="art-pulse" cx="320" cy="204" r="14" fill="#F25C19"/>
      <text x="320" y="362" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="13" font-weight="700" fill="#5A5A58" letter-spacing="2">EDITABLE LAB SLOT · 05</text>
    </svg>`
};
