/* ==========================================================================
   HEET SHAH — ORIGINAL NEUTRAL SVG WORK VISUALS & PORTRAIT FALLBACK
   ==========================================================================
   Used for project tiles (with animated CSS sheen/motion) and fallback when
   heet-portrait.jpeg is absent. Does NOT touch local image assets.
   ========================================================================== */

window.PORTFOLIO_ART = {
  projSpend: () => `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="420" rx="20" fill="#dedfdb"/><rect x="70" y="58" width="500" height="304" rx="22" fill="#202122"/><text x="100" y="102" fill="#f1f1ed" font-family="sans-serif" font-size="15" letter-spacing="3">SPENDWISE</text><circle cx="445" cy="180" r="70" fill="none" stroke="#e95e20" stroke-width="18"/><path d="M102 278h45v-62h-45zm64 0h45V178h-45zm64 0h45v-86h-45zm64 0h45V143h-45z" fill="#e95e20"/><text x="100" y="327" fill="#bcbdb8" font-family="sans-serif" font-size="12" letter-spacing="2">ILLUSTRATIVE PROJECT ART</text></svg>`,
  projPassword: () => `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="420" fill="#dedfdb"/><path d="M320 70l115 45v90c0 73-45 121-115 152-70-31-115-79-115-152v-90z" fill="#202122"/><path d="M270 202l35 35 68-77" fill="none" stroke="#e95e20" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/><text x="320" y="395" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#202122" letter-spacing="3">PASSWORD STRENGTH</text></svg>`,
  projTask: () => `<svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg"><rect width="640" height="420" fill="#dedfdb"/><rect x="65" y="60" width="510" height="300" rx="24" fill="#202122"/><text x="95" y="105" fill="#f3f3ef" font-family="sans-serif" font-size="16" letter-spacing="3">TASK FLOW STUDIO</text><rect x="95" y="140" width="125" height="160" rx="12" fill="#f0f0eb"/><rect x="257" y="140" width="125" height="110" rx="12" fill="#e95e20"/><rect x="420" y="140" width="125" height="135" rx="12" fill="#f0f0eb"/><text x="95" y="337" fill="#bcbdb8" font-family="sans-serif" font-size="12">ILLUSTRATIVE PROJECT ART</text></svg>`,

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

  projVehicle: () => `
    <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="420" fill="#E9E9E6"/>
      <g stroke="rgba(20,20,20,0.06)" stroke-width="1">
        <path d="M0 70h640M0 140h640M0 210h640M0 280h640M0 350h640"/>
        <path d="M80 0v420M160 0v420M240 0v420M320 0v420M400 0v420M480 0v420M560 0v420"/>
      </g>
      <rect x="58" y="48" width="268" height="128" rx="18" fill="#141414"/>
      <text x="84" y="92" font-family="ui-monospace,Consolas,monospace" font-size="15" fill="#F25C19">class Vehicle {</text>
      <text x="102" y="122" font-family="ui-monospace,Consolas,monospace" font-size="14" fill="#FFFFFF">id, model, status;</text>
      <text x="84" y="152" font-family="ui-monospace,Consolas,monospace" font-size="15" fill="#F25C19">};</text>
      <g class="art-float" transform="translate(148 206)">
        <path d="M36 74 L74 26 H254 L302 74 H356 V112 H18 V74 Z" fill="#FFFFFF" stroke="#141414" stroke-width="4"/>
        <path d="M88 36 H244 L276 70 H62 Z" fill="#E6E6E2"/>
        <circle cx="94" cy="112" r="28" fill="#141414"/><circle cx="94" cy="112" r="10" fill="#F25C19"/>
        <circle cx="274" cy="112" r="28" fill="#141414"/><circle cx="274" cy="112" r="10" fill="#F25C19"/>
      </g>
      <rect x="374" y="64" width="204" height="44" rx="22" fill="#FFFFFF" stroke="#DCDCD8"/>
      <text x="476" y="91" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="13" font-weight="700" fill="#141414">C++ · OOP · DRAFT</text>
    </svg>`,

  projTree: () => `
    <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="420" fill="#EBEBE8"/>
      <g stroke="#141414" stroke-opacity="0.24" stroke-width="3">
        <line x1="320" y1="92" x2="188" y2="206"/><line x1="320" y1="92" x2="452" y2="206"/>
        <line x1="188" y1="206" x2="112" y2="322"/><line x1="188" y1="206" x2="264" y2="322"/>
        <line x1="452" y1="206" x2="376" y2="322"/><line x1="452" y1="206" x2="528" y2="322"/>
      </g>
      <g fill="none" stroke="#F25C19" stroke-width="3" stroke-dasharray="8 8" class="art-dash">
        <path d="M264 322 C308 260, 308 164, 320 128"/>
        <path d="M376 322 C332 260, 332 164, 322 128"/>
        <path d="M112 322 C110 264, 146 238, 166 224"/>
      </g>
      <g font-family="ui-monospace,Consolas,monospace" font-size="20" font-weight="700" text-anchor="middle">
        <circle cx="320" cy="92" r="34" fill="#141414" class="art-pulse"/><text x="320" y="99" fill="#FFFFFF">40</text>
        <circle cx="188" cy="206" r="29" fill="#F25C19"/><text x="188" y="213" fill="#FFFFFF">20</text>
        <circle cx="452" cy="206" r="29" fill="#F25C19"/><text x="452" y="213" fill="#FFFFFF">60</text>
        <circle cx="112" cy="322" r="25" fill="#FFFFFF" stroke="#141414" stroke-width="2.5"/><text x="112" y="329" fill="#141414">10</text>
        <circle cx="264" cy="322" r="25" fill="#FFFFFF" stroke="#141414" stroke-width="2.5"/><text x="264" y="329" fill="#141414">30</text>
        <circle cx="376" cy="322" r="25" fill="#FFFFFF" stroke="#141414" stroke-width="2.5"/><text x="376" y="329" fill="#141414">50</text>
        <circle cx="528" cy="322" r="25" fill="#FFFFFF" stroke="#141414" stroke-width="2.5"/><text x="528" y="329" fill="#141414">70</text>
      </g>
    </svg>`,

  projLinkedList: () => `
    <svg viewBox="0 0 640 420" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="420" fill="#EAEAE7"/>
      <text x="54" y="92" font-family="ui-monospace,Consolas,monospace" font-size="14" font-weight="700" fill="#5A5A58" letter-spacing="2">HEAD → DATA | NEXT → NULL</text>
      <rect x="44" y="182" width="84" height="56" rx="28" fill="#141414"/>
      <text x="86" y="216" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="15" font-weight="700" fill="#FFFFFF">HEAD</text>
      <path class="art-dash" d="M128 210 H164 M284 210 H320 M440 210 H476" stroke="#F25C19" stroke-width="4" stroke-dasharray="6 6"/>
      <g class="art-float" transform="translate(164 156)">
        <rect width="120" height="108" rx="18" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <line x1="74" y1="0" x2="74" y2="108" stroke="#141414" stroke-opacity="0.22" stroke-width="2"/>
        <text x="37" y="64" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="28" font-weight="700" fill="#141414">12</text>
        <circle cx="97" cy="54" r="8" fill="#F25C19"/>
      </g>
      <g class="art-float-alt" transform="translate(320 156)">
        <rect width="120" height="108" rx="18" fill="#FFFFFF" stroke="#141414" stroke-width="3"/>
        <line x1="74" y1="0" x2="74" y2="108" stroke="#141414" stroke-opacity="0.22" stroke-width="2"/>
        <text x="37" y="64" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="28" font-weight="700" fill="#141414">24</text>
        <circle cx="97" cy="54" r="8" fill="#F25C19"/>
      </g>
      <rect x="476" y="172" width="118" height="76" rx="18" fill="#F25C19"/>
      <text x="535" y="217" text-anchor="middle" font-family="ui-monospace,Consolas,monospace" font-size="20" font-weight="700" fill="#FFFFFF">NULL</text>
    </svg>`,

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
