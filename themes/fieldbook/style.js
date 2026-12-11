/* eslint-disable react/no-unknown-property */
export function Style() {
  return (
    <style jsx global>{`
    @font-face {
      font-family: Archivo; font-style: normal; font-weight: 100 900; font-display: swap;
      src: url('/fonts/fieldbook/archivo-latin-ext.woff2') format('woff2');
      unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
    }
    @font-face {
      font-family: Archivo; font-style: normal; font-weight: 100 900; font-display: swap;
      src: url('/fonts/fieldbook/archivo-latin.woff2') format('woff2');
      unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
    }
    @font-face {
      font-family: 'Source Serif 4'; font-style: normal; font-weight: 200 900; font-display: swap;
      src: url('/fonts/fieldbook/source-serif-4-latin-ext.woff2') format('woff2');
      unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
    }
    @font-face {
      font-family: 'Source Serif 4'; font-style: normal; font-weight: 200 900; font-display: swap;
      src: url('/fonts/fieldbook/source-serif-4-latin.woff2') format('woff2');
      unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
    }
    @font-face {
      font-family: 'Source Serif 4'; font-style: italic; font-weight: 200 900; font-display: swap;
      src: url('/fonts/fieldbook/source-serif-4-italic-latin-ext.woff2') format('woff2');
      unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
    }
    @font-face {
      font-family: 'Source Serif 4'; font-style: italic; font-weight: 200 900; font-display: swap;
      src: url('/fonts/fieldbook/source-serif-4-italic-latin.woff2') format('woff2');
      unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
    }
    @font-face {
      font-family: 'JetBrains Mono'; font-style: normal; font-weight: 100 800; font-display: swap;
      src: url('/fonts/fieldbook/jetbrains-mono-latin-ext.woff2') format('woff2');
      unicode-range: U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF;
    }
    @font-face {
      font-family: 'JetBrains Mono'; font-style: normal; font-weight: 100 800; font-display: swap;
      src: url('/fonts/fieldbook/jetbrains-mono-latin.woff2') format('woff2');
      unicode-range: U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD;
    }

    #theme-fieldbook {
      --fb-rim: #e7e9e4; --fb-rim-seam: #d5d9d1;
      --fb-paper: #faf8f3; --fb-paper-soft: #f4f1e8; --fb-blueprint-bg: #f3f7fc;
      --fb-ink: #1e2421; --fb-muted: #55605b; --fb-subtle: #78837e;
      --fb-cobalt: #2b5c9e; --fb-cobalt-hover: #1f467c; --fb-terracotta: #c96442;
      --fb-seal-ink: #944125; --fb-line: rgba(30,36,33,.10);
      --fb-blue-line: rgba(43,92,158,.22); --fb-grid: rgba(43,92,158,.045);
      --fb-display: 'Archivo', 'PingFang SC', 'Hiragino Sans GB', 'Noto Sans SC', sans-serif;
      --fb-serif: 'Source Serif 4', 'Noto Serif SC', 'Songti SC', Georgia, serif;
      --fb-body: var(--fb-serif); --fb-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, monospace;
      --fb-gutter: clamp(52px,5.6vw,88px); --fb-margin: clamp(22px,3.5vw,56px);
      --fb-shadow: 0 6px 20px -8px rgba(30,36,33,.08);
      --fb-loupe-rim: rgba(255,255,255,.8); --fb-loupe-contact: rgba(24,31,27,.36);
      --fb-loupe-nickel: #d6dad4;
      --fb-ease: cubic-bezier(.22,1,.36,1);
      min-height: 100vh; background: var(--fb-rim); color: var(--fb-ink); color-scheme: light;
      padding: clamp(8px,1vw,14px) clamp(12px,1.3vw,20px); font-family: var(--fb-display);
      font-variant-numeric: tabular-nums; overflow-wrap: anywhere; caret-color: var(--fb-cobalt);
    }
    .dark #theme-fieldbook {
      --fb-rim: #121513; --fb-rim-seam: #232925; --fb-paper: #1b1f1c;
      --fb-paper-soft: #222723; --fb-blueprint-bg: #182230; --fb-ink: #edf0ec;
      --fb-muted: #a4afa9; --fb-subtle: #7c8781; --fb-cobalt: #78a9ff;
      --fb-cobalt-hover: #a0c4ff; --fb-terracotta: #e07b58; --fb-seal-ink: #f29673;
      --fb-line: rgba(237,240,236,.15); --fb-blue-line: rgba(120,169,255,.28);
      --fb-loupe-rim: rgba(234,246,242,.88); --fb-loupe-contact: rgba(8,12,10,.56);
      --fb-loupe-nickel: #bbc4bc;
      --fb-grid: rgba(120,169,255,.05); color-scheme: dark;
    }
    #theme-fieldbook ::selection { color: var(--fb-paper); background: var(--fb-cobalt); }
    #theme-fieldbook :focus-visible { outline: 2px solid var(--fb-cobalt); outline-offset: 3px; }
    #theme-fieldbook :where(button, summary, select) { cursor: pointer; }
    #theme-fieldbook button:disabled { opacity: .65; cursor: default; }
    :where(#theme-fieldbook) :is(input, select, button) { font: inherit; }
    #theme-fieldbook a { text-underline-offset: .2em; }
    #theme-fieldbook :where(a:hover, button:hover) { color: var(--fb-cobalt-hover); }
    #theme-fieldbook :where(time, .fb-code, code, pre) { font-family: var(--fb-mono); font-variant-numeric: tabular-nums; }
    :where(#theme-fieldbook) :is(h1,h2,h3) { font-family: var(--fb-display); font-weight: 600; letter-spacing: -.02em; line-height: 1.19; text-wrap: balance; }
    :where(#theme-fieldbook) :is(h1) { font-size: clamp(2rem,4vw,3.3rem); }
    :where(#theme-fieldbook) :is(h2) { font-size: clamp(1.45rem,2.3vw,2.15rem); }
    :where(#theme-fieldbook) :is(h3) { font-size: 1.13rem; }
    :where(#theme-fieldbook) p { font-family: var(--fb-body); line-height: 1.75; }
    #theme-fieldbook, #theme-fieldbook *, html:has(#theme-fieldbook) { scrollbar-width: thin; scrollbar-color: #89938b transparent; }
    html.dark:has(#theme-fieldbook) { scrollbar-color: #657169 #121513; }
    .fb-binding { position: relative; isolation: isolate; max-width: 1660px; margin: auto; }
    .fb-skip { position: fixed; top: -8em; left: 22px; z-index: 20; padding: 10px 15px; background: var(--fb-paper); }
    .fb-skip:focus { top: 10px; }
    .fb-tabs { display: flex; align-items: end; gap: 3px; padding-inline: var(--fb-gutter) var(--fb-margin); }
    .fb-tabs a { position: relative; padding: 7px clamp(14px,2vw,30px) 6px; margin-bottom: -1px;
      border: 1px solid var(--fb-rim-seam); border-radius: 7px 9px 0 0;
      color: var(--fb-muted); background: var(--fb-paper-soft); font-size: .88rem; font-weight: 500; white-space: nowrap;
      transition: transform .18s var(--fb-ease), background-color .18s var(--fb-ease), border-color .18s var(--fb-ease), color .18s var(--fb-ease); }
    @media (hover: hover) { .fb-tabs a:not([aria-current]):hover { transform: translateY(-2px); color: var(--fb-ink); } }
    .fb-tabs a[aria-current] { z-index: 1; color: var(--fb-ink); border-top: 2px solid var(--fb-terracotta);
      border-bottom: none; padding-top: 8px; padding-bottom: 8px; background: var(--fb-paper); }
    .fb-sheet { position: relative; border: 1px solid var(--fb-rim-seam); border-radius: 5px;
      background-color: var(--fb-paper); background-size: 24px 24px;
      background-image: linear-gradient(var(--fb-grid) 1px,transparent 1px), linear-gradient(90deg,var(--fb-grid) 1px,transparent 1px);
      box-shadow: var(--fb-shadow); min-height: calc(100vh - 58px); }
    .fb-inner { padding: 0 var(--fb-margin) 0 var(--fb-gutter); min-height: inherit; display: flex; flex-direction: column; }
    .fb-inner > main { flex: 1; min-width: 0; padding-block: clamp(14px,1.6vw,22px) 3.5rem; }
    .fb-page-enter { animation: fb-sheet-in 160ms var(--fb-ease); }
    @keyframes fb-sheet-in {
      from { opacity: .72; transform: translateY(4px); }
      to { opacity: 1; transform: none; }
    }
    ::view-transition-group(root),
    ::view-transition-old(root), ::view-transition-new(root) { animation: none; mix-blend-mode: normal; }
    ::view-transition-old(root) { z-index: 1; }
    ::view-transition-new(root) { z-index: 9999; }
    .fb-spine { position: absolute; inset: 38px auto 38px 0; width: calc(var(--fb-gutter) * .57);
      border-right: 1px solid var(--fb-line); box-shadow: 1px 0 0 var(--fb-paper), 2px 0 0 var(--fb-line); pointer-events: none;
      display: flex; flex-direction: column; justify-content: space-between; align-items: flex-end; }
    .fb-ring-svg { width: calc(var(--fb-gutter) * .62); height: 22px; margin-right: -6px; overflow: visible; }
    .fb-ring-hole { fill: var(--fb-rim); stroke: var(--fb-rim-seam); stroke-width: 1.2; }
    .fb-ring-metal { fill: #d6dad4; stroke: #838b82; stroke-width: 1.25; }
    .fb-ring-glint { stroke: #f7f8f5; stroke-width: 1.3; stroke-linecap: round; }
    .dark .fb-ring-metal { fill: #5e6660; stroke: #8e968f; }
    .dark .fb-ring-glint { stroke: #9da69f; }
    .fb-masthead { padding-block: clamp(12px,1.5vw,20px) clamp(12px,1.4vw,18px); border-bottom: 1px solid var(--fb-line); }
    .fb-head-row,.fb-brand,.fb-tools,.fb-heading,.fb-card-title,.fb-footer { display: flex; align-items: center; justify-content: space-between; gap: 12px; }
    .fb-brand { min-width: 0; justify-content: flex-start; gap: clamp(8px,1.5vw,24px); }
    .fb-mark { display: inline-block; flex-shrink: 0; font-weight: 700; font-size: clamp(2.15rem,3.8vw,3.4rem); line-height: .88; letter-spacing: -.04em; }
    #theme-fieldbook .fb-tagline { margin: 0; border-inline-start: 1px solid var(--fb-line); padding-inline-start: clamp(12px,1.5vw,24px);
      font: 500 clamp(.95rem,1.45vw,1.25rem)/1.3 var(--fb-display); letter-spacing: -.015em; color: var(--fb-muted); }
    .fb-colophon-wrap { position: relative; }
    .fb-colophon { font-family: var(--fb-mono); font-size: .72rem; letter-spacing: .04em; color: var(--fb-cobalt); padding: 4px 8px; border: 1px solid var(--fb-blue-line); border-radius: 2px; background: var(--fb-blueprint-bg); }
    .fb-colophon:is(:hover,[aria-expanded='true']) { border-color: var(--fb-cobalt); }
    .fb-colophon-card { position: absolute; z-index: 5; inset-block-start: calc(100% + 8px); inset-inline-end: 0;
      width: 17rem; padding: 10px 12px 8px; background: var(--fb-paper); border: 1px solid var(--fb-blue-line);
      border-radius: 4px; box-shadow: var(--fb-shadow); font-size: .88rem; }
    .fb-colophon-card > * { display: flex; align-items: center; justify-content: space-between; gap: 10px; padding: 6px 4px; }
    .fb-colophon-heading { color: var(--fb-cobalt); font-family: var(--fb-mono); font-size: .73rem; letter-spacing: .025em; }
    .fb-colophon-heading span,.fb-colophon-date { color: var(--fb-muted); }
    .fb-colophon-card > :not(:first-child) { border-top: 1px solid var(--fb-line); }
    .fb-colophon-card a.fb-colophon-row:is(:hover,:focus-visible) { background: var(--fb-blueprint-bg); color: var(--fb-cobalt); }
    .fb-colophon-footer { color: var(--fb-cobalt); font-size: .78rem; }
    .fb-colophon-footer :is(a,button) { padding-block: 3px; }
    .fb-tools { gap: 5px; flex-shrink: 0; }
    .fb-icon-button,.fb-search-trigger,.fb-button,.fb-action,.fb-shortcuts a,.fb-project-links a,.fb-pagination a { display: inline-flex; align-items: center; justify-content: center; gap: 7px; }
    .fb-icon-button { width: 36px; height: 36px; border: 1px solid transparent; border-radius: 3px; }
    .fb-icon-button:hover { background: var(--fb-paper-soft); border-color: var(--fb-line); }
    .fb-search-trigger,.fb-button { padding: 6px 11px; min-height: 36px; border: 1px solid var(--fb-blue-line);
      background: var(--fb-paper); border-radius: 3px; font-size: .86rem; color: var(--fb-cobalt); }
    .fb-search-trigger kbd,.fb-button kbd,.fb-colophon-footer kbd,.fb-search-keys kbd { font: inherit; font-size: .72rem; color: var(--fb-muted); border: 1px solid var(--fb-line); border-radius: 2px; padding: 0 4px; }
    .fb-search-trigger kbd { margin-left: 13px; }
    .fb-menu { position: relative; }
    .fb-menu summary,.fb-year summary { list-style: none; }
    .fb-menu summary::-webkit-details-marker,.fb-year summary::-webkit-details-marker { display: none; }
    .fb-menu nav { position: absolute; right: 0; top: 110%; z-index: 3; min-width: 10rem; max-width: 85vw; max-height: 60vh; overflow: auto; padding: 12px 16px;
      border: 1px solid var(--fb-line); background: var(--fb-paper); box-shadow: var(--fb-shadow); }
    .fb-menu nav :is(a,strong) { display: block; padding: 5px 0; }
    .fb-menu nav div + div { border-top: 1px solid var(--fb-line); }
    .fb-menu nav a ~ a,.fb-menu nav strong ~ a { padding-left: .8rem; }
    .fb-footer { justify-content: flex-start; flex-wrap: wrap; padding: 17px 0; font-size: .78rem; color: var(--fb-muted); border-top: 1px solid var(--fb-line); }
    .fb-footer div { display: flex; gap: 14px; margin-left: auto; }
    .fb-footer a:hover,.fb-action:hover,.fb-related a:hover { text-decoration: underline; }

    #theme-fieldbook .fb-overview { display: grid; gap: 2rem; }
    #theme-fieldbook .fb-overview > section,#theme-fieldbook .fb-search-index > section { min-width: 0; }
    .fb-heading { align-items: baseline; gap: 12px; margin-bottom: 12px; }
    .fb-heading :is(h1,h2) { margin: 0; }
    .fb-translation { font-size: .58em; font-weight: 500; letter-spacing: .012em; color: var(--fb-muted); white-space: nowrap; }
    .fb-action { font-size: .79rem; color: var(--fb-cobalt); flex-shrink: 0; }
    .fb-notice { margin-bottom: 28px; padding: 6px 17px; background: var(--fb-paper-soft); border-block: 1px solid var(--fb-line); }
    .fb-project-grid,.fb-photo-grid,.fb-essay-grid { display: grid; grid-auto-rows: 1fr; }
    .fb-project-grid { gap: 12px; }
    .fb-project { position: relative; display: grid; grid-template-columns: minmax(110px,.58fr) minmax(0,1.42fr); overflow: visible;
      border: 1px solid var(--fb-blue-line); border-radius: 2px; background: var(--fb-blueprint-bg); box-shadow: var(--fb-shadow);
      transition: border-color .18s var(--fb-ease), background-color .18s var(--fb-ease); }
    .fb-project-art { position: relative; display: grid; place-items: center; min-width: 0; padding: 12px; border-right: 1px solid var(--fb-blue-line); color: var(--fb-cobalt);
      background-image: linear-gradient(var(--fb-grid) 1px,transparent 1px), linear-gradient(90deg,var(--fb-grid) 1px,transparent 1px); background-size: 12px 12px; }
    .fb-reg-marks,.fb-photo-corners { position: absolute; pointer-events: none; background:
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) top left / 8px var(--fb-corner-stroke),
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) top left / var(--fb-corner-stroke) 8px,
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) top right / 8px var(--fb-corner-stroke),
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) top right / var(--fb-corner-stroke) 8px,
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) bottom left / 8px var(--fb-corner-stroke),
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) bottom left / var(--fb-corner-stroke) 8px,
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) bottom right / 8px var(--fb-corner-stroke),
      linear-gradient(var(--fb-corner-ink),var(--fb-corner-ink)) bottom right / var(--fb-corner-stroke) 8px;
      background-repeat: no-repeat; }
    .fb-reg-marks { display: none; inset: 5px; --fb-corner-ink: color-mix(in srgb,var(--fb-cobalt) 35%,transparent); --fb-corner-stroke: 1px; }
    .fb-project-art img { width: 100%; max-height: 210px; height: auto; object-fit: contain; border-radius: 2px; }
    .fb-drawing { width: 100%; max-width: 160px; height: auto; color: var(--fb-cobalt); }
    .fb-project-copy { display: flex; flex-direction: column; align-items: stretch; gap: 8px; padding: 15px clamp(12px,1.3vw,21px); min-width: 0; }
    .fb-card-title { align-items: baseline; gap: 7px; flex-wrap: wrap; }
    .fb-card-title h3 { color: var(--fb-cobalt); font-size: 1.19rem; }
    .fb-seal { padding: 2px 6px; border: 1px solid var(--fb-terracotta); border-radius: 2px; color: var(--fb-seal-ink); font-size: .7rem; font-weight: 600; line-height: 1.3; }
    .fb-clamp { margin: 0; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2; overflow: hidden; }
    .fb-project-copy p,.fb-essay p { color: var(--fb-muted); font-size: .94rem; line-height: 1.5; }
    .fb-stretched::after { content: ''; position: absolute; inset: 0; }
    .fb-project:focus-within { border-color: var(--fb-cobalt); background-color: color-mix(in srgb,var(--fb-blueprint-bg) 65%,var(--fb-paper)); }
    .fb-spec { display: grid; grid-template-columns: auto 1fr; margin: auto 0 0; font-size: .78rem; color: var(--fb-ink); }
    .fb-spec dt,.fb-spec dd { padding: 4px 0; border-top: 1px solid var(--fb-blue-line); }
    .fb-spec dt { font-family: var(--fb-mono); color: var(--fb-cobalt); padding-right: 12px; }
    .fb-spec dd { min-width: 0; margin: 0; }
    .fb-project-links { display: flex; flex-wrap: wrap; align-items: end; gap: 5px; }
    .fb-project-links a { z-index: 1; position: relative; padding: 4px 7px; border: 1px solid var(--fb-blue-line); color: var(--fb-cobalt); background: var(--fb-blueprint-bg); border-radius: 2px; font-size: .73rem;
      transition: border-color .18s var(--fb-ease), background-color .18s var(--fb-ease); }
    .fb-project-links a:focus-visible { border-color: var(--fb-cobalt); background-color: var(--fb-paper); }
    @media (hover: hover) {
      .fb-project:hover { border-color: var(--fb-cobalt); background-color: color-mix(in srgb,var(--fb-blueprint-bg) 65%,var(--fb-paper)); }
      .fb-project-links a:hover { border-color: var(--fb-cobalt); background-color: var(--fb-paper); }
    }
    .fb-photo-grid { grid-template-columns: repeat(2,minmax(0,1fr)); gap: 12px; align-content: start; }
    .fb-sleeve { display: flex; flex-direction: column; text-align: left; padding: 6px 6px 8px; min-width: 0;
      border: 1px solid var(--fb-line); border-radius: 2px; background: color-mix(in srgb,var(--fb-paper) 92%,transparent);
      box-shadow: inset 0 1px 0 color-mix(in srgb,white 24%,transparent), var(--fb-shadow); transition: transform .22s var(--fb-ease), border-color .22s var(--fb-ease); }
    .fb-pocket-empty { border-style: dashed; border-color: var(--fb-line); background: transparent; box-shadow: none; }
    .fb-pocket-empty .fb-mount-empty { border-style: dashed; background: transparent; }
    .fb-pocket-empty .fb-photo-caption { color: var(--fb-muted); font-size: .84rem; }
    @media (hover: hover) {
      .fb-sleeve:not(.fb-pocket-empty):hover { transform: translateY(-2px); border-color: var(--fb-blue-line); }
      .fb-sleeve:not(.fb-pocket-empty):hover .fb-mount img { transform: scale(1.02); }
      .fb-mounted-stage .fb-sleeve:hover .fb-mount img { transform: none; }
    }
    .fb-mount { position: relative; display: grid; place-items: center; width: 100%; aspect-ratio: 16/10; overflow: hidden;
      border: 1px solid var(--fb-line); background: var(--fb-paper-soft); }
    .fb-section .fb-mount { aspect-ratio: 4/3; }
    .fb-mount img { width: 100%; height: 100%; object-fit: cover; position: absolute; inset: 0; transition: transform .35s var(--fb-ease); }
    .fb-photo-corners { inset: 1px; z-index: 1; opacity: .78; --fb-corner-ink: color-mix(in srgb,var(--fb-paper) 70%,var(--fb-rim-seam)); --fb-corner-stroke: 2px; }
    .fb-no-cover { display: grid; place-items: center; gap: 8px; color: var(--fb-muted); font-size: .8rem; }
    .fb-photo-caption { margin: 8px 4px 0; font-size: .91rem; line-height: 1.3; }
    .fb-photo-caption strong { font-weight: 550; }
    .fb-stamps,.fb-photo-strip { display: flex; flex-wrap: wrap; gap: 3px 9px; font-size: .7rem; color: var(--fb-muted); }
    .fb-stamps { margin: 4px 4px 0; }
    .fb-stamps:empty { display: none; }
    .fb-stamps :first-child { color: var(--fb-cobalt); }
    .fb-empty { display: grid; justify-items: start; align-content: center; gap: 6px; min-height: 150px; padding: clamp(16px,1.8vw,24px) 0;
      border-block: 1px dashed var(--fb-blue-line); background: transparent; }
    .fb-empty .fb-drawing { width: 92px; margin: -4px 0 6px; }
    .fb-empty h3 { font-weight: 500; margin: 0; }
    .fb-empty p,.fb-hint { font-size: .95rem; color: var(--fb-muted); margin: 0; }
    .fb-empty p { max-width: 44em; }
    .fb-empty .fb-action { margin-top: 6px; }
    .fb-empty-photo,.fb-empty-blog { border-color: color-mix(in srgb,var(--fb-muted) 34%,transparent); }
    .fb-empty-sleeve { width: 72px; aspect-ratio: 4/3; border: 1px solid var(--fb-rim-seam); margin: 3px 0 18px 2px; display: grid; place-items: center;
      color: var(--fb-subtle); background: var(--fb-paper-soft); outline: 1px solid var(--fb-rim-seam); outline-offset: 3px; transform: rotate(-3deg); }
    .fb-empty-blog { min-height: 115px; }
    .fb-essay-grid { border-top: 1px solid var(--fb-line); }
    .fb-essay { min-width: 0; position: relative; padding: 20px 16px 25px; border-bottom: 1px solid var(--fb-line); background: color-mix(in srgb,var(--fb-paper) 82%,transparent);
      transition: background-color .18s var(--fb-ease); }
    .fb-essay h3 { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin: 12px 0 8px; font-size: clamp(1.16rem,1.6vw,1.6rem); }
    .fb-essay-arrow { flex: none; opacity: .25; transform: translateX(-3px); transition: opacity .18s var(--fb-ease), transform .18s var(--fb-ease), color .18s var(--fb-ease); }
    .fb-essay:focus-within h3 { color: var(--fb-cobalt); }
    .fb-essay:focus-within .fb-essay-arrow { opacity: 1; transform: none; color: var(--fb-cobalt); }
    @media (hover: hover) {
      .fb-essay:hover { background-color: color-mix(in srgb,var(--fb-paper-soft) 60%,var(--fb-paper)); }
      .fb-essay:hover h3,.fb-essay:hover .fb-essay-arrow { color: var(--fb-cobalt); }
      .fb-essay:hover .fb-essay-arrow { opacity: 1; transform: none; }
    }
    .fb-meta { display: flex; align-items: center; flex-wrap: wrap; gap: 7px 12px; color: var(--fb-muted); font-size: .78rem; }
    .fb-pill { font-family: var(--fb-display); padding: 2px 7px; line-height: 1.3; border: 1px solid var(--fb-line); border-radius: 2px; color: var(--fb-muted); background: var(--fb-paper); font-size: .73rem; }
    .fb-pagination,.fb-shortcuts { display: flex; flex-wrap: wrap; align-items: center; gap: 10px 20px; }
    .fb-tag-index { display: flex; flex-wrap: wrap; align-items: baseline; gap: 4px 14px; margin: 6px 0 23px; }
    #theme-fieldbook .fb-tag-index button { max-width: 100%; min-height: 32px; padding: 5px 2px; border: 0; border-bottom: 1.5px solid transparent; border-radius: 0;
      background: transparent; color: var(--fb-muted); font-size: .88rem; text-align: start; }
    #theme-fieldbook .fb-tag-index button:hover { color: var(--fb-cobalt-hover); }
    #theme-fieldbook .fb-tag-index button[aria-pressed='true'] { border-bottom-color: var(--fb-cobalt); color: var(--fb-ink); font-weight: 600; }
    .fb-tag-index small { margin-inline-start: 2px; color: color-mix(in srgb,var(--fb-subtle) 25%,var(--fb-muted)); font: .73rem var(--fb-mono); }
    .fb-pagination { justify-content: center; margin-top: 28px; color: var(--fb-muted); font-size: .84rem; }
    .fb-pagination a,.fb-shortcuts a { color: var(--fb-cobalt); }
    .fb-section .fb-essay-grid { grid-template-columns: 1fr; }
    .fb-section .fb-essay { border-inline: 0; }
    .fb-section .fb-essay p { max-width: 72ch; }

    .fb-dialog { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; padding: 20px;
      margin: 0; border: none; background: transparent; color: var(--fb-ink); overflow: auto; }
    .fb-dialog[open] { display: flex; align-items: safe center; justify-content: center; }
    .fb-dialog::backdrop { background: rgba(22,30,26,.38); }
    .fb-loupe::backdrop { backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }
    .fb-loupe-interior { width: min(1320px,100%); }
    #theme-fieldbook .fb-loupe-body { position: relative; display: grid; grid-template-columns: minmax(0,1fr) minmax(215px,25%); background: var(--fb-paper); border: 1px solid var(--fb-rim-seam); box-shadow: var(--fb-shadow); }
    #theme-fieldbook .fb-loupe-close { position: absolute; top: 14px; right: 14px; z-index: 2; min-height: 32px; padding: 5px 10px; font-size: .82rem; background: var(--fb-paper); }
    .fb-loupe-stage { display: flex; flex-direction: column; min-width: 0; background: var(--fb-paper-soft); }
    .fb-loupe-photo { flex: 1; display: grid; place-items: center; padding: clamp(10px,2vw,30px); min-height: 40vh; }
    .fb-loupe-photo[data-swipe],.fb-loupe-photo[data-swipe] .fb-loupe-viewport { touch-action: pan-y pinch-zoom; }
    .fb-loupe-viewport { position: relative; width: 100%; height: min(70vh,800px); overflow: hidden; }
    .fb-loupe-active { touch-action: none; user-select: none; -webkit-user-select: none; -webkit-touch-callout: none; }
    .fb-loupe-image { display: block; width: 100%; height: 100%; }
    .fb-loupe-image img { display: block; width: 100%; height: 100%; object-fit: contain; }
    @media (any-pointer: fine) {
      #theme-fieldbook .fb-loupe-image { cursor: zoom-in; }
      #theme-fieldbook .fb-loupe-image[aria-pressed='true'] { cursor: crosshair; }
    }
    /* Percentage padding uses the mount's width, which matches the lens diameter. */
    .fb-loupe-mount { position: absolute; top: 0; left: 0; pointer-events: none; }
    .fb-loupe-lens { position: absolute; box-sizing: border-box; padding: 14%; border-radius: 50%; pointer-events: none;
      background-color: transparent; background-repeat: no-repeat; background-origin: border-box; background-clip: content-box;
      box-shadow: 0 1px 2px var(--fb-loupe-contact), 1px 5px 9px -2px var(--fb-loupe-contact); }
    .fb-loupe-lens::before { content: ''; position: absolute; inset: 0; border-radius: 50%; pointer-events: none;
      -webkit-mask: radial-gradient(circle closest-side,transparent 72%,#000 73%);
      mask: radial-gradient(circle closest-side,transparent 72%,#000 73%);
      -webkit-backdrop-filter: brightness(1.06) contrast(1.03); backdrop-filter: brightness(1.06) contrast(1.03);
      background:
        radial-gradient(circle closest-side at 49% 47%,transparent 81%,rgba(65,81,73,.13) 89%,rgba(246,252,250,.24) 96%,transparent),
        conic-gradient(from 15deg,rgba(230,245,242,.18),rgba(255,255,255,.04) 18%,rgba(255,255,255,.32) 25%,
          rgba(116,145,144,.16) 35%,rgba(255,255,255,.06) 48%,rgba(224,238,234,.22) 65%,rgba(255,255,255,.36) 83%,rgba(230,245,242,.18));
      box-shadow: inset 1px 1px 1px var(--fb-loupe-rim), inset -2px -2px 2px rgba(242,250,247,.44),
        inset 0 -4px 4px -2px var(--fb-loupe-contact); }
    .fb-loupe-barrel { position: absolute; inset: 0; width: 100%; height: 100%; overflow: visible; pointer-events: none;
      filter: drop-shadow(0 4px 7px rgba(14,18,16,.42)); }
    .fb-loupe-barrel text { font-family: var(--fb-mono); fill: var(--fb-loupe-nickel); opacity: .68; }
    .fb-loupe-glass { position: absolute; inset: 14%; border-radius: 50%; pointer-events: none;
      box-shadow: inset 0 3px 9px rgba(10,14,12,.52), inset 0 -1px 2px rgba(255,255,255,.16),
        inset 1px 0 1px rgba(90,185,198,.35), inset -1px -1px 1px rgba(185,118,78,.25); }
    .fb-loupe-glass::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none;
      background:
        radial-gradient(ellipse 16% 3.5% at 37% 12%,rgba(255,255,255,.48),transparent),
        radial-gradient(circle closest-side at 51% 51%,transparent 92%,rgba(105,169,193,.14) 98%,transparent),
        radial-gradient(circle closest-side at 49% 49%,transparent 94%,rgba(195,135,100,.10) 99%,transparent);
      transform: rotate(-12deg); }
    .fb-loupe-bar { display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding: 4px clamp(7px,1.5vw,16px); border-top: 1px solid var(--fb-line); }
    .fb-loupe-counter { color: var(--fb-muted); font: .72rem var(--fb-mono); white-space: nowrap; }
    .fb-loupe-controls { display: flex; align-items: center; gap: 4px; margin-inline-start: auto; }
    .fb-loupe-toggle { white-space: nowrap; }
    .fb-loupe-toggle[aria-pressed='true'] { color: var(--fb-cobalt); background: var(--fb-blueprint-bg); border-color: var(--fb-cobalt); }
    #theme-fieldbook .fb-film-plate { align-self: center; padding: clamp(54px,4vw,62px) clamp(18px,2vw,32px) clamp(18px,2vw,32px); }
    .fb-film-plate h2 { margin-bottom: 22px; }
    .fb-film-plate .fb-spec { display: block; }
    .fb-film-plate .fb-spec > div { display: grid; grid-template-columns: 4em minmax(0,1fr); }
    .fb-film-plate dt { font-family: var(--fb-display); color: var(--fb-muted); }
    .fb-film-plate p { margin: 16px 0; color: var(--fb-muted); }
    .fb-film-plate .fb-action { margin-top: 12px; }
    .fb-search-dialog[open] { align-items: flex-start; padding-top: max(20px,9vh); }
    .fb-search-panel,.fb-drawer-panel { width: min(650px,100%); padding: clamp(20px,3.5vw,38px); background: var(--fb-paper); border: 1px solid var(--fb-rim-seam); box-shadow: var(--fb-shadow); border-radius: 4px; }
    .fb-search-panel { max-height: 80vh; max-height: 80dvh; overflow: auto; }
    .fb-search-form { display: flex; align-items: center; gap: 12px; background: var(--fb-paper); border: 1px solid var(--fb-blue-line); padding: 7px 8px 7px 14px; color: var(--fb-cobalt); }
    .fb-search-form > svg { flex-shrink: 0; }
    .fb-search-form input { flex: 1; width: 0; min-width: 0; min-height: 34px; background: transparent; color: var(--fb-ink); }
    .fb-search-form input::placeholder { color: var(--fb-muted); }
    .fb-search-form .fb-button { font-size: .85rem; }
    .fb-hint,.fb-results > p { margin: 16px 0; color: var(--fb-muted); }
    .fb-shortcuts { gap: 12px 20px; font-size: .9rem; }
    .fb-results section { margin-top: 24px; }
    .fb-results h3 { color: var(--fb-cobalt); margin-bottom: 8px; }
    .fb-result { display: grid; gap: 4px; padding: 11px 0; border-top: 1px solid var(--fb-line); }
    .fb-search-panel .fb-result { padding-inline: 8px; }
    .fb-result-active { background: var(--fb-blueprint-bg); }
    .fb-result-active strong { color: var(--fb-cobalt); }
    .fb-result strong,.fb-archive-row strong { font-weight: 550; }
    .fb-result span { font-family: var(--fb-body); color: var(--fb-muted); }
    .fb-result small,.fb-option-list small,.fb-year small,.fb-archive-row small { color: var(--fb-muted); font-size: .8rem; }
    .fb-results mark { color: var(--fb-cobalt); background: var(--fb-blueprint-bg); text-decoration: underline; text-underline-offset: .15em; }
    .fb-search-keys { display: flex; flex-wrap: wrap; gap: 4px 9px; margin-top: 18px; padding-top: 10px;
      border-top: 1px solid var(--fb-line); color: var(--fb-muted); font-size: .78rem; }
    .fb-search-page { max-width: 940px; margin: auto; }
    .fb-search-index { display: grid; gap: 24px; margin-top: 30px; }
    .fb-search-index h2 { font-size: 1.18rem; margin-bottom: 10px; }
    .fb-option-list { padding: 0; margin: 0; list-style: none; }
    .fb-option-list a,.fb-related a { display: flex; align-items: center; gap: 15px; padding: 15px 2px; border-bottom: 1px solid var(--fb-line); }
    .fb-option-list small,.fb-related svg { margin-inline-start: auto; }
    .fb-year { border-bottom: 1px solid var(--fb-line); padding-block: 4px; }
    .fb-year summary { display: flex; align-items: baseline; gap: 16px; padding: 15px 0; }
    .fb-year summary span { font-size: 1.75rem; letter-spacing: -.02em; font-weight: 550; }
    .fb-year summary svg { align-self: center; margin-left: auto; }
    .fb-year[open] summary svg { transform: rotate(45deg); }
    .fb-archive-row { display: grid; grid-template-columns: minmax(75px,8em) minmax(0,1fr) minmax(0,20%); align-items: baseline; gap: 12px; padding: 13px 2px; border-top: 1px solid var(--fb-line); }
    .fb-archive-row .fb-pill { justify-self: start; }
    .fb-archive-row time { font-size: .78rem; color: var(--fb-muted); }
    .fb-missing,.fb-pending { padding: clamp(24px,6vw,88px) 0; }
    .fb-missing p { margin: 15px 0 24px; color: var(--fb-muted); }
    .fb-crumbs { display: flex; flex-wrap: wrap; gap: 7px; font-size: .8rem; color: var(--fb-muted); }
    .fb-crumbs a,.fb-meta a:hover { color: var(--fb-cobalt); }
    .fb-article { margin: 0 auto; max-width: clamp(1040px,84vw,1380px); }
    .fb-article-head { padding: clamp(22px,3.5vw,48px) 0 24px; }
    .fb-title-icon { width: 1em; height: 1em; object-fit: contain; display: inline-block; vertical-align: -.08em; margin-right: .25em; }
    .fb-article-head h1 { margin-bottom: 16px; max-width: 34em; }
    .fb-reading-layout { display: grid; justify-content: center; grid-template-columns: minmax(0,clamp(68ch,60vw,960px)); font-family: var(--fb-body); font-size: clamp(1.06rem,1.3vw,1.2rem); }
    .fb-reading { width: 100%; max-width: min(100%,76ch); min-width: 0; margin-inline: auto; font-family: var(--fb-body); font-size: clamp(1.06rem,1.3vw,1.2rem); line-height: 1.75; }
    .fb-toc { display: none; font-family: var(--fb-display); border-top: 1px solid var(--fb-line); }
    .fb-toc-head { display: flex; justify-content: space-between; align-items: baseline; gap: 8px; }
    .fb-toc h2 { font-size: .98rem; margin: 12px 0; }
    .fb-toc-progress { color: var(--fb-muted); font: .75rem var(--fb-mono); }
    .fb-toc-track { height: 1.5px; margin-bottom: 12px; background: var(--fb-line); }
    .fb-toc-track span { display: block; height: 100%; background: var(--fb-cobalt); transform-origin: left; }
    .fb-toc-links { display: grid; align-content: start; gap: 3px; border-inline-start: 1px solid var(--fb-line); }
    .fb-toc-links a { color: var(--fb-muted); font-size: .87rem; padding: 5px 4px; }
    #theme-fieldbook .fb-toc-links a:focus-visible { outline-offset: -2px; }
    #theme-fieldbook .fb-toc-links a[aria-current='location'] { color: var(--fb-cobalt); font-weight: 550; margin-inline-start: -1px; box-shadow: inset 2px 0 0 var(--fb-cobalt); }
    .fb-mobile-toc { margin-bottom: 20px; }
    .fb-drawer[open] { align-items: flex-end; }
    .fb-drawer-panel { max-height: 82dvh; overflow: auto; }
    .fb-banner { display: flex; align-items: center; gap: clamp(12px,3vw,40px); padding: 15px clamp(12px,2vw,28px); margin: 4px 0 26px; background: var(--fb-blueprint-bg); border: 1px solid var(--fb-blue-line); }
    .fb-banner .fb-drawing { width: clamp(80px,14vw,145px); }
    .fb-banner > div { flex: 1; min-width: 0; }
    .fb-banner .fb-project-links { margin-top: 8px; }
    .fb-mounted-stage { display: flex; flex-direction: column; align-items: center; max-width: 820px; margin: 0 auto 24px; }
    .fb-mounted-stage .fb-sleeve { width: auto; max-width: 100%; }
    .fb-mounted-stage .fb-mount { width: auto; max-width: 100%; aspect-ratio: auto; height: auto; }
    .fb-mounted-stage .fb-mount img { position: static; width: auto; max-width: 100%; max-height: min(56vh,520px); height: auto; object-fit: contain; }
    .fb-mounted-stage .fb-stamps,.fb-mounted-stage .fb-photo-caption { display: none; }
    .fb-photo-strip { justify-content: center; gap: 5px 15px; margin-top: 8px; }
    .fb-photo-strip b { font-weight: 500; color: var(--fb-ink); }
    .fb-endnotes { font-family: var(--fb-display); font-size: 1rem; margin-top: 35px; }
    .fb-article-nav { display: grid; grid-template-columns: repeat(2,minmax(0,1fr)); border-block: 1px solid var(--fb-line); }
    .fb-article-nav a { display: grid; align-content: start; gap: 4px; min-width: 0; padding: 12px; }
    .fb-article-nav a + a { border-inline-start: 1px solid var(--fb-line); }
    .fb-article-nav a[rel='next'] { grid-column: 2; text-align: end; }
    .fb-nav-label { display: inline-flex; align-items: center; justify-self: start; gap: 5px; color: var(--fb-muted); font-size: .78rem; }
    .fb-article-nav [rel='next'] .fb-nav-label { justify-self: end; }
    .fb-nav-label svg { color: var(--fb-cobalt); }
    .fb-article-nav strong { font-weight: 550; }
    .fb-related { margin-block: 26px; }
    .fb-related h2 { font-size: 1.2rem; }
    .fb-lock input { background: var(--fb-paper); border-color: var(--fb-blue-line); }
    .fb-lock button { color: var(--fb-cobalt); border-color: var(--fb-blue-line); }
    .fb-account > .cl-rootBox { margin: 24px auto; }

    #theme-fieldbook #notion-article, #theme-fieldbook #notion-article .notion {
      --fg-color: var(--fb-ink); --fg-color-icon: var(--fb-muted); --bg-color: transparent;
      --bg-color-1: var(--fb-paper-soft); --select-color-0: var(--fb-cobalt); --notion-max-width: 100%;
      font-family: var(--fb-body); font-size: inherit; line-height: 1.75; color: var(--fb-ink); background: transparent;
    }
    #theme-fieldbook #notion-article .notion-page { padding-inline: 0; width: 100%; }
    #theme-fieldbook #notion-article .notion-text { margin-block: .43em !important; line-height: 1.75; }
    #theme-fieldbook #notion-article .notion-h { position: relative; font-family: var(--fb-display); color: var(--fb-ink); letter-spacing: -.02em; scroll-margin-top: 28px; }
    #theme-fieldbook #notion-article :is(.notion-h1,.notion-h2,.notion-h3) { margin-block: 1.6em .45em; }
    #theme-fieldbook #notion-article .notion-hash-link { display: inline-flex; align-items: center; justify-content: center;
      position: absolute; inset-inline-start: -28px; top: .12em; float: none; margin: 0; padding: 0; width: 24px; height: 24px;
      color: var(--fb-cobalt); fill: var(--fb-cobalt); opacity: 1; transition: opacity .18s var(--fb-ease); }
    @media (hover: hover) and (pointer: fine) {
      #theme-fieldbook #notion-article .notion-hash-link { opacity: 0; }
      #theme-fieldbook #notion-article .notion-h:hover .notion-hash-link,
      #theme-fieldbook #notion-article .notion-hash-link:focus-visible { opacity: 1; }
    }
    #theme-fieldbook #notion-article .fb-anchor-stamp { display: inline-block; max-width: 100%; margin-inline-start: 8px; padding: 2px 5px; vertical-align: middle;
      border: 1px solid var(--fb-blue-line); border-radius: 2px; background: var(--fb-paper); color: var(--fb-cobalt); font: 500 .72rem/1.4 var(--fb-display); }
    #theme-fieldbook #notion-article .notion-quote {
      border: 0 !important; border-inline-start: 2px solid var(--fb-cobalt) !important; border-radius: 0 !important;
      background: color-mix(in srgb,var(--fb-paper-soft) 78%,transparent) !important; color: var(--fb-ink) !important;
      padding: 10px 18px !important; margin: 1.15em 0 !important; font-size: .98em;
    }
    #theme-fieldbook #notion-article .notion-hr { border: 0 !important; border-top: 1px solid var(--fb-line) !important; margin: 2em auto !important; width: 100%; }
    #theme-fieldbook #notion-article .notion-asset-caption { font-family: var(--fb-mono); font-size: .78rem; color: var(--fb-muted); line-height: 1.55; padding-top: 8px; width: 100%; }
    #theme-fieldbook #notion-article .notion-link { color: var(--fb-cobalt); border-color: var(--fb-blue-line); opacity: 1; }
    #theme-fieldbook #notion-article :is(code,pre) { font-family: var(--fb-mono); }
    #theme-fieldbook :is(.collapse-panel-wrapper, .code-toolbar, pre.notion-code:not(.language-mermaid)) { border-radius: 3px; }
    #theme-fieldbook .collapse-panel .code-toolbar { border-radius: 0 0 2px 2px; }
    #theme-fieldbook .code-toolbar > pre.notion-code { border-radius: inherit; }
    #theme-fieldbook #notion-article pre.notion-code:not(.language-mermaid) { overflow-x: auto; background: var(--fb-paper-soft) !important; color: var(--fb-ink) !important; }
    #theme-fieldbook .collapse-label { font-family: var(--fb-mono); }
    #theme-fieldbook #notion-article .notion-inline-code { color: var(--fb-cobalt); background: var(--fb-blueprint-bg); }
    #theme-fieldbook #notion-article .notion-callout { border: 1px solid var(--fb-blue-line) !important; border-radius: 2px !important; padding: 14px 16px !important; background: var(--fb-blueprint-bg) !important; }
    #theme-fieldbook #notion-article .notion-callout :is(.notion-callout-text,.notion-text) { color: var(--fb-ink) !important; }
    #theme-fieldbook #notion-article .notion-callout .notion-asset-wrapper img { border-radius: 1px; }
    #theme-fieldbook .fb-notice #notion-article,#theme-fieldbook .fb-notice #notion-article .notion { background: transparent; font-size: .91rem; }

    @media (min-width: 768px) {
      .fb-binding { margin-block-end: 8px; }
      .fb-sheet::before,.fb-sheet::after { content: ''; position: absolute; z-index: -1; pointer-events: none;
        border: 1px solid var(--fb-rim-seam); border-radius: 5px; background: var(--fb-paper-soft); }
      .fb-sheet::before { inset: 8px -8px -8px 8px; }
      .fb-sheet::after { inset: 4px -4px -4px 4px; }
      .fb-reg-marks { display: block; }
      .fb-section .fb-project-grid,.fb-search-index { grid-template-columns: repeat(2,minmax(0,1fr)); }
      .fb-section .fb-photo-grid { grid-template-columns: repeat(3,minmax(0,1fr)); }
      #theme-fieldbook .fb-overview .fb-essay-grid { grid-template-columns: repeat(2,minmax(0,1fr)); }
      #theme-fieldbook .fb-overview .fb-essay { border-right: 1px solid var(--fb-line); }
      #theme-fieldbook .fb-overview .fb-essay:nth-child(2n) { border-right: 0; }
    }
    @media (min-width: 1024px) {
      #theme-fieldbook .fb-overview { grid-template-columns: repeat(2,minmax(0,1fr)); grid-template-rows: minmax(0,1fr) auto; gap: 0; }
      #theme-fieldbook .fb-overview-portfolio { grid-column: 1; grid-row: 1; display: flex; flex-direction: column; min-height: 340px; padding-right: clamp(20px,2.25vw,36px); padding-bottom: clamp(22px,2.6vw,34px); }
      #theme-fieldbook .fb-overview-portfolio .fb-empty { flex: 1; }
      #theme-fieldbook .fb-overview-photos { grid-column: 1; grid-row: 2; padding-right: clamp(20px,2.25vw,36px); }
      #theme-fieldbook .fb-overview-blog { grid-column: 2; grid-row: 1 / 3; padding-left: clamp(20px,2.25vw,36px); border-left: 1px solid var(--fb-line); align-self: stretch; }
      #theme-fieldbook .fb-overview-blog .fb-essay-grid { grid-template-columns: 1fr; }
      #theme-fieldbook .fb-overview-blog .fb-essay { border-right: 0; padding-inline: 0; }
      .fb-section .fb-photo-grid { grid-template-columns: repeat(3,minmax(0,1fr)); }
      .fb-with-toc { grid-template-columns: minmax(0,2.45fr) minmax(200px,1fr); align-items: start; gap: clamp(24px,3.2vw,56px); }
      .fb-with-toc .fb-reading { max-width: none; }
      .fb-mobile-toc { display: none; }
      .fb-toc { display: block; position: sticky; top: 24px; max-height: calc(100vh - 48px); padding-inline-end: 12px; overflow-y: auto; }
    }
    @media (max-width: 767px) {
      #theme-fieldbook { padding: 6px; --fb-gutter: clamp(14px,4.5vw,28px); --fb-margin: var(--fb-gutter); }
      .fb-tabs { padding: 0 5px; gap: 2px; }
      .fb-tabs a { text-align: center; flex: 1 0 auto; padding: 6px clamp(6px,1.8vw,12px) 5px; font-size: clamp(.68rem,2.9vw,.82rem); }
      .fb-spine { display: none; }
      .fb-masthead { padding: 18px 0 14px; }
      .fb-colophon-wrap,.fb-search-keys { display: none; }
      .fb-head-row { gap: 8px; }
      #theme-fieldbook .fb-tagline { padding-inline-start: 8px; }
      .fb-search-trigger { padding: 6px 8px; }
      .fb-search-trigger kbd { display: none; }
      .fb-heading { gap: 5px; }
      .fb-action { font-size: .74rem; }
      .fb-project { grid-template-columns: 52px minmax(0,1fr); gap: 10px 12px; padding: 14px; align-items: start; }
      .fb-project-art { grid-column: 1; grid-row: 1; width: 52px; height: 52px; padding: 4px; border: 1px solid var(--fb-blue-line); border-radius: 3px; background-color: var(--fb-paper); overflow: hidden; }
      .fb-project-art img { width: 100%; height: 100%; max-height: none; object-fit: contain; }
      .fb-project-copy { display: contents; }
      .fb-project-copy > .fb-card-title { grid-column: 2; grid-row: 1; align-self: center; }
      .fb-project-copy > :not(.fb-card-title) { grid-column: 1 / -1; }
      .fb-project-copy .fb-spec { margin-top: 2px; }
      .fb-photo-grid { gap: 8px; }
      .fb-inner > main { padding-bottom: 40px; }
      .fb-essay { padding-inline: 4px; }
      .fb-article-nav { grid-template-columns: minmax(0,1fr); }
      .fb-article-nav a + a { border-inline-start: 0; border-block-start: 1px solid var(--fb-line); }
      .fb-article-nav a[rel='next'] { grid-column: 1; text-align: start; }
      .fb-article-nav [rel='next'] .fb-nav-label { justify-self: start; }
      #theme-fieldbook #notion-article .notion-hash-link { position: static; float: right; margin: .1em 0 0 8px; opacity: .55; }
      .fb-footer { gap: 7px 14px; }
      .fb-dialog { padding: 10px; }
      #theme-fieldbook .fb-loupe-body { grid-template-columns: 1fr; }
      .fb-loupe-photo { min-height: 20vh; padding-block-start: 50px; }
      .fb-loupe-viewport { height: min(46vh,500px); }
      .fb-loupe-controls :is(.fb-icon-button,.fb-loupe-toggle) { min-width: 40px; min-height: 40px; }
      #theme-fieldbook .fb-loupe-close { top: 10px; right: 10px; }
      #theme-fieldbook .fb-film-plate { padding: 16px; }
      .fb-film-plate h2 { margin-bottom: 9px; }
      .fb-archive-row { grid-template-columns: auto minmax(0,1fr); gap: 5px 10px; }
      .fb-archive-row strong { grid-column: 1/-1; grid-row: 2; }
      .fb-archive-row small { text-align: right; }
    }
    @media (max-width: 420px) {
      .fb-search-trigger span { display: none; }
      .fb-loupe-toggle kbd { display: none; }
    }
    @media (max-width: 359px) {
      .fb-tabs { padding-inline: 0; }
      .fb-tabs a { padding-inline: 3px; }
      .fb-tools { gap: 2px; }
    }
    @media (prefers-reduced-motion: reduce) {
      #theme-fieldbook *,#theme-fieldbook *::before,#theme-fieldbook *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
      #theme-fieldbook .fb-sleeve:hover,#theme-fieldbook .fb-empty-sleeve,
      #theme-fieldbook .fb-sleeve:hover .fb-mount img,#theme-fieldbook .fb-essay-arrow { transform: none; }
    }
  `}</style>
  )
}
