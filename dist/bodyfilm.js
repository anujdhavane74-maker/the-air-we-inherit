(() => {
  'use strict';
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const whoHealth =
    'https://www.who.int/news/item/25-06-2024-what-are-health-consequences-of-air-pollution-on-populations';
  const whoGuide =
    'https://www.who.int/news-room/questions-and-answers/item/who-global-air-quality-guidelines';
  const healthStages = [
    {
      label: 'Airways',
      title: 'A particle in the air',
      source: whoGuide,
      sourceLabel: 'WHO · Global air quality guidelines',
      copy: 'On the walk to school, a breath carries the street inside. PM₂.₅ is a mixture of solid particles and liquid droplets with aerodynamic diameters of 2.5 micrometres or less. These particles are small enough to travel deep into the lungs.'
    },
    {
      label: 'Lungs',
      title: 'Deep inside the lungs',
      source: whoHealth,
      sourceLabel: 'WHO · Health consequences of air pollution',
      copy: 'Air moves through branching tubes to tiny air sacs where the lungs exchange gases with the blood. Fine particles can lodge deep in these passageways. Exposure increases the risk of respiratory illness.'
    },
    {
      label: 'Circulation',
      title: 'Beyond the next breath',
      source: whoHealth,
      sourceLabel: 'WHO · Health consequences of air pollution',
      copy: 'Some fine particles can cross from the lungs into the bloodstream. Over time, exposure to polluted air increases the risk of heart disease and stroke. Reducing exposure across a city can protect the people who breathe there.'
    }
  ];

  function airwayBranches(x, y, length, angle, depth, seed) {
    if (depth === 0) return '';
    const dx = Math.cos(angle) * length,
      dy = Math.sin(angle) * length;
    const nx = x + dx,
      ny = y + dy;
    const bend = Math.sin(seed * 7) * 2.4;
    const curve = `<path d="M${x.toFixed(1)},${y.toFixed(1)} q${(dx * 0.47 + bend).toFixed(1)},${(dy * 0.4).toFixed(1)} ${dx.toFixed(1)},${dy.toFixed(1)}" stroke-width="${(0.46 + depth * 0.38).toFixed(2)}"/>`;
    return (
      curve +
      airwayBranches(
        nx,
        ny,
        length * 0.72,
        angle - (0.37 + 0.06 * Math.sin(seed)),
        depth - 1,
        seed + 1
      ) +
      airwayBranches(nx, ny, length * 0.7, angle + (0.39 + 0.05 * Math.cos(seed)), depth - 1, seed + 3)
    );
  }

  function lungIllustration() {
    const lung =
      'M239 101 C225 85 198 102 182 125 C165 148 148 189 142 231 C134 276 137 287 153 285 C181 277 203 277 220 261 C235 246 242 218 242 191 C242 155 246 128 239 101 Z';
    const branch = [
      [230, 157, 23, 2.47],
      [219, 177, 20, 3.29],
      [217, 181, 29, 1.93],
      [227, 161, 19, 4.28],
      [211, 194, 26, 2.48],
      [195, 223, 20, 1.48],
      [200, 209, 19, 3.1],
      [216, 181, 20, 1.17]
    ]
      .map(([x, y, len, angle], i) => airwayBranches(x, y, len, angle, 5, i + 1))
      .join('');
    // Negative start times keep each lens legible when the SVG timeline is paused.
    function stream(path, count, duration, shape = '<circle r="2.4" fill="#e4fa62"/>') {
      return Array.from({ length: count }, (_, i) => {
        const begin = -((i + 0.45) * duration / count);
        return `<g>${shape}<animateMotion path="${path}" dur="${duration}s" begin="${begin}s" rotate="auto" repeatCount="indefinite"/></g>`;
      }).join('');
    }

    const rightAirway = 'M254 35 V125 Q254 134 264 142 Q282 158 291 178 Q304 202 315 224';
    const leftAirway = 'M254 35 V125 Q254 134 244 142 Q226 158 217 178 Q204 202 193 224';
    const airwayLens = `<path d="M-34 -80 Q-17 -20 -31 10 T-52 75 M4 -84 Q32 -19 14 19 T-4 82" stroke="#85c5b3" stroke-width="4" fill="none"/>
      ${Array.from({ length: 8 }, (_, i) => {
        const y = -64 + i * 16;
        return `<path d="M-68 ${y + 5} Q-49 ${y - 5} -38 ${y - 2} M26 ${y} Q47 ${y + 7} 68 ${y - 5}" stroke="#779e8f" opacity=".45" fill="none"/>`;
      }).join('')}
      ${stream('M-22 -76 C7 -20 1 0 -10 24 S-28 54 -30 76', 5, 4.8)}`;

    const sacs = [[-30, 0, 13], [-40, 19, 12], [-28, 34, 14], [-7, 39, 13],
      [11, 35, 12], [30, 25, 14], [38, 6, 13], [25, -8, 11]];
    const sacLens = `<path d="M-12 -70 Q-15 -38 -9 -25 L-26 -8 M1 -70 Q-4 -40 4 -28 L21 -14 M-6 -25 Q0 -8 -8 10" stroke="#93c9b9" stroke-width="4" fill="none"/>
      <g fill="#284e44" stroke="#8cc8b4" stroke-width="1.5">${sacs.map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>
      <path d="M-61 15 C-43 58 7 67 44 30 Q52 20 61 18" fill="none" stroke="#c98e7a" stroke-width="3"/>
      ${stream('M-7 -72 Q-10 -40 -5 -26 Q7 -9 -4 10 T-14 26', 3, 5.6)}
      <circle cx="-14" cy="26" r="3" fill="#e4fa62"/>`;

    const vessel = 'M-76 31 C-42 29 -27 19 0 3 S47 -25 73 -27';
    const cell = '<ellipse rx="6.5" ry="3.5" fill="#e2a18c" stroke="#f6beaa"/><ellipse rx="3.1" ry="1.2" fill="#8c5449"/>';
    const vesselLens = `<path d="${vessel}" stroke="#c88775" stroke-width="31" fill="none"/>
      <path d="${vessel}" stroke="#522f2d" stroke-width="27" fill="none"/>
      ${stream(vessel, 4, 6.2, cell)}`;
    const details = [
      { x: 254, y: 91, r: 11, lens: airwayLens },
      { x: 193, y: 224, r: 13, lens: sacLens },
      { x: 268, y: 205, r: 21, lens: vesselLens }
    ];
    return `<svg class="bf-anatomy" viewBox="100 15 381 285" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bf-lung-grad" x2="0.6" y2="1"><stop stop-color="#77cdc1" stop-opacity=".23"/><stop offset="1" stop-color="#438f86" stop-opacity=".06"/></linearGradient>
        <pattern id="bf-tissue" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r=".55" fill="#b7d5bd" opacity=".64"/></pattern>
        <clipPath id="bf-left-lung"><path d="${lung}"/></clipPath>
        <g id="bf-lobe"><path d="${lung}" stroke="#7fb1a7" stroke-width="1.4" fill="url(#bf-lung-grad)"/><path d="${lung}" fill="url(#bf-tissue)"/>
        <g clip-path="url(#bf-left-lung)" fill="none" stroke="#98c1ad" stroke-linecap="round" opacity=".83">${branch}
        <path d="M249 136 Q229 153 219 177 T195 220 M228 160 Q213 151 200 139 M215 186 Q193 185 179 194" stroke-width="2.9"/>
        <path d="M151 247 Q182 218 212 211 M153 235 Q171 222 180 205" stroke="#57978f" stroke-width=".75"/></g></g>
      </defs>
      <g class="bf-outline" fill="none" stroke="#788e8b" opacity=".45"><path d="M222 19 Q226 45 219 54 Q213 65 179 74 C152 77 129 87 119 111 Q111 137 106 180 L95 274 M286 19 Q282 45 289 54 Q295 65 329 74 C356 77 379 87 389 111 Q397 137 402 180 L413 274 M124 158 Q137 174 132 211 L126 286 M384 158 Q371 174 376 211 L382 286"/>
      <path d="M157 93 Q191 88 227 101 M351 93 Q317 88 281 101 M249 99 Q246 164 252 203 Q256 170 259 99"/></g>
      <use href="#bf-lobe"/><use href="#bf-lobe" transform="translate(508 0) scale(-1 1)"/>
      <g fill="none" stroke="#c0cfc0" stroke-linecap="round"><path d="M251 43 L251 126 Q251 132 241 141 L218 164 M257 43 L257 126 Q257 132 267 141 L290 164" stroke-width="1.7"/>
      ${Array.from({ length: 16 }, (_, i) => `<path d="M250 ${47 + i * 5} q4 2 8 0" stroke-width=".95"/>`).join('')}</g>
      <g class="bf-heart"><path d="M259 190 Q250 184 249 176 L253 160 L260 163 L258 176 L264 177 L266 157 L274 160 L273 177 C288 175 294 186 290 201 C289 216 273 236 266 242 C260 228 247 219 243 205 C240 195 247 185 259 190Z" fill="#a2735f" fill-opacity=".45" stroke="#e4ae8e" stroke-width="1.3"/><path d="M256 191 Q269 198 273 222 M272 183 Q263 194 260 209" fill="none" stroke="#d5a17e"/></g>
      <g class="bf-track bf-track-0">${stream('M254 24 V126 Q254 135 240 147 L226 160', 4, 4.8)}</g>
      <g class="bf-track bf-track-1">${stream(leftAirway, 3, 6.1)}${stream(rightAirway, 3, 6.8)}</g>
      <defs><clipPath id="bf-lens-crop"><circle r="56"/></clipPath></defs>
      ${details.map(({x, y, r, lens}, i) => `<g class="bf-pointer bf-pointer-${i}">
        <g fill="none" stroke="#c4d7b3"><circle cx="${x}" cy="${y}" r="${r}" stroke-width="1.2"/>
        <path d="M${x + r} ${y} H${Math.max(x + r + 6, 305)} L351 159" stroke-width="1" stroke-dasharray="3 3"/></g>
        <g transform="translate(410 159)"><circle r="60" fill="#192823" stroke="#779587"/>
        <circle r="56" fill="#172d28" stroke="#374e44"/><g clip-path="url(#bf-lens-crop)">${lens}</g></g>
      </g>`).join('')}
      </svg>`;
  }

  const health = document.querySelector('#health-app');
  if (health) {
    health.innerHTML = `<div class="bf-body" data-stage="0">
      <div class="bf-figure">
        <div class="bf-figure-top"><span>Respiratory system</span><button type="button" class="bf-motion"></button></div>
        ${lungIllustration()}
        <div class="bf-figure-key"><b class="bf-key-label"></b><span class="bf-detail-label"></span></div>
      </div>
      <div class="bf-story"><div class="bf-stages" role="group" aria-label="Explore the particle pathway">${healthStages.map((s, i) => `<button type="button" data-bf-step="${i}" aria-pressed="${i === 0}">${s.label}</button>`).join('')}</div>
      <div class="bf-copy" aria-live="polite" aria-atomic="true"><h3></h3><p></p></div><div class="bf-health-sources"><a class="bf-source"></a><a class="bf-anatomy-ref" href="https://www.nhlbi.nih.gov/health/lungs/respiratory-system" hidden>NIH · Respiratory anatomy</a></div></div></div>`;
    const body = health.querySelector('.bf-body'),
      svg = health.querySelector('svg'),
      motion = health.querySelector('.bf-motion');
    let motionWanted = !reducedMotion.matches,
      inView = false;
    function drawMotion() {
      const active = motionWanted && inView && !document.hidden;
      if (active) svg.unpauseAnimations?.();
      else svg.pauseAnimations?.();
      motion.textContent = motionWanted ? 'Pause motion' : 'Play motion';
      body.classList.toggle('bf-still', !active);
    }
    function showStage(index) {
      const s = healthStages[index];
      body.dataset.stage = String(index);
      health.querySelector('.bf-key-label').textContent = index === 2 ? 'Blood cells' : 'Fine particles';
      health.querySelector('.bf-detail-label').textContent =
        ['Airway close-up', 'Air sac close-up', 'Blood vessel close-up'][index] + ' · schematic';
      health
        .querySelectorAll('[data-bf-step]')
        .forEach((b, i) => b.setAttribute('aria-pressed', String(i === index)));
      health.querySelector('.bf-copy h3').textContent = s.title;
      health.querySelector('.bf-copy p').textContent = s.copy;
      health.querySelector('.bf-anatomy-ref').hidden = index !== 1;
      const a = health.querySelector('.bf-source');
      a.href = s.source;
      a.textContent = s.sourceLabel;
    }
    health
      .querySelectorAll('[data-bf-step]')
      .forEach((b) => b.addEventListener('click', () => showStage(Number(b.dataset.bfStep))));
    motion.addEventListener('click', () => {
      motionWanted = !motionWanted;
      drawMotion();
    });
    reducedMotion.addEventListener('change', () => {
      motionWanted = !reducedMotion.matches;
      drawMotion();
    });
    document.addEventListener('visibilitychange', drawMotion);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver((entries) => {
        inView = entries[0].isIntersecting;
        drawMotion();
      }).observe(svg);
    } else inView = true;
    showStage(0);
    drawMotion();
  }

  const filmScenes = [
    ['00:00', 'Delhi', 'Across a city, the morning begins with the same small act. A breath.'],
    [
      '00:07',
      'The body',
      'Fine particles can travel deep into the lungs. Some can reach the bloodstream.'
    ],
    [
      '00:14',
      'Beijing',
      'Beijing tackled coal combustion and vehicle emissions. From 2013 to 2017, its annual average fine-particle concentration fell by 35%.'
    ],
    [
      '00:22',
      'London',
      'London expanded its Ultra Low Emission Zone. The city tracks roadside nitrogen dioxide to assess the change.'
    ],
    [
      '00:29',
      'Delhi',
      'Which streets would you measure first? Which sources would you change? Whose journey would become easier?'
    ],
    [
      '00:36',
      'The air we inherit',
      'Look at the evidence. Choose an action. Imagine a different morning.'
    ]
  ];
  let dialog, opener;
  function setupFilm() {
    dialog = document.createElement('dialog');
    dialog.className = 'bf-dialog';
    dialog.setAttribute('aria-labelledby', 'bf-film-title');
    dialog.innerHTML = `<header class="bf-film-head"><div><p>Animated film preview · 42 seconds</p><h2 id="bf-film-title">The air we inherit</h2></div><button type="button" class="bf-close" aria-label="Close film" autofocus>✕</button></header>
    <video class="bf-film" controls playsinline preload="metadata" poster="assets/film/poster.webp" aria-label="The air we inherit, an animated photo essay with an instrumental score" aria-describedby="bf-film-desc">
      <source src="assets/film/air-we-inherit.mp4" type="video/mp4">
      <source src="assets/film/air-we-inherit.webm" type="video/webm">
      <track kind="captions" src="assets/film/captions.vtt" srclang="en" label="English">
    </video><div class="bf-film-below"><p id="bf-film-desc">City photographs, animated titles and an original instrumental score.</p>
    <p class="bf-video-error" role="status" hidden>Video playback is unavailable. The complete film text appears below.</p>
    <details class="bf-transcript"><summary>Film transcript and sources</summary>
    <p>Slow-moving still photographs of Delhi, Beijing and London are intercut with an illustration of the lungs. A soft instrumental pulse runs beneath the on-screen words.</p>
    <ol>${filmScenes.map(([time, place, words]) => `<li><time>${time}</time><div><strong>${place}</strong><p>${words}</p></div></li>`).join('')}</ol>
    <p class="bf-film-refs"><a href="${whoHealth}">WHO health evidence</a> · <a href="https://wedocs.unep.org/handle/20.500.11822/27645">UNEP Beijing review</a> · <a href="https://www.london.gov.uk/programmes-strategies/environment-and-climate-change/environment-and-climate-change-publications/london-wide-ultra-low-emission-zone-one-year-report">London ULEZ report</a></p><p class="bf-film-refs">Photographs by Prami.ap90, N509FZ, Dave Pape, Biswarup Ganguly and Ville Miettinen. Images were cropped, graded and animated. <a href="assets/photos/photography.html">Original photographs and licences</a>. Film adaptation and score licensed under <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</p></details></div>`;
    document.body.append(dialog);
    const video = dialog.querySelector('video');
    function showError() {
      dialog.querySelector('.bf-video-error').hidden = false;
      dialog.querySelector('details').open = true;
    }
    video.addEventListener('error', showError);
    video.querySelector('source:last-of-type').addEventListener('error', showError);
    dialog.querySelector('.bf-close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        const r = dialog.getBoundingClientRect();
        if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
          dialog.close();
      }
    });
    dialog.addEventListener('close', () => {
      video.pause();
      document.documentElement.classList.remove('bf-modal-open');
      opener?.focus({ preventScroll: true });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) video.pause();
    });
  }
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-film]');
    if (!trigger) return;
    event.preventDefault();
    opener = trigger;
    if (!dialog) setupFilm();
    if (dialog.open) return;
    dialog.showModal();
    document.documentElement.classList.add('bf-modal-open');
    const video = dialog.querySelector('video');
    if (reducedMotion.matches) dialog.querySelector('details').open = true;
    else {
      if (video.ended) video.currentTime = 0;
      video.play().catch(() => {});
    }
  });
})();
