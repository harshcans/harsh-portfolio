/* ==========================================================================
   Harsh Singh (@harshcans) — Portfolio Scripts
   ========================================================================== */

(function () {
  /* -------------------------------------------------------------------
     1. UPLOADED PHOTO (20260912_145709.jpg) LOADER & FALLBACK
        Directly uses your uploaded image `20260912_145709.jpg` cropped
        around you standing with folded arms (`object-position: 50% 22%`).
     ------------------------------------------------------------------- */
  var portraitImg = document.getElementById('hero-portrait-img');
  var fileInput = document.getElementById('custom-photo-input');

  function createStudioPortraitDataURI() {
    var svg = [
      "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 900 1200' width='900' height='1200'>",
      "<defs>",
      "  <radialGradient id='aura' cx='50%' cy='36%' r='48%'>",
      "    <stop offset='0%' stop-color='#C8B89A' stop-opacity='0.35'/>",
      "    <stop offset='100%' stop-color='#08080A' stop-opacity='0'/>",
      "  </radialGradient>",
      "  <linearGradient id='skin' x1='0' y1='0' x2='1' y2='1'>",
      "    <stop offset='0%' stop-color='#C68B63'/>",
      "    <stop offset='100%' stop-color='#8E5B3B'/>",
      "  </linearGradient>",
      "  <linearGradient id='tee' x1='0' y1='0' x2='1' y2='1'>",
      "    <stop offset='0%' stop-color='#F7F5F0'/>",
      "    <stop offset='60%' stop-color='#E4E0D8'/>",
      "    <stop offset='100%' stop-color='#BDB7AC'/>",
      "  </linearGradient>",
      "</defs>",
      "<!-- Transparent Background so Frameless Silhouette Floats Directly Over Text -->",
      "<circle cx='450' cy='410' r='370' fill='url(#aura)'/>",
      "<!-- Charcoal Cargo Jeans -->",
      "<path d='M300 940 L600 940 L625 1200 L470 1200 L450 1045 L430 1200 L275 1200 Z' fill='#282A30'/>",
      "<!-- White Crew-Neck T-Shirt Torso -->",
      "<path d='M255 520 C255 465 340 440 450 440 C560 440 645 465 645 520 L620 960 C510 985 390 985 280 960 Z' fill='url(#tee)'/>",
      "<!-- Crossed Arms in White T-Shirt Sleeves -->",
      "<path d='M255 520 L335 520 L355 725 L245 705 Z' fill='#EAE6DF'/>",
      "<path d='M645 520 L565 520 L545 725 L655 705 Z' fill='#DFDBD2'/>",
      "<!-- Folded Forearms (Warm Skin Tone + Red Wrist Thread) -->",
      "<path d='M265 680 C360 650 530 655 620 695 C630 735 595 765 540 765 C430 765 320 750 265 725 Z' fill='url(#skin)'/>",
      "<path d='M285 715 C380 700 515 705 605 735 C590 775 510 785 315 765 Z' fill='#9F6846'/>",
      "<rect x='518' y='692' width='10' height='48' rx='5' transform='rotate(14 518 692)' fill='#D93829'/>",
      "<!-- Neck -->",
      "<rect x='404' y='355' width='92' height='105' rx='36' fill='url(#skin)'/>",
      "<!-- Head & Ears -->",
      "<circle cx='358' cy='285' r='22' fill='#9E6846'/>",
      "<circle cx='542' cy='285' r='22' fill='#9E6846'/>",
      "<rect x='362' y='168' width='176' height='226' rx='86' fill='url(#skin)'/>",
      "<!-- Wavy Textured Black Hair -->",
      "<path d='M348 238 C332 165 382 115 452 118 C525 112 568 162 552 238 C538 202 505 182 450 185 C398 182 365 205 348 238 Z' fill='#141419'/>",
      "<circle cx='395' cy='142' r='34' fill='#18181F'/>",
      "<circle cx='452' cy='132' r='38' fill='#141419'/>",
      "<circle cx='505' cy='146' r='32' fill='#18181F'/>",
      "<!-- Eyebrows & Expressive Eyes -->",
      "<path d='M388 248 Q414 236 436 246' stroke='#16161B' stroke-width='7' stroke-linecap='round' fill='none'/>",
      "<path d='M464 246 Q486 236 512 248' stroke='#16161B' stroke-width='7' stroke-linecap='round' fill='none'/>",
      "<ellipse cx='412' cy='266' rx='14' ry='8' fill='#16161B'/>",
      "<circle cx='415' cy='264' r='3' fill='#EFECE6'/>",
      "<ellipse cx='488' cy='266' rx='14' ry='8' fill='#16161B'/>",
      "<circle cx='491' cy='264' r='3' fill='#EFECE6'/>",
      "<!-- Nose -->",
      "<path d='M450 258 L442 304 Q450 312 458 304 Z' fill='#8C5636'/>",
      "<!-- Full Trimmed Beard & Mustache -->",
      "<path d='M364 292 C368 355 402 396 450 396 C498 396 532 355 536 292 C522 332 495 356 450 356 C405 356 378 332 364 292 Z' fill='#18181E'/>",
      "<path d='M406 322 Q450 306 494 322 Q450 336 406 322 Z' fill='#18181E'/>",
      "<path d='M422 332 Q450 344 478 332' stroke='#D99B78' stroke-width='5' stroke-linecap='round' fill='none'/>",
      "</svg>"
    ].join("");
    return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
  }

  if (portraitImg) {
    portraitImg.addEventListener('error', function () {
      if (!portraitImg.dataset.fallbackApplied) {
        portraitImg.dataset.fallbackApplied = 'true';
        portraitImg.src = createStudioPortraitDataURI();
      }
    });
  }

  if (fileInput && portraitImg) {
    fileInput.addEventListener('change', function (e) {
      var file = e.target.files && e.target.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function (ev) {
        portraitImg.src = ev.target.result;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      };
      reader.readAsDataURL(file);
    });
  }

  /* -------------------------------------------------------------------
     2. SCROLL-DRIVEN FRAMELESS CUTOUT ROTATION & TECH ARC PARALLAX
        - Floating Tech Stack Icons sit at top: 4% above "HARSH SINGH"
        - Giant "HARSH SINGH" text sits at top: 26%
        - Frameless cutout photo sits lower at top: 62%
        - At scroll = 0: Cutout is angled sideways (rotateY(-58deg)
          rotateZ(-3deg) scale(0.94)) with realistic silhouette drop-shadow.
        - On scroll: Smoothly rotates straight forward (rotateY(0deg)
          rotateZ(0deg) scale(1.06)).
     ------------------------------------------------------------------- */
  var heroTrack = document.getElementById('hero-track');
  var portraitRig = document.getElementById('hero-portrait-rig');
  var rimSheen = document.getElementById('portrait-rim-sheen');
  var wordTop = document.getElementById('hero-word-top');
  var wordBottom = document.getElementById('hero-word-bottom');
  var techNodes = document.querySelectorAll('.tech-float-node');

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function updateHeroScrollAnimation() {
    if (!heroTrack || !portraitRig) return;

    var rect = heroTrack.getBoundingClientRect();
    var scrollableDistance = heroTrack.offsetHeight - window.innerHeight;
    var rawProgress = scrollableDistance > 0 ? (-rect.top / scrollableDistance) : 0;
    var p = clamp(rawProgress, 0, 1);

    // Smooth cubic easing for the sideways-to-straight rotation
    var eased = easeOutCubic(p);

    // Interpolate 3D angles from sideways (-58deg Y, -3deg Z, 0.94 scale) -> straight (0deg Y, 0deg Z, 1.06 scale)
    var rotateY = -58 * (1 - eased);
    var rotateZ = -3 * (1 - eased);
    var scale = 0.94 + (0.12 * eased);

    portraitRig.style.transform = 'translate3d(-50%, -50%, 0) scale(' + scale.toFixed(3) + ')';
    window.__boyEase = eased;

    // Dynamic drop-shadow on the frameless cutout itself (shifts from side cast to centered glow)
    var shadowOffsetX = -26 * (1 - eased);
    portraitRig.style.filter =
      'drop-shadow(' + shadowOffsetX.toFixed(1) + 'px 30px 42px rgba(0, 0, 0, 0.95)) ' +
      'drop-shadow(0 0 34px rgba(200, 184, 154, ' + (0.20 + 0.14 * eased).toFixed(2) + '))';

    // Counter-pan the inner photo (20260912_145709.jpg) so your face turns straight into center
    if (portraitImg) {
      var imgShiftX = 6 * (1 - eased);
      var imgScale = 1.25 - (0.15 * eased);
      portraitImg.style.transform =
        'scale(' + imgScale.toFixed(3) + ') translateX(' + imgShiftX.toFixed(2) + '%)';
    }

    // Adjust rim sheen as the frameless cutout straightens
    if (rimSheen) {
      rimSheen.style.opacity = (0.95 - 0.3 * eased).toFixed(2);
    }

    // Subtle parallax on the floating tech stack icons above "HARSH SINGH"
    if (techNodes && techNodes.length) {
      for (var i = 0; i < techNodes.length; i++) {
        var node = techNodes[i];
        var depth = parseFloat(node.getAttribute('data-depth') || '1');
        var liftY = -28 * eased * depth;
        var spreadX = (i - 4) * 5 * eased;
        node.style.transform =
          'translate(calc(-50% + ' + spreadX.toFixed(1) + 'px), calc(-50% + ' + liftY.toFixed(1) + 'px))';
      }
    }

    // Subtle horizontal parallax on the upper "HARSH SINGH" background words
    if (wordTop && wordBottom) {
      var topShiftX = -32 * (1 - eased);
      var bottomShiftX = 32 * (1 - eased);
      wordTop.style.transform = 'translate3d(' + topShiftX.toFixed(1) + 'px, 0, 0)';
      wordBottom.style.transform = 'translate3d(' + bottomShiftX.toFixed(1) + 'px, 0, 0)';
    }
  }

  window.addEventListener('scroll', updateHeroScrollAnimation, { passive: true });
  window.addEventListener('resize', updateHeroScrollAnimation);
  updateHeroScrollAnimation();

  /* -------------------------------------------------------------------
     3. 4-STAGE INTRO OVERLAY SKIP & REPLAY CONTROLLER
     ------------------------------------------------------------------- */
  var overlay = document.getElementById('intro-overlay');
  var skipBtn = document.getElementById('skip-intro-btn');
  var replayBtn = document.getElementById('replay-intro-btn');
  var hideTimer = null;

  function hideIntro() {
    if (!overlay) return;
    if (window.__introSkip) window.__introSkip();
    overlay.classList.add('is-hidden');
    if (hideTimer) clearTimeout(hideTimer);
  }

  function playIntro() {
    if (!overlay) return;
    if (hideTimer) clearTimeout(hideTimer);
    window.scrollTo({ top: 0, behavior: 'auto' });
    updateHeroScrollAnimation();

    overlay.classList.add('is-hidden');
    var clone = overlay.cloneNode(true);
    overlay.parentNode.replaceChild(clone, overlay);
    overlay = clone;
    overlay.classList.remove('is-hidden');

    var newSkip = overlay.querySelector('#skip-intro-btn');
    if (newSkip) {
      newSkip.addEventListener('click', hideIntro);
    }
    hideTimer = setTimeout(hideIntro, 3350);
    if (window.__introStart) window.__introStart();
  }

  if (skipBtn) {
    skipBtn.addEventListener('click', hideIntro);
  }
  if (replayBtn) {
    replayBtn.addEventListener('click', playIntro);
  }

  hideTimer = setTimeout(hideIntro, 3350);
})();

(function () {
  var root = document.getElementById('cmdk'), q = document.getElementById('cmdk-q'), list = document.getElementById('cmdk-list');
  var openBtn = document.getElementById('cmdk-open'), toast = document.getElementById('cmdk-toast'), keyEl = document.getElementById('cmdk-key');
  keyEl.textContent = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? '⌘ K' : 'Ctrl K';
  function go(id) { var el = document.getElementById(id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  function link(u) { window.open(u, '_blank', 'noopener'); }
  function say(t) { toast.textContent = t; toast.hidden = false; setTimeout(function () { toast.hidden = true; }, 1800); }
  function copyEmail() {
    var m = 'harshcans@gmail.com';
    try { navigator.clipboard.writeText(m).then(function () { say('Email copied'); }, function () { location.href = 'mailto:' + m; }); }
    catch (e) { location.href = 'mailto:' + m; }
  }
  var items = [
    ['Navigate', 'Top of page', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); }],
    ['Navigate', 'About me', function () { go('about'); }],
    ['Navigate', 'Featured work', function () { go('work'); }],
    ['Navigate', 'Tech stack matrix', function () { go('stack'); }],
    ['Navigate', 'Creative lab & experiments', function () { go('lab'); }],
    ['Navigate', 'Contact & links', function () { go('contact'); }],
    ['Projects', 'Real-Time Chat Application', function () { link('https://github.com/harshcans/chat-application'); }],
    ['Projects', 'Educans', function () { link('https://educans.vercel.app/'); }],
    ['Projects', 'Amazon-v5', function () { link('https://amazon-v5.vercel.app'); }],
    ['Projects', 'LeetCode Progress Explorer', function () { link('https://leetcode-track-progress.vercel.app'); }],
    ['Projects', 'Event Management API', function () { link('https://github.com/harshcans/Event-Management'); }],
    ['Actions', 'Copy email', copyEmail],
    ['Actions', 'Open GitHub', function () { link('https://github.com/harshcans'); }],
    ['Actions', 'Open LinkedIn', function () { link('https://www.linkedin.com/in/harshcans'); }],
    ['Actions', 'Replay intro', function () { var b = document.getElementById('replay-intro-btn'); if (b) b.click(); }]
  ];
  var shown = [], sel = 0, last = null;
  function mark() {
    var els = list.querySelectorAll('[data-n]');
    for (var i = 0; i < els.length; i++) els[i].setAttribute('aria-selected', String(i === sel));
    if (els[sel] && els[sel].scrollIntoView) els[sel].scrollIntoView({ block: 'nearest' });
  }
  function render() {
    var t = q.value.trim().toLowerCase(), g = '', h = '';
    shown = items.filter(function (i) { return !t || (i[0] + ' ' + i[1]).toLowerCase().indexOf(t) > -1; });
    if (sel >= shown.length) sel = 0;
    if (!shown.length) { list.innerHTML = '<div class="cmdk-none">No matching command.</div>'; return; }
    shown.forEach(function (i, n) {
      if (i[0] !== g) { g = i[0]; h += '<div class="cmdk-gp">' + g.toUpperCase() + '</div>'; }
      h += '<div class="cmdk-it" role="option" data-n="' + n + '" aria-selected="' + (n === sel) + '">' + i[1] + '</div>';
    });
    list.innerHTML = h;
  }
  function open() { last = document.activeElement; root.hidden = false; q.value = ''; sel = 0; render(); q.focus(); }
  function close() { root.hidden = true; if (last && last.focus) last.focus(); }
  function run(n) { var it = shown[n]; if (!it) return; close(); setTimeout(it[2], 60); }
  openBtn.addEventListener('click', open);
  root.addEventListener('mousedown', function (e) { if (e.target === root) close(); });
  list.addEventListener('click', function (e) { var el = e.target.closest('[data-n]'); if (el) run(+el.getAttribute('data-n')); });
  list.addEventListener('mousemove', function (e) { var el = e.target.closest('[data-n]'); if (el && +el.getAttribute('data-n') !== sel) { sel = +el.getAttribute('data-n'); mark(); } });
  q.addEventListener('input', function () { sel = 0; render(); });
  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); root.hidden ? open() : close(); return; }
    if (root.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowDown') { e.preventDefault(); sel = Math.min(sel + 1, shown.length - 1); mark(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); sel = Math.max(sel - 1, 0); mark(); }
    else if (e.key === 'Enter') { e.preventDefault(); run(sel); }
    else if (e.key === 'Tab') { e.preventDefault(); q.focus(); }
  });
})();

/* Animated portrait: the real front + side artwork blended into a character that turns, breathes and leans toward the cursor; in the front pose the pupils follow the cursor and blink */
(function () {
  var canvas = document.getElementById('boy-canvas');
  if (!canvas || !canvas.getContext) return;
  var ctx = canvas.getContext('2d');
  var EYE = {"skin": "rgb(160,81,56)", "L": {"cx": 203.95, "cy": 228.44, "sx": 188, "sy": 212, "ss": 32, "mx": 152, "my": 196, "mw": 96, "mh": 66, "top": 213.0, "bot": 242.0, "shx": -3.95, "shy": -0.94}, "R": {"cx": 284.28, "cy": 215.11, "sx": 267, "sy": 198, "ss": 34, "mx": 242, "my": 180, "mw": 96, "mh": 66, "top": 199.0, "bot": 229.0, "shx": 6.22, "shy": -1.11}};
  var SRC = { front: 'data:image/webp;base64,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', side: 'data:image/webp;base64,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',
    irisL: 'data:image/png;base64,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', irisR: 'data:image/png;base64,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', maskL: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABCCAYAAACo/NMFAAACf0lEQVR4nO2aMW7CQBBFv6NI5hCh4hIcKx1dinTpuFVyCSpyCKicYr1hWMAYjOcP8J8UmSgK3v3PswbvVE3TQPB4YQ/g2ZEAMhJARgLISAAZCSAjAWQkgIwEkJEAMhJARgLISAAZCSAjAWRe2QO4ghrAW3s8xxbAb3sMyT0IsIFX7ev39lh1/F+DFP6yPW4QUEYVeEesBjAFMMN+4NdUQA5/CWAFYI0gIiIKKIOftb/3CbyLLVLwKwBfAH6QxFCJJODS4LuWn8yxyW2Qwv9CgGqIImACYA5ggdPB9wm8CzvRMNUQQUAO/6M9Toq/Dw2+xE44V8MngG8QKoH9PaAr/Aq3Dz+/b3n+BVLVucMUcCr8sYK32HNMkJa9GQ6rb3RYArrCZzBFqoI5hn/augiGgBpxws/nzGNyX4oYAuzVxr7y7bntUuRWBd4Cahyut8zwS6bYfet2wVtAniDlE0cHdinq+5jjJngKsFd/nmCkqz/j8SnsH08B+SlmtKu/xLUKvCvATizi1Q/sP+4eHU8BrqV9BZT7gJcA95vbQB7uHuBa1vcEqwIiL0XA8X2EUfASUG6O05+BHyGPyXXv2EuA3RyPSA5/i91umctYWRUQCVuNa+x2yFzG6tmWEm3ZKcezQdqiXMFxe9K7L6hpfypz9KYMvtwfXnsOxlPAFmmSufuhRv+quIWoruCXIHVIeG7K27aTcj9gCOe640pCBJ9hdEXYjfBz7YW3/AYdKvgMqy2lT7Dn+kD7vIdaEwdyKuQ+Tbpqzh2ZSyogVOiWexbwELA7454eCSAjAWQkgIwEkJEAMhJARgLISAAZCSAjAWQkgIwEkJEAMhJARgLISACZP9g1rFMR9jLzAAAAAElFTkSuQmCC', maskR: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABCCAYAAACo/NMFAAACpElEQVR4nO2aMU7zQBCFn38hJYdIqnAIqLgS3d9R0NFF4lKcgM5VOESoTOEdeVh2lzjB80Ywn4SWEMD2+zzr2LPdMAwIePxj78BfJwSQCQFkQgCZEEAmBJAJAWRCAJkQQCYEkAkBZEIAmRBAJgSQCQFkQgCZK/YOzGQFYJPGFu8A3tLoGu8CdOBd+v4+jV3lbwaM4e/TeIRjGZ3TluQKwBbADp8Dn1sBEv4eTmV4E5AHv0uvvwu8RS7jCcBLek3Hi4C5wdemH6F2UEeM4T8B6AEcQK4GDwLWAG4A/Ec9+O8Cb5Ef4DvG4Hs4qAa2AAn/IY3r7P1Lgi+hD1aq4RFECcz7gFb4HX4+fPm/te1fcp05G5aAWvhLBa/R29DT33bh7RZhCGiFb4mWsEtf+RS4ONYCVvARfs4WYxWYT0XWAjaYDtRD+LJtOTHMpyJGBWzgI3yhNBWZVQHjGuAh9BpbjDeCZlUQj6NH9FRkWgUh4CtSBRuLjYWACV0Fpzxx/RFCQBmz61QIKGP2gIwhgP74tYLsl2k701pAfnAeZRwwddAWx1qAbg96Qk6EI8Y+QY9fXgEu2oEJPfVIt+xgtXHGNSBvjDOnoUGNB0wdMrM2JUOATENmZ1kFfeb3AF7TaFqdjHVBcsA9pgdzA2w+e+fVVmrSm8JamCXlvgJwm8YlJLSmNxc9YWZTfg3gDsAzgGv183MlnHIg7tYIMZcm6o98ukcgQZ4qohW8vu9wuWSRvTZUpiLg65qglohS6KWbPB34UPgdOux1QcDlyxH1Qqs9prDlPVeB53gQIMwRUVp862Kp4Vw8CRBqK6MFl3P5uXgUILQaI+6nllPxLOBPEA0ZMiGATAggEwLIhAAyIYBMCCATAsiEADIhgEwIIBMCyIQAMiGAzAdXvNdRLcPM1AAAAABJRU5ErkJggg==' };
  var IM = {}, loaded = 0; window.__boyAssets = { IM: IM, EYE: EYE };
  Object.keys(SRC).forEach(function (k) { var i = new Image(); i.onload = function () { loaded++; }; i.src = SRC[k]; IM[k] = i; });
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var t0 = performance.now(), introT = -1, wasHidden = false, px = 0, mx = innerWidth / 2, my = innerHeight / 2, sx = 0, lean = 0, gzx = 0, gzy = 0;
  var run = true, running = false, cw = 0, ch = 0, nextBlink = 4, blinkT = -9;
  var fcv = document.createElement('canvas'), fx = fcv.getContext('2d'), tc = { L: document.createElement('canvas'), R: document.createElement('canvas') };
  function ss(a, b, x) { x = Math.min(Math.max((x - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); }
  window.addEventListener('pointermove', function (e) { px = e.clientX / innerWidth * 2 - 1; mx = e.clientX; my = e.clientY; });
  function size() {
    var w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    var d = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * d); canvas.height = Math.round(h * d); cw = canvas.width; ch = canvas.height;
  }
  window.addEventListener('resize', size); size();
  function drawEye(k, ox, oy, blink) {
    var d = EYE[k], kx = cw / 560, ky = ch / 1120, tw = Math.max(1, Math.ceil(d.mw * kx)), th = Math.max(1, Math.ceil(d.mh * ky)), c = tc[k], tx = c.getContext('2d');
    if (c.width !== tw || c.height !== th) { c.width = tw; c.height = th; }
    tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, tw, th);
    tx.drawImage(IM['iris' + k], (d.sx - d.mx + ox) * kx, (d.sy - d.my + oy) * ky, d.ss * kx, d.ss * ky);
    if (blink > 0.01) {
      var top = (d.top - d.my) * ky, bot = (d.bot - d.my) * ky, h = bot - top;
      tx.fillStyle = EYE.skin; tx.fillRect(0, top - 3 * ky, tw, h * 0.6 * blink + 3 * ky); tx.fillRect(0, bot - h * 0.4 * blink, tw, h * 0.4 * blink + 3 * ky);
      tx.fillStyle = 'rgba(58,30,22,.9)'; tx.fillRect(0, top + h * 0.6 * blink - ky, tw, 2 * ky);
    }
    tx.globalCompositeOperation = 'destination-in'; tx.drawImage(IM['mask' + k], 0, 0, tw, th);
    fx.drawImage(c, d.mx * kx, d.my * ky);
  }
  function renderFront(lg, blink) {
    if (fcv.width !== cw || fcv.height !== ch) { fcv.width = cw; fcv.height = ch; }
    fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, cw, ch); fx.drawImage(IM.front, 0, 0, cw, ch);
    drawEye('L', lg * (EYE.L.shx + gzx), lg * (EYE.L.shy + gzy), blink); drawEye('R', lg * (EYE.R.shx + gzx), lg * (EYE.R.shy + gzy), blink);
    return fcv;
  }
  function layer(img, alpha, flip, scaleX) {
    if (alpha <= 0.003) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.scale(scaleX * (flip ? -1 : 1), 1);
    ctx.drawImage(img, -cw / 2, -ch, cw, ch); ctx.restore();
  }
  function frame() {
    if (loaded < 6) return; if (!cw) size(); if (!cw) return;
    var t = (performance.now() - t0) / 1000, e = window.__boyEase || 0;
    var ov = document.getElementById('intro-overlay'), hid = !ov || ov.classList.contains('is-hidden');
    if (hid && !wasHidden) introT = t; wasHidden = hid;
    var intro = 0;
    if (introT >= 0 && !rm) { var k = Math.min((t - introT) / 2.8, 1); intro = -180 * Math.pow(1 - k, 3); }
    var sway = rm ? 0 : Math.sin(t * 0.7) * (10 * (1 - e) + 4 * e);
    sx += (px * 10 * e - sx) * 0.06; lean += (px * 0.03 * e - lean) * 0.06;
    var th = Math.max(-90, Math.min(90, 90 * (1 - e) + sway + intro + (rm ? 0 : sx)));
    var a = Math.abs(th), pa = ss(36, 68, a), breath = rm ? 0 : Math.sin(t * 1.8) * 0.005;
    var rc = canvas.getBoundingClientRect(), hx = rc.left + rc.width * ((EYE.L.cx + EYE.R.cx) / 2 / 560), hy = rc.top + rc.height * (EYE.L.cy / 1120);
    gzx += (Math.tanh((mx - hx) / (innerWidth * 0.32)) * 6 - gzx) * 0.14; gzy += (Math.tanh((my - hy) / (innerHeight * 0.32)) * 1.8 - gzy) * 0.14;
    var lg = rm ? 0 : ss(0.6, 0.95, e) * (1 - pa);
    if (!rm && t >= nextBlink) { blinkT = t; nextBlink = t + 2.6 + Math.random() * 3.6; }
    var bd = t - blinkT, blink = (!rm && bd >= 0 && bd < 0.22) ? Math.sin(Math.PI * bd / 0.22) : 0;
    ctx.clearRect(0, 0, cw, ch); ctx.save();
    ctx.translate(cw / 2, ch); ctx.scale(1, 1 + breath); if (!rm) ctx.rotate(lean);
    ctx.globalCompositeOperation = 'lighter';
    layer(1 - pa > 0.003 ? renderFront(lg, blink * (1 - pa)) : IM.front, 1 - pa, false, 1 - 0.12 * ss(0, 66, a));
    layer(IM.side, pa, th < 0, 0.88 + 0.12 * ss(30, 90, a));
    ctx.restore();
  }
  function tick() { if (!run) { running = false; return; } requestAnimationFrame(tick); frame(); }
  function start() { if (!running) { running = true; tick(); } }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { run = en[0].isIntersecting; if (run) start(); }).observe(document.getElementById('hero-track'));
  }
  start();
})();

/* Scroll progress, scroll reveal, cursor spotlight */
(function () {
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.appendChild(bar);
  function prog() { var h = document.documentElement.scrollHeight - innerHeight; bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(scrollY / h, 1) : 0) + ')'; }
  addEventListener('scroll', prog, { passive: true }); prog();
  document.addEventListener('pointermove', function (e) {
    var el = e.target.closest && e.target.closest('.project-row,.stack-column');
    if (el) { var r = el.getBoundingClientRect(); el.style.setProperty('--mx', (e.clientX - r.left) + 'px'); el.style.setProperty('--my', (e.clientY - r.top) + 'px'); }
  }, { passive: true });
  if (rm) return;
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (!x.isIntersecting) return;
        var el = x.target; el.classList.add('in'); io.unobserve(el);
        setTimeout(function () { el.classList.remove('reveal', 'in'); }, 1100);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    document.querySelectorAll('.section-header,.project-row,.stack-column,.more-work-banner,.footer-cta-grid,.stack-secondary-bar').forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }
})();

/* Homepage-only background music: an original generative ambient score (Web Audio), so nothing is copyrighted */
(function () {
  var AC = window.AudioContext || window.webkitAudioContext;
  var root = document.getElementById('music'), btn = document.getElementById('music-toggle'), nextBtn = document.getElementById('music-next'),
      vol = document.getElementById('music-vol'), title = document.getElementById('music-title'), sub = document.getElementById('music-sub'),
      bars = root.querySelectorAll('.music-eq i'), track = document.getElementById('hero-track');
  window.__musicShow = function () { root.classList.add('show'); var d = document.getElementById('dock'); if (d) d.classList.add('show'); };
  setTimeout(window.__musicShow, 7000);
  if (!AC) { root.style.display = 'none'; return; }
  var P = [
    { n: 'Obsidian Drift', bpm: 62, cut: 1500, den: 0.5, type: 'sine', ch: [{ b: 45, p: [57, 60, 64, 67] }, { b: 41, p: [53, 57, 60, 64] }, { b: 48, p: [55, 59, 60, 64] }, { b: 43, p: [55, 59, 62, 64] }] },
    { n: 'Champagne Hours', bpm: 72, cut: 2300, den: 0.62, type: 'triangle', ch: [{ b: 38, p: [54, 57, 61, 64] }, { b: 47, p: [54, 57, 62, 66] }, { b: 43, p: [55, 59, 62, 66] }, { b: 45, p: [57, 61, 64, 66] }] },
    { n: 'Midnight Showroom', bpm: 56, cut: 1000, den: 0.4, type: 'sine', ch: [{ b: 38, p: [53, 57, 60, 64] }, { b: 46, p: [53, 58, 62, 65] }, { b: 43, p: [55, 58, 62, 65] }, { b: 45, p: [55, 57, 61, 64] }] }
  ];
  var pi = 0, ctx, master, bus, dl, an, data, playing = false, armed = true, off = false, step = 0, nextT = 0, timer = 0, f = 1, level = 0.6, raf = 0;
  try { off = localStorage.getItem('hs-music') === 'off'; } catch (e) {}
  if (off) { root.classList.remove('arm'); sub.textContent = 'Paused'; armed = false; }
  function hz(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function build() {
    if (ctx) return; ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0;
    var comp = ctx.createDynamicsCompressor(); an = ctx.createAnalyser(); an.fftSize = 64; data = new Uint8Array(an.frequencyBinCount);
    master.connect(comp); comp.connect(an); an.connect(ctx.destination);
    var n = ctx.sampleRate * 3.4, ir = ctx.createBuffer(2, n, ctx.sampleRate);
    for (var c = 0; c < 2; c++) { var d = ir.getChannelData(c); for (var i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 2.8); }
    var rv = ctx.createConvolver(); rv.buffer = ir; var rg = ctx.createGain(); rg.gain.value = 0.6; rv.connect(rg); rg.connect(master);
    bus = ctx.createGain(); var dry = ctx.createGain(); dry.gain.value = 0.75; bus.connect(dry); dry.connect(master); bus.connect(rv);
    dl = ctx.createDelay(1.5); dl.delayTime.value = 0.46; var fb = ctx.createGain(); fb.gain.value = 0.36; dl.connect(fb); fb.connect(dl); dl.connect(rv); dl.connect(dry);
  }
  function pad(t, notes, dur, cut) {
    notes.forEach(function (m) {
      [-6, 6].forEach(function (dt) {
        var o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.value = hz(m); o.detune.value = dt; lp.type = 'lowpass'; lp.frequency.value = cut; lp.Q.value = 0.5;
        g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.02, t + 1.5); g.gain.setValueAtTime(0.02, t + dur - 0.3); g.gain.linearRampToValueAtTime(0.0001, t + dur + 2.4);
        o.connect(lp); lp.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 2.5);
      });
    });
  }
  function bass(t, m, dur) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = 'sine'; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.5); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.8);
    o.connect(g); g.connect(bus); o.start(t); o.stop(t + dur + 0.9);
  }
  function bell(t, m, type) {
    var o = ctx.createOscillator(), g = ctx.createGain(); o.type = type; o.frequency.value = hz(m);
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.045, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0008, t + 1.8);
    o.connect(g); g.connect(bus); g.connect(dl); o.start(t); o.stop(t + 1.9);
  }
  function sched() {
    if (!playing || f < 0.02) return;
    var p = P[pi], h = 60 / p.bpm / 2;
    if (nextT < ctx.currentTime) { nextT = ctx.currentTime + 0.05; step += (8 - step % 8) % 8; }
    while (nextT < ctx.currentTime + 0.7) {
      var ch = p.ch[((step / 8) | 0) % p.ch.length];
      if (step % 8 === 0) { pad(nextT, ch.p, 8 * h, p.cut); bass(nextT, ch.b, 8 * h); }
      if (Math.random() < p.den) bell(nextT + Math.random() * 0.03, ch.p[(Math.random() * ch.p.length) | 0] + (Math.random() < 0.35 ? 24 : 12), p.type);
      step++; nextT += h;
    }
  }
  function apply() { if (ctx) master.gain.setTargetAtTime((playing ? level * 0.9 : 0) * f, ctx.currentTime, 0.5); }
  function ui() {
    btn.setAttribute('aria-pressed', String(playing)); btn.setAttribute('aria-label', playing ? 'Pause music' : 'Play music');
    root.classList.toggle('on', playing); root.classList.toggle('arm', !playing && armed && !off);
    sub.textContent = playing ? 'Original · copyright-free' : (armed && !off ? 'Tap anywhere to start' : 'Paused');
    title.textContent = P[pi].n;
  }
  function meter() {
    if (raf) return;
    (function r() {
      if (!playing) { raf = 0; for (var i = 0; i < bars.length; i++) bars[i].style.transform = 'scaleY(.2)'; return; }
      raf = requestAnimationFrame(r); an.getByteFrequencyData(data);
      for (var i = 0; i < bars.length; i++) bars[i].style.transform = 'scaleY(' + (0.2 + data[1 + i * 2] / 255 * 1.1).toFixed(2) + ')';
    })();
  }
  function play() {
    build(); if (ctx.resume) ctx.resume(); playing = true; armed = false; off = false;
    try { localStorage.setItem('hs-music', 'on'); } catch (e) {}
    if (!timer) timer = setInterval(sched, 120);
    sched(); apply(); ui(); meter();
  }
  function pause(user) {
    playing = false; apply(); if (timer) { clearInterval(timer); timer = 0; }
    if (user) { off = true; try { localStorage.setItem('hs-music', 'off'); } catch (e) {} }
    ui();
  }
  btn.addEventListener('click', function () { playing ? pause(true) : play(); });
  nextBtn.addEventListener('click', function () { pi = (pi + 1) % P.length; step = 0; nextT = 0; ui(); if (!playing) play(); });
  vol.addEventListener('input', function () { level = vol.value / 100; apply(); });
  function gesture(e) {
    if (root.contains(e.target)) return;
    removeEventListener('click', gesture, true); removeEventListener('keydown', gesture, true); removeEventListener('touchend', gesture, true);
    if (armed && !off) play();
  }
  ['click', 'keydown', 'touchend'].forEach(function (ev) { addEventListener(ev, gesture, true); });
  function onScroll() {
    var vh = innerHeight, end = track.offsetTop + track.offsetHeight - vh;
    f = Math.max(0, Math.min(1, (end - 0.1 * vh - scrollY) / (0.5 * vh)));
    root.style.setProperty('--mf', Math.min(1, f * 1.6).toFixed(2)); root.style.pointerEvents = f < 0.3 ? 'none' : '';
    apply();
  }
  addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll); onScroll();
  document.addEventListener('visibilitychange', function () { if (!ctx) return; if (document.hidden) ctx.suspend(); else if (playing) ctx.resume(); });
  ui();
})();

/* Code-built intro: letters decode out of code symbols; also cleans up on skip and reveals the music player */
(function () {
  var G = '{}()[]<>/\\;:=+-*#$%&01~?'.split(''), tm = [], iv = [];
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function clearAll() { tm.forEach(clearTimeout); iv.forEach(clearInterval); tm = []; iv = []; }
  function decode(el, t0, t1) {
    tm.push(setTimeout(function () {
      var final = el.textContent; el.style.display = 'inline-block'; el.style.width = el.offsetWidth + 'px'; el.style.textAlign = 'center';
      el.classList.add('scr');
      var i = setInterval(function () { el.textContent = G[(Math.random() * G.length) | 0]; }, 55); iv.push(i);
      tm.push(setTimeout(function () {
        clearInterval(i); el.textContent = final; el.classList.remove('scr');
        el.style.textShadow = '0 0 40px rgba(200,184,154,.95)'; el.style.color = '#fff';
        tm.push(setTimeout(function () { el.style.textShadow = ''; el.style.color = ''; }, 80));
      }, t1 - t0));
    }, t0));
  }
  function start() {
    clearAll(); if (rm) return;
    var ov = document.getElementById('intro-overlay'); if (!ov) return;
    var h = ov.querySelector('.intro-first-h'), cs = ov.querySelectorAll('.intro-char');
    if (h) decode(h, 130, 600);
    for (var i = 0; i < cs.length; i++) decode(cs[i], 500 + 70 * i, 1000 + 70 * i);
  }
  window.__introStart = start;
  window.__introSkip = function () { clearAll(); if (window.__musicShow) window.__musicShow(); };
  start();
})();

/* Rotating role text under the name */
(function () {
  var el = document.getElementById('hero-role-text'); if (!el) return;
  var R = ['Full-Stack Developer', 'Frontend Developer', 'Backend Developer', 'React & Next.js Builder', 'Real-Time Systems Developer', 'API Designer'];
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { var k = 0; setInterval(function () { k = (k + 1) % R.length; el.textContent = R[k]; }, 2600); return; }
  var i = 0, j = R[0].length, dir = -1;
  function tick() {
    if (dir < 0) {
      j--; el.textContent = R[i].slice(0, j);
      if (j <= 0) { dir = 1; i = (i + 1) % R.length; return setTimeout(tick, 320); }
      return setTimeout(tick, 32);
    }
    j++; el.textContent = R[i].slice(0, j);
    if (j >= R[i].length) { dir = -1; return setTimeout(tick, 1900); }
    setTimeout(tick, 62);
  }
  setTimeout(tick, 3400);
})();

/* Floating dock: smooth-scroll links with the current section highlighted */
(function () {
  var dock = document.getElementById('dock'), links = dock.querySelectorAll('.dock-i');
  var T = { work: document.getElementById('work'), stack: document.getElementById('stack'), lab: document.getElementById('lab'), contact: document.getElementById('contact') };
  function go(k) { if (k === 'top') window.scrollTo({ top: 0, behavior: 'smooth' }); else if (T[k]) T[k].scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  links.forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); go(a.getAttribute('data-t')); }); });
  var dk = document.getElementById('dock-k'), ck = document.getElementById('cmdk-key');
  if (ck) document.getElementById('dock-k-key').textContent = ck.textContent;
  dk.addEventListener('click', function () { var o = document.getElementById('cmdk-open'); if (o) o.click(); });
  function upd() {
    var y = innerHeight * 0.4, act = 'top';
    ['work', 'stack', 'lab', 'contact'].forEach(function (k) { if (T[k] && T[k].getBoundingClientRect().top <= y) act = k; });
    links.forEach(function (a) { var on = a.getAttribute('data-t') === act; a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current'); });
  }
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
})();

/* Hover effect on the big name: letters lift and lean toward the cursor, glow, and the outline fills; the cursor becomes a star ring */
(function () {
  if (!window.matchMedia || !matchMedia('(hover: hover)').matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var words = document.querySelectorAll('.hero-giant-word'); if (!words.length) return;
  var L = [], px = -999, py = -999, near = false, raf = 0, html = document.documentElement;
  words.forEach(function (w) {
    var t = w.textContent.trim(); w.textContent = ''; w.classList.add('split');
    t.split('').forEach(function (ch) { var el = document.createElement('span'); el.className = 'hl'; el.textContent = ch; w.appendChild(el); L.push({ el: el, ch: ch, x: 0, y: 0, r: 0, s: 1, f: 0 }); });
  });
  function inside() {
    var ov = document.getElementById('intro-overlay'); if (ov && !ov.classList.contains('is-hidden')) return false;
    var cm = document.getElementById('cmdk'); if (cm && !cm.hidden) return false;
    for (var i = 0; i < words.length; i++) {
      var c = words[i].children, a = c[0].getBoundingClientRect(), b = c[c.length - 1].getBoundingClientRect();
      if (px >= a.left - 10 && px <= b.right + 10 && py >= Math.min(a.top, b.top) - 6 && py <= Math.max(a.bottom, b.bottom) + 6) return true;
    }
    return false;
  }
  function frame() {
    raf = requestAnimationFrame(frame); var busy = false;
    L.forEach(function (o) {
      var r = o.el.getBoundingClientRect(), cx = r.left + r.width / 2 - o.x, cy = r.top + r.height / 2 - o.y;
      var dx = px - cx, dy = py - cy, d = Math.sqrt(dx * dx + dy * dy), R = Math.max(170, r.height * 1.1), f = near ? Math.max(0, 1 - d / R) : 0;
      f = f * f * (3 - 2 * f);
      o.x += (dx * 0.1 * f - o.x) * 0.2; o.y += (-r.height * 0.14 * f - o.y) * 0.2; o.r += ((dx / R) * 7 * f - o.r) * 0.2; o.s += (1 + 0.16 * f - o.s) * 0.2; o.f += (f - o.f) * 0.2;
      var rest = Math.abs(o.x) < 0.05 && Math.abs(o.y) < 0.05 && Math.abs(o.s - 1) < 0.001 && o.f < 0.01;
      if (rest && !near) { o.el.style.transform = ''; o.el.style.textShadow = ''; o.el.style.color = ''; return; }
      busy = true;
      o.el.style.transform = 'translate3d(' + o.x.toFixed(2) + 'px,' + o.y.toFixed(2) + 'px,0) rotate(' + o.r.toFixed(2) + 'deg) scale(' + o.s.toFixed(3) + ')';
      o.el.style.textShadow = o.f > 0.03 ? '0 0 ' + (o.f * 34).toFixed(0) + 'px rgba(200,184,154,' + (o.f * 0.85).toFixed(2) + ')' : '';
      o.el.style.color = (o.f > 0.03 && o.el.parentNode.classList.contains('word-bottom')) ? 'rgba(200,184,154,' + (o.f * 0.9).toFixed(2) + ')' : '';
    });
    if (!busy && !near) { cancelAnimationFrame(raf); raf = 0; }
  }
  function update() {
    var n = inside();
    if (n !== near) { near = n; html.classList.toggle('name-hover', n); }
    if (near && !raf) raf = requestAnimationFrame(frame);
  }
  addEventListener('pointermove', function (e) { if (e.pointerType === 'touch') return; px = e.clientX; py = e.clientY; update(); }, { passive: true });
  addEventListener('scroll', function () { if (px > -999) update(); }, { passive: true });
  document.documentElement.addEventListener('pointerleave', function () { px = py = -999; update(); });
})();

/* Intro page: headline letters rise in and the paragraph fades up whenever the page comes into view */
(function () {
  var sec = document.getElementById('about'); if (!sec) return;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches, idx = 0, running = false;
  sec.querySelectorAll('.ab-line').forEach(function (el) {
    var words = el.getAttribute('data-t').split(' '); el.textContent = '';
    words.forEach(function (w, wi) {
      var wd = document.createElement('span'); wd.className = 'ab-wd';
      w.split('').forEach(function (ch) { var c = document.createElement('span'); c.className = 'ab-ch'; c.style.setProperty('--i', idx++); c.textContent = ch; wd.appendChild(c); });
      el.appendChild(wd);
      if (wi < words.length - 1) { var sp = document.createElement('span'); sp.className = 'ab-sp'; sp.textContent = ' '; el.appendChild(sp); }
    });
  });
  if (rm || !('IntersectionObserver' in window)) { sec.classList.add('in'); return; }
  function play() { if (running) return; running = true; sec.classList.add('in'); }
  function reset() { running = false; sec.classList.remove('in'); }
  function check() { var r = sec.getBoundingClientRect(), vh = innerHeight; if (!running && r.top < vh * 0.55 && r.bottom > vh * 0.25) play(); else if (running && (r.bottom < 0 || r.top > vh)) reset(); }
  addEventListener('scroll', check, { passive: true }); addEventListener('resize', check); check();
  new IntersectionObserver(check, { threshold: [0, 0.05, 0.1, 0.2, 0.3, 0.4] }).observe(sec);
})();

/* Intro page illustration: walks in from the right while turning from side view to front, then breathes, blinks, leans toward the cursor and follows it with his eyes. Replays whenever the intro page re-enters view. */
(function () {
  var cv = document.getElementById('ab-boy'), sec = document.getElementById('about'), A = window.__boyAssets;
  if (!cv || !sec || !A) return;
  var ctx = cv.getContext('2d'), IM = A.IM, EYE = A.EYE, rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fcv = document.createElement('canvas'), fx = fcv.getContext('2d'), tc = { L: document.createElement('canvas'), R: document.createElement('canvas') };
  var cw = 0, ch = 0, iw = 0, mx = innerWidth / 2, my = innerHeight / 2, px = 0, lean = 0, gzx = 0, gzy = 0, wasIn = false, tIn = 0, nextBlink = 4, blinkT = -9, run = false, raf = 0;
  function ss(a, b, x) { x = Math.min(Math.max((x - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); }
  function ready() { return ['front', 'side', 'irisL', 'irisR', 'maskL', 'maskR'].every(function (k) { return IM[k] && IM[k].complete && IM[k].naturalWidth > 0; }); }
  function size() { var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; var d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(w * d); cv.height = Math.round(h * d); cw = cv.width; ch = cv.height; iw = Math.round(ch / 2); }
  window.addEventListener('resize', size); size();
  window.addEventListener('pointermove', function (e) { px = e.clientX / innerWidth * 2 - 1; mx = e.clientX; my = e.clientY; });
  function drawEye(k, ox, oy, blink) {
    var d = EYE[k], kx = iw / 560, ky = ch / 1120, tw = Math.max(1, Math.ceil(d.mw * kx)), th = Math.max(1, Math.ceil(d.mh * ky)), c = tc[k], tx = c.getContext('2d');
    if (c.width !== tw || c.height !== th) { c.width = tw; c.height = th; }
    tx.globalCompositeOperation = 'source-over'; tx.clearRect(0, 0, tw, th);
    tx.drawImage(IM['iris' + k], (d.sx - d.mx + ox) * kx, (d.sy - d.my + oy) * ky, d.ss * kx, d.ss * ky);
    if (blink > 0.01) {
      var top = (d.top - d.my) * ky, bot = (d.bot - d.my) * ky, h = bot - top;
      tx.fillStyle = EYE.skin; tx.fillRect(0, top - 3 * ky, tw, h * 0.6 * blink + 3 * ky); tx.fillRect(0, bot - h * 0.4 * blink, tw, h * 0.4 * blink + 3 * ky);
      tx.fillStyle = 'rgba(58,30,22,.9)'; tx.fillRect(0, top + h * 0.6 * blink - ky, tw, 2 * ky);
    }
    tx.globalCompositeOperation = 'destination-in'; tx.drawImage(IM['mask' + k], 0, 0, tw, th);
    fx.drawImage(c, d.mx * kx, d.my * ky);
  }
  function renderFront(lg, blink) {
    if (fcv.width !== iw || fcv.height !== ch) { fcv.width = iw; fcv.height = ch; }
    fx.globalCompositeOperation = 'source-over'; fx.clearRect(0, 0, iw, ch); fx.drawImage(IM.front, 0, 0, iw, ch);
    drawEye('L', lg * (EYE.L.shx + gzx), lg * (EYE.L.shy + gzy), blink); drawEye('R', lg * (EYE.R.shx + gzx), lg * (EYE.R.shy + gzy), blink);
    return fcv;
  }
  function layer(img, alpha, flip, scaleX) {
    if (alpha <= 0.003) return;
    ctx.save(); ctx.globalAlpha = alpha; ctx.scale(scaleX * (flip ? -1 : 1), 1); ctx.drawImage(img, -iw / 2, -ch, iw, ch); ctx.restore();
  }
  function frame(now) {
    if (!ready()) return; if (!cw) size(); if (!cw) return;
    var inn = sec.classList.contains('in'), t = now / 1000;
    if (inn && !wasIn) { tIn = t; nextBlink = t + 3.2; blinkT = -9; gzx = gzy = 0; } wasIn = inn;
    ctx.clearRect(0, 0, cw, ch); if (!inn) return;
    var u = t - tIn, p = rm ? 1 : Math.min(Math.max((u - 0.25) / 1.7, 0), 1), ep = 1 - Math.pow(1 - p, 3);
    var th = -90 * (1 - ep), a = Math.abs(th), pa = ss(36, 68, a), fade = rm ? 1 : Math.min(u / 0.5, 1);
    var bob = rm ? 0 : Math.abs(Math.sin(u * 11)) * (1 - ep) * ch * 0.012, breath = rm ? 0 : Math.sin(t * 1.8) * 0.005;
    lean += (px * 0.03 * ss(0.8, 1, ep) - lean) * 0.06;
    var rc = cv.getBoundingClientRect(), hx = rc.left + rc.width / 2 + (((EYE.L.cx + EYE.R.cx) / 2 - 280) / 560) * (rc.height / 2), hy = rc.top + rc.height * (EYE.L.cy / 1120);
    gzx += (Math.tanh((mx - hx) / (innerWidth * 0.32)) * 6 - gzx) * 0.14; gzy += (Math.tanh((my - hy) / (innerHeight * 0.32)) * 1.8 - gzy) * 0.14;
    var lg = rm ? 0 : ss(0.85, 1, ep) * (1 - pa);
    if (!rm && t >= nextBlink) { blinkT = t; nextBlink = t + 2.6 + Math.random() * 3.6; }
    var bd = t - blinkT, blink = (!rm && bd >= 0 && bd < 0.22) ? Math.sin(Math.PI * bd / 0.22) : 0;
    ctx.save(); ctx.translate(cw / 2 + (rm ? 0 : (1 - ep) * (cw / 2 + iw / 2)), ch - bob); ctx.scale(1, 1 + breath); if (!rm) ctx.rotate(lean);
    ctx.globalCompositeOperation = 'lighter';
    layer(1 - pa > 0.003 ? renderFront(lg, blink * (1 - pa)) : IM.front, (1 - pa) * fade, false, 1 - 0.12 * ss(0, 66, a));
    layer(IM.side, pa * fade, th < 0, 0.88 + 0.12 * ss(30, 90, a));
    ctx.restore();
  }
  function loop(now) { if (!run) { raf = 0; return; } raf = requestAnimationFrame(loop); frame(now); }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { run = en[0].isIntersecting; if (run && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.01 }).observe(sec);
  } else { run = true; raf = requestAnimationFrame(loop); }
})();

/* Project Showroom: Single Spotlight on Left (other names hidden, revealed on scroll or left/right), Right-aligned header, live simulator and folder structure architecture */
(function () {
  var sec = document.getElementById('work'); if (!sec) return;
  var track = sec.querySelector('.pj-track');
  var fill = sec.querySelector('.pj-fill'), cnt = sec.querySelector('.pj-cnt'), prog = sec.querySelector('.pj-prog');
  var urlDisplay = document.getElementById('pj-url-display');
  var tagsList = document.getElementById('pj-tags-list');
  var linksList = document.getElementById('pj-links-list');
  var filterBtns = [].slice.call(sec.querySelectorAll('.pj-filter-btn'));
  var modeBtns = [].slice.call(sec.querySelectorAll('.pj-mode-btn'));
  
  // Spotlight elements
  var spotNum = document.getElementById('pj-spot-num');
  var spotBadge = document.getElementById('pj-spot-badge');
  var spotTitle = document.getElementById('pj-spot-title');
  var spotDesc = document.getElementById('pj-spot-desc');
  var spotMetrics = document.getElementById('pj-spot-metrics');
  var btnPrev = document.getElementById('pj-nav-prev');
  var btnNext = document.getElementById('pj-nav-next');
  var dotPips = [].slice.call(sec.querySelectorAll('.pj-dot-pip'));
  
  if (!track) return;

  var projectData = [
    {
      num: '01',
      idx: '01 / 05',
      title: 'Real-Time Chat Application',
      category: 'fullstack',
      badge: 'Socket.IO & JWT',
      desc: 'High-concurrency instant messaging system built with custom socket rooms, heartbeat monitoring, and JWT authentication.',
      metrics: [
        { val: '<50ms', lbl: 'Latency' },
        { val: '2,500+', lbl: 'Sockets' },
        { val: '100%', lbl: 'JWT Auth' }
      ],
      url: 'https://chat.harshcans.dev/room/dev-squad',
      tags: ['Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT Auth'],
      links: [
        { text: 'Source Code ↗', href: 'https://github.com/harshcans/chat-application', cls: 'pj-btn-code' }
      ]
    },
    {
      num: '02',
      idx: '02 / 05',
      title: 'Educans',
      category: 'frontend',
      badge: 'OCR & PDF.js',
      desc: 'Interactive study resource platform with in-browser PDF rendering and client-side optical character recognition via Tesseract.js.',
      metrics: [
        { val: '98.7%', lbl: 'OCR Accuracy' },
        { val: '300 DPI', lbl: 'Scan Res' },
        { val: 'Zero', lbl: 'Server Lag' }
      ],
      url: 'https://educans.vercel.app/reader?doc=lecture_04.pdf',
      tags: ['React', 'pdf.js', 'Tesseract.js', 'Firebase', 'Supabase'],
      links: [
        { text: 'Live Demo ↗', href: 'https://educans.vercel.app/', cls: 'pj-btn-live' },
        { text: 'GitHub ↗', href: 'https://github.com/harshcans/educans', cls: 'pj-btn-code' }
      ]
    },
    {
      num: '03',
      idx: '03 / 05',
      title: 'Amazon-v5',
      category: 'fullstack',
      badge: 'Next.js 14 & Stripe',
      desc: 'Full-stack production e-commerce store with server-side rendering, OAuth authentication, and 1-click Stripe payments.',
      metrics: [
        { val: '1-Click', lbl: 'Checkout' },
        { val: '100%', lbl: 'PCI Secure' },
        { val: 'SSR', lbl: 'App Router' }
      ],
      url: 'https://amazon-v5.vercel.app/products/sony-wh1000xm5',
      tags: ['Next.js 14', 'React', 'Tailwind CSS', 'Firebase', 'Stripe'],
      links: [
        { text: 'Live Store ↗', href: 'https://amazon-v5.vercel.app', cls: 'pj-btn-live' },
        { text: 'GitHub ↗', href: 'https://github.com/harshcans/Amazon-v5', cls: 'pj-btn-code' }
      ]
    },
    {
      num: '04',
      idx: '04 / 05',
      title: 'LeetCode Progress Explorer',
      category: 'frontend',
      badge: 'DSA Analytics',
      desc: 'Real-time competitive programming analytics dashboard featuring animated SVG completion gauges and head-to-head rival delta comparisons.',
      metrics: [
        { val: '482', lbl: 'Solved' },
        { val: '42 Days', lbl: 'Streak' },
        { val: '73.8%', lbl: 'Acceptance' }
      ],
      url: 'https://leetcode-explorer.vercel.app/u/harshcans',
      tags: ['React', 'Vite', 'Tailwind CSS', 'alfa-leetcode-api', 'Chart.js'],
      links: [
        { text: 'Live Explorer ↗', href: 'https://leetcode-track-progress.vercel.app', cls: 'pj-btn-live' },
        { text: 'GitHub ↗', href: 'https://github.com/harshcans/leetcode-progress-tracker', cls: 'pj-btn-code' }
      ]
    },
    {
      num: '05',
      idx: '05 / 05',
      title: 'Event Management API',
      category: 'api',
      badge: 'REST & MongoDB',
      desc: 'High-throughput society events backend service with advanced query filters, automatic seat reservation, and rate limiting.',
      metrics: [
        { val: '50 req/m', lbl: 'Rate Limit' },
        { val: '34ms', lbl: 'Avg Latency' },
        { val: 'Joi', lbl: 'Validation' }
      ],
      url: 'https://api.harshcans.dev/v1/events?category=tech',
      tags: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'REST API'],
      links: [
        { text: 'API Docs & Code ↗', href: 'https://github.com/harshcans/Event-Management', cls: 'pj-btn-code' }
      ]
    }
  ];

  var N = projectData.length, STEP = 0.60, active = 0, currentMode = 'preview', ticking = false;

  function metrics() {
    return { top: track.getBoundingClientRect().top + scrollY, step: STEP * innerHeight };
  }

  function updateProjectPanes(i) {
    var panes = [].slice.call(sec.querySelectorAll('.pj-pane'));
    panes.forEach(function (pane) {
      var pIdx = parseInt(pane.getAttribute('data-pj'), 10);
      var pMode = pane.getAttribute('data-view');
      if (pIdx === i && pMode === currentMode) {
        pane.classList.add('active');
      } else {
        pane.classList.remove('active');
      }
    });

    var meta = projectData[i];
    if (meta && urlDisplay) urlDisplay.textContent = meta.url;
    if (meta && tagsList) {
      tagsList.innerHTML = meta.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('');
    }
    if (meta && linksList) {
      linksList.innerHTML = meta.links.map(function (l) {
        return '<a href="' + l.href + '" target="_blank" rel="noopener" class="' + l.cls + '">' + l.text + '</a>';
      }).join('');
    }
  }

  function setActive(i) {
    if (i < 0) i = 0;
    if (i >= N) i = N - 1;
    active = i;
    var p = projectData[i];

    // Animate spotlight card text
    if (spotTitle) {
      spotTitle.classList.add('fade');
      setTimeout(function () {
        spotTitle.textContent = p.title;
        spotTitle.classList.remove('fade');
      }, 150);
    }
    if (spotNum) spotNum.textContent = p.num;
    if (spotBadge) spotBadge.textContent = p.badge;
    if (spotDesc) spotDesc.textContent = p.desc;
    if (spotMetrics) {
      spotMetrics.innerHTML = p.metrics.map(function (m) {
        return '<div class="pj-metric-card"><span class="val">' + m.val + '</span><span class="lbl">' + m.lbl + '</span></div>';
      }).join('');
    }

    // Update dot indicator pips
    dotPips.forEach(function (pip, idx) {
      pip.classList.toggle('active', idx === i);
    });

    // Bottom progress numbers
    cnt.textContent = p.num;
    prog.classList.toggle('end', i === N - 1);

    updateProjectPanes(i);
    if (window.__pjBump) window.__pjBump();
  }

  function updateScroll() {
    ticking = false;
    var m = metrics(), y = scrollY - m.top;
    if (window.innerWidth > 1080) {
      var calculatedIdx = Math.min(N - 1, Math.max(0, Math.floor(y / m.step)));
      if (calculatedIdx !== active) {
        setActive(calculatedIdx);
      }
      if (fill) {
        var progressRatio = Math.min(Math.max((y + 0.1 * m.step) / (m.step * N), 0.1), 1);
        fill.style.transform = 'scaleX(' + progressRatio.toFixed(3) + ')';
      }
    }
  }

  function req() { if (!ticking) { ticking = true; requestAnimationFrame(updateScroll); } }
  addEventListener('scroll', req, { passive: true });
  addEventListener('resize', req);

  // Left & Right buttons navigate projects and synchronize scroll
  function navigateTo(targetIdx) {
    setActive(targetIdx);
    if (window.innerWidth > 1080) {
      var m = metrics();
      window.scrollTo({ top: m.top + targetIdx * m.step + 5, behavior: 'smooth' });
    }
  }

  if (btnPrev) btnPrev.addEventListener('click', function () { if (active > 0) navigateTo(active - 1); else navigateTo(N - 1); });
  if (btnNext) btnNext.addEventListener('click', function () { if (active < N - 1) navigateTo(active + 1); else navigateTo(0); });

  dotPips.forEach(function (pip, idx) {
    pip.addEventListener('click', function () { navigateTo(idx); });
  });

  // View Mode Toggle (Simulator vs Architecture & Structure)
  modeBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      modeBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      currentMode = btn.getAttribute('data-mode');
      updateProjectPanes(active);
    });
  });

  // Architecture Sub-Tabs (Folder Structure vs How to Use)
  sec.addEventListener('click', function (e) {
    var subBtn = e.target.closest('.pj-arch-tab-btn');
    if (!subBtn) return;
    var container = subBtn.closest('.pj-arch-container');
    if (!container) return;
    var targetSub = subBtn.getAttribute('data-sub');
    var buttons = [].slice.call(container.querySelectorAll('.pj-arch-tab-btn'));
    var subPanes = [].slice.call(container.querySelectorAll('.pj-arch-view-pane'));
    
    buttons.forEach(function (b) { b.classList.remove('active'); });
    subBtn.classList.add('active');
    
    subPanes.forEach(function (sp) {
      sp.classList.toggle('active', sp.getAttribute('data-subpane') === targetSub);
    });
  });

  // Category Filtering
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      filterBtns.forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      var cat = btn.getAttribute('data-filter');
      if (cat === 'all') {
        navigateTo(0);
      } else {
        var matchIdx = projectData.findIndex(function (p) { return p.category === cat; });
        if (matchIdx >= 0) navigateTo(matchIdx);
      }
    });
  });

  // =======================================================================
  // LIVE SIMULATOR INTERACTIONS
  // =======================================================================

  // 1. Chat Simulator
  var chatForm = document.getElementById('chat-form');
  var chatInput = document.getElementById('chat-input');
  var chatMsgs = document.getElementById('chat-messages');
  var chatTyping = document.getElementById('chat-typing');
  var quickBtns = [].slice.call(sec.querySelectorAll('.sim-quick-btn'));

  function sendUserMessage(text) {
    if (!text || !text.trim()) return;
    var now = new Date();
    var timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    var userBubble = document.createElement('div');
    userBubble.className = 'sim-bubble out';
    userBubble.innerHTML = escapeHtml(text) + '<span class="sim-bubble-time">' + timeStr + ' &bull; ✓✓</span>';
    chatMsgs.appendChild(userBubble);
    chatMsgs.scrollTop = chatMsgs.scrollHeight;

    if (chatTyping) chatTyping.style.display = 'flex';
    setTimeout(function () {
      if (chatTyping) chatTyping.style.display = 'none';
      var botBubble = document.createElement('div');
      botBubble.className = 'sim-bubble in';
      var responses = [
        'Packet acknowledged over WebSocket room! Latency is 18ms.',
        'Payload validated against JWT schema. Access token refreshed.',
        'Event emitted across connected socket cluster via Redis Pub/Sub adapter.'
      ];
      var replyText = responses[Math.floor(Math.random() * responses.length)];
      botBubble.innerHTML = replyText + '<span class="sim-bubble-time">' + timeStr + '</span>';
      chatMsgs.appendChild(botBubble);
      chatMsgs.scrollTop = chatMsgs.scrollHeight;
    }, 1200);
  }

  if (chatForm) {
    chatForm.addEventListener('submit', function (e) {
      e.preventDefault();
      if (chatInput && chatInput.value) {
        sendUserMessage(chatInput.value);
        chatInput.value = '';
      }
    });
  }

  quickBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var msg = btn.getAttribute('data-msg');
      sendUserMessage(msg);
    });
  });

  // 2. OCR Scan Simulator
  var btnOcr = document.getElementById('btn-trigger-ocr');
  var ocrTextResult = document.getElementById('ocr-text-result');
  var ocrAccBadge = document.getElementById('ocr-acc-badge');
  var ocrBeam = document.getElementById('ocr-beam');

  if (btnOcr) {
    btnOcr.addEventListener('click', function () {
      btnOcr.textContent = '⏳ Processing OCR...';
      btnOcr.disabled = true;
      if (ocrBeam) ocrBeam.style.animation = 'scanBeam 0.8s ease-in-out infinite alternate';
      if (ocrTextResult) ocrTextResult.textContent = '> Initializing Tesseract worker...\n> Binarizing 300 DPI canvas...\n> Recognizing character glyphs...';

      setTimeout(function () {
        btnOcr.textContent = '⚡ Run OCR Scan';
        btnOcr.disabled = false;
        if (ocrBeam) ocrBeam.style.animation = 'scanBeam 3s ease-in-out infinite alternate';
        if (ocrAccBadge) ocrAccBadge.textContent = 'CONFIDENCE: 99.4%';
        if (ocrTextResult) {
          ocrTextResult.textContent = '> OCR SUCCESS (342ms):\n"CHAPTER 4: NEURAL COMPUTING\nArtificial neural architectures optimize matrix weights through backpropagation of gradients.\nSupabase Postgres and Firebase Storage store annotated syllabus notes."';
        }
      }, 1400);
    });
  }

  // 3. Amazon-v5 Simulator
  var btnAddCart = document.getElementById('btn-add-cart');
  var cartQty = document.getElementById('cart-qty');
  var btnStripePay = document.getElementById('btn-stripe-pay');
  var stripeToast = document.getElementById('stripe-toast');
  var cartCount = 0;

  if (btnAddCart) {
    btnAddCart.addEventListener('click', function () {
      cartCount++;
      if (cartQty) cartQty.textContent = cartCount;
      btnAddCart.style.background = 'rgba(16,185,129,0.2)';
      btnAddCart.style.borderColor = '#10b981';
      setTimeout(function () {
        btnAddCart.style.background = '';
        btnAddCart.style.borderColor = '';
      }, 400);
    });
  }

  if (btnStripePay) {
    btnStripePay.addEventListener('click', function () {
      btnStripePay.innerHTML = '<span>⚡ Processing...</span>';
      setTimeout(function () {
        btnStripePay.innerHTML = '<span>✓ Paid $399.00</span>';
        if (stripeToast) {
          stripeToast.classList.add('show');
          setTimeout(function () {
            stripeToast.classList.remove('show');
            btnStripePay.innerHTML = '<span>💳 1-Click Stripe Pay</span>';
          }, 4500);
        }
      }, 800);
    });
  }

  // 4. LeetCode Simulator
  var btnCompare = document.getElementById('btn-toggle-rival');
  var lcRing = document.getElementById('lc-ring');
  var isCompared = false;

  if (btnCompare) {
    btnCompare.addEventListener('click', function () {
      isCompared = !isCompared;
      btnCompare.textContent = isCompared ? '✓ Showing Rival (harshcans +124 ahead)' : '⚔️ Compare with Rival';
      if (lcRing) {
        lcRing.style.strokeDashoffset = isCompared ? '90' : '146';
      }
    });
  }

  // 5. API Playground Simulator
  var btnApiSend = document.getElementById('btn-api-send');
  var apiOutput = document.getElementById('api-output');

  if (btnApiSend) {
    btnApiSend.addEventListener('click', function () {
      btnApiSend.textContent = '⏳ FETCH...';
      if (apiOutput) apiOutput.innerHTML = '<span style="color:#60a5fa">&gt; Sending GET request over HTTP/2...</span>';
      setTimeout(function () {
        btnApiSend.textContent = '▶ SEND';
        if (apiOutput) {
          apiOutput.innerHTML = '<pre>{\n  <span class="pj-code-keyword">\"status\"</span>: <span class="pj-code-str">\"success\"</span>,\n  <span class="pj-code-keyword">\"latency\"</span>: <span class="pj-code-str">\"28ms\"</span>,\n  <span class="pj-code-keyword">\"rateLimit\"</span>: { <span class="pj-code-keyword">\"limit\"</span>: 50, <span class="pj-code-keyword">\"remaining\"</span>: 49 },\n  <span class="pj-code-keyword">\"data\"</span>: {\n    <span class="pj-code-keyword">\"events\"</span>: [\n      {\n        <span class="pj-code-keyword">\"title\"</span>: <span class="pj-code-str">\"National Web3 &amp; AI Hackathon 2026\"</span>,\n        <span class="pj-code-keyword">\"registered\"</span>: 361,\n        <span class="pj-code-keyword">\"status\"</span>: <span class="pj-code-str">\"live\"</span>\n      }\n    ]\n  }\n}</pre>';
        }
      }, 450);
    });
  }

  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  setActive(0);
})();

/* Projects page illustration: rises in, breathes, leans toward the cursor and bumps when you switch project */
(function () {
  var cv = document.getElementById('pj-boy'); if (!cv || !cv.getContext) return;
  var ctx = cv.getContext('2d'), img = new Image(), ready = false, cw = 0, ch = 0, px = 0, lean = 0, bump = 0, inT = -1, vis = false, raf = 0;
  var rm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  img.onload = function () { ready = true; }; img.src = 'data:image/webp;base64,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';
  function size() { var w = cv.clientWidth, h = cv.clientHeight; if (!w || !h) return; var d = Math.min(window.devicePixelRatio || 1, 2); cv.width = Math.round(w * d); cv.height = Math.round(h * d); cw = cv.width; ch = cv.height; }
  window.addEventListener('resize', size); size();
  window.addEventListener('pointermove', function (e) { px = e.clientX / innerWidth * 2 - 1; });
  window.__pjBump = function () { bump = 1; };
  function frame(now) {
    if (!ready) return; if (!cw) size(); if (!cw) return;
    var t = now / 1000; if (inT < 0) inT = t;
    var p = rm ? 1 : Math.min((t - inT) / 1.3, 1), ep = 1 - Math.pow(1 - p, 3);
    lean += (px * 0.025 - lean) * 0.06; bump *= 0.9;
    var breath = rm ? 0 : Math.sin(t * 1.8) * 0.005;
    ctx.clearRect(0, 0, cw, ch); ctx.save(); ctx.globalAlpha = ep;
    ctx.translate(cw / 2 + (rm ? 0 : px * cw * 0.012), ch + (1 - ep) * ch * 0.14);
    ctx.scale(1 + breath + (rm ? 0 : bump * 0.02), 1 + breath + (rm ? 0 : bump * 0.03)); if (!rm) ctx.rotate(lean);
    ctx.drawImage(img, -cw / 2, -ch, cw, ch); ctx.restore();
  }
  function loop(now) { if (!vis) { raf = 0; return; } raf = requestAnimationFrame(loop); frame(now); }
  if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { var v = en[0].isIntersecting; if (v && !vis) inT = -1; vis = v; if (vis && !raf) raf = requestAnimationFrame(loop); }, { threshold: 0.05 }).observe(cv);
  else { vis = true; raf = requestAnimationFrame(loop); }
})();

/* Creative Lab: Web Audio Synth, 2D Particle Sandbox, and Regex Tokenizer */
(function () {
  var labSec = document.getElementById('lab'); if (!labSec) return;

  // -----------------------------------------------------------------------
  // 1. Web Audio Synth & Spectrum Visualizer
  // -----------------------------------------------------------------------
  var audioCtx = null;
  var analyser = null;
  var waveSelect = document.getElementById('lab-wave-type');
  var noteLabel = document.getElementById('lab-note-label');
  var audioCv = document.getElementById('lab-audio-cv');
  var audioCtx2d = audioCv ? audioCv.getContext('2d') : null;
  var padBtns = [].slice.call(labSec.querySelectorAll('.lab-pad-btn'));

  function initAudio() {
    if (!audioCtx) {
      var AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        audioCtx = new AudioContext();
        analyser = audioCtx.createAnalyser();
        analyser.fftSize = 64;
        analyser.connect(audioCtx.destination);
        renderAudioVis();
      }
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  }

  function playFrequency(freq, label) {
    initAudio();
    if (!audioCtx || !analyser) return;

    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();

    osc.type = waveSelect ? waveSelect.value : 'sine';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

    gain.gain.setValueAtTime(0.25, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);

    osc.connect(gain);
    gain.connect(analyser);

    osc.start();
    osc.stop(audioCtx.currentTime + 0.65);

    if (noteLabel) noteLabel.textContent = 'Tone: ' + label + ' (' + Math.round(freq) + 'Hz)';
  }

  padBtns.forEach(function (btn) {
    var freq = parseFloat(btn.getAttribute('data-freq'));
    var label = btn.childNodes[0].textContent.trim();
    btn.addEventListener('mousedown', function () {
      btn.classList.add('pressed');
      playFrequency(freq, label);
    });
    btn.addEventListener('mouseup', function () { btn.classList.remove('pressed'); });
    btn.addEventListener('mouseleave', function () { btn.classList.remove('pressed'); });
    btn.addEventListener('touchstart', function (e) {
      e.preventDefault();
      btn.classList.add('pressed');
      playFrequency(freq, label);
    });
    btn.addEventListener('touchend', function () { btn.classList.remove('pressed'); });
  });

  function renderAudioVis() {
    if (!audioCtx2d || !analyser) return;
    requestAnimationFrame(renderAudioVis);
    var bufferLength = analyser.frequencyBinCount;
    var dataArray = new Uint8Array(bufferLength);
    analyser.getByteFrequencyData(dataArray);

    var w = audioCv.width, h = audioCv.height;
    audioCtx2d.fillStyle = 'rgba(9, 9, 13, 0.35)';
    audioCtx2d.fillRect(0, 0, w, h);

    var barWidth = (w / bufferLength) * 1.8;
    var x = 0;
    for (var i = 0; i < bufferLength; i++) {
      var barHeight = (dataArray[i] / 255) * h * 0.9;
      var grad = audioCtx2d.createLinearGradient(0, h, 0, 0);
      grad.addColorStop(0, '#e5decf');
      grad.addColorStop(1, '#d4af37');
      audioCtx2d.fillStyle = grad;
      audioCtx2d.fillRect(x, h - barHeight, barWidth - 1, barHeight);
      x += barWidth + 1;
    }
  }

  // -----------------------------------------------------------------------
  // 2. Gravitational Particle Sandbox
  // -----------------------------------------------------------------------
  var cvBox = document.getElementById('lab-canvas-box');
  var physCv = document.getElementById('lab-physics-cv');
  var btnPhysMode = document.getElementById('btn-phys-mode');
  var btnPhysBurst = document.getElementById('btn-phys-burst');
  var btnPhysReset = document.getElementById('btn-phys-reset');
  
  if (physCv && cvBox) {
    var ctx = physCv.getContext('2d');
    var particles = [];
    var numParticles = 80;
    var isAttract = true;
    var mouse = { x: -999, y: -999, active: false };

    function resizePhysics() {
      var rect = cvBox.getBoundingClientRect();
      physCv.width = rect.width;
      physCv.height = rect.height;
    }
    window.addEventListener('resize', resizePhysics);
    resizePhysics();

    function createParticles() {
      particles = [];
      for (var i = 0; i < numParticles; i++) {
        particles.push({
          x: Math.random() * physCv.width,
          y: Math.random() * physCv.height,
          vx: (Math.random() - 0.5) * 1.5,
          vy: (Math.random() - 0.5) * 1.5,
          radius: Math.random() * 2 + 1.2,
          baseColor: Math.random() > 0.3 ? '#e5decf' : '#f59e0b',
          alpha: Math.random() * 0.7 + 0.3
        });
      }
    }
    createParticles();

    cvBox.addEventListener('mousemove', function (e) {
      var rect = physCv.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    });
    cvBox.addEventListener('mouseleave', function () { mouse.active = false; });

    function triggerShockwave(cx, cy) {
      particles.forEach(function (p) {
        var dx = p.x - cx, dy = p.y - cy;
        var dist = Math.sqrt(dx * dx + dy * dy) || 1;
        var force = Math.min(25, 200 / dist);
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      });
    }

    cvBox.addEventListener('click', function (e) {
      var rect = physCv.getBoundingClientRect();
      triggerShockwave(e.clientX - rect.left, e.clientY - rect.top);
    });

    if (btnPhysMode) {
      btnPhysMode.addEventListener('click', function () {
        isAttract = !isAttract;
        btnPhysMode.textContent = isAttract ? 'Mode: Attract 🧲' : 'Mode: Repel ⚡';
      });
    }
    if (btnPhysBurst) {
      btnPhysBurst.addEventListener('click', function () {
        triggerShockwave(physCv.width / 2, physCv.height / 2);
      });
    }
    if (btnPhysReset) {
      btnPhysReset.addEventListener('click', createParticles);
    }

    function animatePhysics() {
      ctx.fillStyle = 'rgba(8, 8, 12, 0.28)';
      ctx.fillRect(0, 0, physCv.width, physCv.height);

      particles.forEach(function (p) {
        if (mouse.active) {
          var dx = mouse.x - p.x;
          var dy = mouse.y - p.y;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 140 && dist > 1) {
            var force = (140 - dist) / 140;
            var direction = isAttract ? 1 : -1;
            p.vx += (dx / dist) * force * 0.45 * direction;
            p.vy += (dy / dist) * force * 0.45 * direction;
          }
        }

        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;

        if (p.x < 0) { p.x = 0; p.vx *= -1; }
        if (p.x > physCv.width) { p.x = physCv.width; p.vx *= -1; }
        if (p.y < 0) { p.y = 0; p.vy *= -1; }
        if (p.y > physCv.height) { p.y = physCv.height; p.vy *= -1; }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.baseColor;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      });

      requestAnimationFrame(animatePhysics);
    }
    animatePhysics();
  }

  // -----------------------------------------------------------------------
  // 3. Regex & Tokenizer Sandbox
  // -----------------------------------------------------------------------
  var rxPattern = document.getElementById('lab-rx-pattern');
  var rxText = document.getElementById('lab-rx-text');
  var rxOutput = document.getElementById('lab-rx-output');
  var rxCount = document.getElementById('lab-rx-count');
  var presetBtns = [].slice.call(labSec.querySelectorAll('.lab-preset-btn'));

  function evaluateRegex() {
    if (!rxPattern || !rxText || !rxOutput) return;
    var patStr = rxPattern.value;
    var textStr = rxText.value;
    if (!patStr || !textStr) {
      rxOutput.textContent = textStr;
      if (rxCount) rxCount.textContent = '0 Matches';
      return;
    }

    try {
      var reg = new RegExp('(' + patStr + ')', 'g');
      var matchesCount = 0;
      var highlighted = escapeRegexHtml(textStr).replace(reg, function (m) {
        matchesCount++;
        return '<mark>' + m + '</mark>';
      });
      rxOutput.innerHTML = highlighted;
      if (rxCount) rxCount.textContent = matchesCount + ' Match' + (matchesCount === 1 ? '' : 'es') + ' Found';
      rxPattern.style.borderColor = 'rgba(255,255,255,0.15)';
    } catch (err) {
      rxPattern.style.borderColor = '#ef4444';
      rxOutput.textContent = textStr;
      if (rxCount) rxCount.textContent = 'Invalid Pattern';
    }
  }

  function escapeRegexHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  if (rxPattern) rxPattern.addEventListener('input', evaluateRegex);
  if (rxText) rxText.addEventListener('input', evaluateRegex);

  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = btn.getAttribute('data-regex');
      var s = btn.getAttribute('data-sample');
      if (rxPattern && p) rxPattern.value = p;
      if (rxText && s) rxText.value = s;
      evaluateRegex();
    });
  });

  evaluateRegex();
})();

/* Cursor-Attracted Colour Wave Engine (#gradient-canvas + .bg-orb sync) */
(function() {
  const canvas = document.getElementById('gradient-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const cssOrbs = Array.prototype.slice.call(document.querySelectorAll('.bg-orb'));

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  // Cursor tracking state (normalized 0..1)
  let targetX = 0.5;
  let targetY = 0.45;
  let curX = 0.5;
  let curY = 0.45;
  let prevX = 0.5;
  let prevY = 0.45;
  let velX = 0;
  let velY = 0;
  let pointerActive = false;
  let pointerEnergy = 0; // rises with movement speed, eases down when idle

  // Subtle click/sweep wave ripples
  const ripples = [];
  let lastRippleTime = 0;

  function updatePointer(clientX, clientY) {
    const W = window.innerWidth || 1;
    const H = window.innerHeight || 1;
    targetX = Math.max(0, Math.min(1, clientX / W));
    targetY = Math.max(0, Math.min(1, clientY / H));
    pointerActive = true;
  }

  window.addEventListener('mousemove', function(e) {
    updatePointer(e.clientX, e.clientY);
    const now = performance.now();
    const speed = Math.hypot(e.movementX || 0, e.movementY || 0);
    if (speed > 28 && now - lastRippleTime > 320) {
      ripples.push({ x: targetX, y: targetY, r: 0.015, alpha: 0.11, hue: (now * 0.04) % 360 });
      lastRippleTime = now;
    }
  }, { passive: true });

  window.addEventListener('mousedown', function(e) {
    updatePointer(e.clientX, e.clientY);
    ripples.push({ x: targetX, y: targetY, r: 0.02, alpha: 0.16, hue: 268 });
  }, { passive: true });

  window.addEventListener('touchstart', function(e) {
    if (e.touches && e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  window.addEventListener('touchmove', function(e) {
    if (e.touches && e.touches[0]) {
      updatePointer(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });

  document.addEventListener('mouseleave', function() {
    pointerActive = false;
  });

  // Reduced-intensity vibrant colour waves + primary champagne over deep black
  const waves = [
    { homeX: 0.18, homeY: 0.22, r: 0.34, rgb: '109, 40, 217',  alpha: 0.21, fx: 0.008, fy: 0.006, px: 0.4, py: 1.2, attract: 0.72, orbitR: 0.06, orbitSpeed: 0.011 },
    { homeX: 0.78, homeY: 0.34, r: 0.31, rgb: '13, 148, 136',  alpha: 0.17, fx: 0.007, fy: 0.009, px: 2.1, py: 0.5, attract: 0.60, orbitR: 0.08, orbitSpeed: -0.009 },
    { homeX: 0.46, homeY: 0.76, r: 0.34, rgb: '29, 78, 216',   alpha: 0.19, fx: 0.006, fy: 0.008, px: 3.8, py: 2.4, attract: 0.52, orbitR: 0.09, orbitSpeed: 0.008 },
    { homeX: 0.82, homeY: 0.72, r: 0.28, rgb: '139, 92, 246',  alpha: 0.16, fx: 0.009, fy: 0.005, px: 1.3, py: 4.1, attract: 0.44, orbitR: 0.10, orbitSpeed: -0.007 },
    { homeX: 0.50, homeY: 0.45, r: 0.21, rgb: '200, 184, 154', alpha: 0.14, fx: 0.010, fy: 0.011, px: 0.9, py: 3.3, attract: 0.92, orbitR: 0.015, orbitSpeed: 0.015 }
  ];

  let t = 0;
  const orbWeights = [0.12, 0.09, 0.07, 0.16];

  function draw() {
    t += 1;
    const W = canvas.width;
    const H = canvas.height;
    const maxDim = Math.max(W, H);

    // When pointer leaves, slowly glide back toward gentle ambient drift
    const restX = 0.5 + Math.sin(t * 0.005) * 0.16;
    const restY = 0.45 + Math.cos(t * 0.004) * 0.14;
    const aimX = pointerActive ? targetX : restX;
    const aimY = pointerActive ? targetY : restY;

    prevX = curX;
    prevY = curY;
    curX += (aimX - curX) * 0.065;
    curY += (aimY - curY) * 0.065;

    const dx = curX - prevX;
    const dy = curY - prevY;
    velX = velX * 0.86 + dx * 0.14;
    velY = velY * 0.86 + dy * 0.14;

    const speedNorm = Math.min(1, Math.hypot(velX, velY) * 32);
    pointerEnergy = pointerEnergy * 0.92 + speedNorm * 0.08;

    // Rich obsidian black base
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#060609';
    ctx.fillRect(0, 0, W, H);

    // Soft screen blending preserves deep black space without neon blowout
    ctx.globalCompositeOperation = 'screen';

    const moveAngle = Math.atan2(velY, velX);
    const stretchAmount = Math.min(0.32, pointerEnergy * 0.35);

    for (let i = 0; i < waves.length; i++) {
      const w = waves[i];
      // Base wave oscillation
      const waveDriftX = w.homeX + Math.sin(t * w.fx + w.px) * 0.10 + Math.cos(t * w.fx * 0.5 + w.py) * 0.05;
      const waveDriftY = w.homeY + Math.cos(t * w.fy + w.py) * 0.09 + Math.sin(t * w.fy * 0.6 + w.px) * 0.04;

      // Orbital swirl around the cursor so colour waves dance around the pointer
      const swirlX = curX + Math.cos(t * w.orbitSpeed + i * 1.3) * w.orbitR * (1 + pointerEnergy * 0.4);
      const swirlY = curY + Math.sin(t * w.orbitSpeed + i * 1.3) * w.orbitR * (1 + pointerEnergy * 0.4);

      // Blend home wave position with cursor-attracted swirl position
      const mix = pointerActive ? w.attract : w.attract * 0.35;
      const ox = (waveDriftX * (1 - mix) + swirlX * mix) * W;
      const oy = (waveDriftY * (1 - mix) + swirlY * mix) * H;
      const radius = w.r * maxDim * (0.50 + pointerEnergy * 0.08);
      const alpha = Math.min(0.26, w.alpha + pointerEnergy * 0.05 * w.attract);

      ctx.save();
      ctx.translate(ox, oy);
      if (stretchAmount > 0.01) {
        ctx.rotate(moveAngle);
        ctx.scale(1 + stretchAmount * w.attract, 1 - stretchAmount * 0.25 * w.attract);
      }

      const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
      grad.addColorStop(0, 'rgba(' + w.rgb + ', ' + alpha.toFixed(3) + ')');
      grad.addColorStop(0.45, 'rgba(' + w.rgb + ', ' + (alpha * 0.42).toFixed(3) + ')');
      grad.addColorStop(1, 'rgba(' + w.rgb + ', 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Expanding subtle primary-tinted wave ripples triggered by cursor sweeps/clicks
    for (let r = ripples.length - 1; r >= 0; r--) {
      const rp = ripples[r];
      rp.r += 0.0055;
      rp.alpha *= 0.945;
      if (rp.alpha < 0.008 || rp.r > 0.28) {
        ripples.splice(r, 1);
        continue;
      }
      const rx = rp.x * W;
      const ry = rp.y * H;
      const rad = rp.r * maxDim;
      const ringGrad = ctx.createRadialGradient(rx, ry, rad * 0.55, rx, ry, rad);
      ringGrad.addColorStop(0, 'rgba(109, 40, 217, 0)');
      ringGrad.addColorStop(0.72, 'rgba(13, 148, 136, ' + (rp.alpha * 0.60).toFixed(3) + ')');
      ringGrad.addColorStop(0.88, 'rgba(167, 139, 250, ' + (rp.alpha * 0.48).toFixed(3) + ')');
      ringGrad.addColorStop(1, 'rgba(13, 148, 136, 0)');

      ctx.fillStyle = ringGrad;
      ctx.beginPath();
      ctx.arc(rx, ry, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Sync CSS .bg-orb layers smoothly toward cursor without clobbering scroll parallax
    if (cssOrbs.length) {
      const offX = (curX - 0.5) * W;
      const offY = (curY - 0.5) * H;
      for (let j = 0; j < cssOrbs.length; j++) {
        const k = orbWeights[j % orbWeights.length];
        cssOrbs[j].style.setProperty('--orb-cx', (offX * k).toFixed(1) + 'px');
        cssOrbs[j].style.setProperty('--orb-cy', (offY * k).toFixed(1) + 'px');
      }
    }

    requestAnimationFrame(draw);
  }
  draw();
})();

/* ================================================================
   ADVANCED FEATURES JS
   1. Custom Cursor with trail
   2. 3D Tilt Cards
   3. Magnetic Buttons
   4. Scroll Reveal (IntersectionObserver)
   5. Typewriter on hero subtitle
   6. Counter animation on metrics
   7. Parallax on scroll
   8. Spotlight on hover cards
   9. Glitch class on hero name
================================================================ */
(function() {
  'use strict';

  /* ── 1. Custom Cursor ─────────────────────────────────────── */
  var dot   = document.getElementById('cursor-dot');
  var ring  = document.getElementById('cursor-ring');
  var trail = document.getElementById('cursor-trail');

  var mx = window.innerWidth / 2;
  var my = window.innerHeight / 2;
  var rx = mx, ry = my;
  var tx = mx, ty = my;

  document.addEventListener('mousemove', function(e) {
    mx = e.clientX; my = e.clientY;
    dot.style.left   = mx + 'px';
    dot.style.top    = my + 'px';
  });

  document.addEventListener('mousedown', function() {
    document.body.classList.add('cursor-click');
  });
  document.addEventListener('mouseup', function() {
    document.body.classList.remove('cursor-click');
  });

  // Hoverable elements trigger enlarged ring
  var hoverEls = 'a, button, [role="button"], input, textarea, select, .magnetic, [data-hover]';
  document.addEventListener('mouseover', function(e) {
    if (e.target.closest(hoverEls)) document.body.classList.add('cursor-hover');
  });
  document.addEventListener('mouseout', function(e) {
    if (e.target.closest(hoverEls)) document.body.classList.remove('cursor-hover');
  });

  // Smooth ring lag
  function animateCursor() {
    rx += (mx - rx) * 0.12;
    ry += (my - ry) * 0.12;
    tx += (mx - tx) * 0.06;
    ty += (my - ty) * 0.06;

    ring.style.left  = rx + 'px';
    ring.style.top   = ry + 'px';
    trail.style.left = tx + 'px';
    trail.style.top  = ty + 'px';
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ── 2. Scroll Reveal ─────────────────────────────────────── */
  var revealEls = document.querySelectorAll('.reveal');
  if (revealEls.length === 0) {
    // Auto-tag major sections
    var autoReveal = [
      '.lab-card', '.lab-panel', '[class*="project"]',
      '[class*="stack"]', '[class*="about"]', 'h2', 'h3',
      '[class*="metric"]', '[class*="contact"]'
    ];
    autoReveal.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el, i) {
        el.classList.add('reveal');
        if (i % 3 === 1) el.classList.add('reveal-delay-1');
        if (i % 3 === 2) el.classList.add('reveal-delay-2');
      });
    });
    revealEls = document.querySelectorAll('.reveal');
  }

  var revealObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach(function(el) { revealObs.observe(el); });

  /* ── 3. 3D Tilt Cards ─────────────────────────────────────── */
  function initTilt() {
    var tiltTargets = document.querySelectorAll(
      '.lab-card, [class*="project-card"], [class*="lab-panel"], [class*="stack-col"]'
    );
    tiltTargets.forEach(function(card) {
      card.classList.add('tilt-card');
      card.addEventListener('mousemove', function(e) {
        var r = card.getBoundingClientRect();
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var dx = (e.clientX - cx) / (r.width / 2);
        var dy = (e.clientY - cy) / (r.height / 2);
        var rotX = dy * -6;
        var rotY = dx * 8;
        card.style.transform = 'perspective(900px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) scale3d(1.02,1.02,1.02)';
        var pctX = ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%';
        var pctY = ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%';
        card.style.setProperty('--mx', pctX);
        card.style.setProperty('--my', pctY);
      });
      card.addEventListener('mouseleave', function() {
        card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      });
    });
  }
  setTimeout(initTilt, 600);

  /* ── 4. Magnetic Buttons ──────────────────────────────────── */
  function initMagnetic() {
    var magnets = document.querySelectorAll('button, .btn, a[href^="#"]');
    magnets.forEach(function(el) {
      el.classList.add('magnetic');
      el.addEventListener('mousemove', function(e) {
        var r = el.getBoundingClientRect();
        var cx = r.left + r.width / 2;
        var cy = r.top + r.height / 2;
        var dx = (e.clientX - cx) * 0.28;
        var dy = (e.clientY - cy) * 0.28;
        el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      });
      el.addEventListener('mouseleave', function() {
        el.style.transform = 'translate(0,0)';
      });
    });
  }
  setTimeout(initMagnetic, 600);

  /* ── 5. Typewriter on hero subtitle ──────────────────────── */
  function initTypewriter() {
    var target = document.querySelector(
      '[class*="hero"] [class*="sub"], [class*="hero"] p, [class*="tagline"]'
    );
    if (!target) return;
    var phrases = [
      'Full-Stack Developer',
      'React & Node.js Engineer',
      'UI/UX Enthusiast',
      'Open Source Contributor',
      'Problem Solver'
    ];
    var pIdx = 0, cIdx = 0, deleting = false;
    var cursor = document.createElement('span');
    cursor.className = 'typewriter-cursor';
    var originalText = target.textContent;
    target.textContent = '';
    target.appendChild(cursor);

    function type() {
      var phrase = phrases[pIdx % phrases.length];
      if (!deleting) {
        cIdx++;
        var before = target.childNodes[0];
        if (before && before.nodeType === 3) {
          before.textContent = phrase.substring(0, cIdx);
        } else {
          target.insertBefore(document.createTextNode(phrase.substring(0, cIdx)), cursor);
        }
        if (cIdx >= phrase.length) { deleting = true; setTimeout(type, 1800); return; }
        setTimeout(type, 65);
      } else {
        cIdx--;
        if (target.childNodes[0] && target.childNodes[0].nodeType === 3) {
          target.childNodes[0].textContent = phrase.substring(0, cIdx);
        }
        if (cIdx <= 0) { deleting = false; pIdx++; setTimeout(type, 400); return; }
        setTimeout(type, 38);
      }
    }
    setTimeout(type, 1200);
  }
  initTypewriter();

  /* ── 6. Counter animation on numbers ─────────────────────── */
  function animateCounter(el) {
    var raw = el.textContent.replace(/[^0-9.]/g, '');
    var suffix = el.textContent.replace(/[0-9.]/g, '');
    var target = parseFloat(raw);
    if (isNaN(target)) return;
    var start = 0;
    var dur = 1400;
    var startTime = null;
    el.classList.add('count-up');
    function step(ts) {
      if (!startTime) startTime = ts;
      var prog = Math.min((ts - startTime) / dur, 1);
      var ease = 1 - Math.pow(1 - prog, 3);
      var val = start + (target - start) * ease;
      el.textContent = (target % 1 === 0 ? Math.round(val) : val.toFixed(1)) + suffix;
      if (prog < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counterObs = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('[class*="metric"] [class*="val"], [class*="metric"] strong, [class*="stat"] span').forEach(function(el) {
    if (/^[\d.]+/.test(el.textContent.trim())) counterObs.observe(el);
  });

  /* ── 7. Parallax on scroll ────────────────────────────────── */
  var parallaxEls = {
    slow: document.querySelectorAll('.parallax-slow'),
    fast: document.querySelectorAll('.parallax-fast')
  };

  var lastScrollY = window.scrollY;
  var ticking = false;

  window.addEventListener('scroll', function() {
    lastScrollY = window.scrollY;
    if (!ticking) {
      requestAnimationFrame(function() {
        var sy = lastScrollY;
        parallaxEls.slow.forEach(function(el, i) {
          var dir = i % 2 === 0 ? 1 : -1;
          el.style.transform = 'translateY(' + (sy * 0.08 * dir) + 'px)';
        });
        parallaxEls.fast.forEach(function(el) {
          el.style.transform = 'translateY(' + (-sy * 0.15) + 'px)';
        });
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });

  /* ── 8. Spotlight hover on cards ─────────────────────────── */
  function initSpotlight() {
    document.querySelectorAll('[class*="card"], [class*="panel"], [class*="col"]').forEach(function(el) {
      el.classList.add('spotlight-card');
      el.addEventListener('mousemove', function(e) {
        var r = el.getBoundingClientRect();
        el.style.setProperty('--sx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--sy', (e.clientY - r.top) + 'px');
      });
    });
  }
  setTimeout(initSpotlight, 500);

  /* ── 9. Glitch on hero name ───────────────────────────────── */
  function initGlitch() {
    var nameEl = document.querySelector('[class*="hero"] h1, [class*="hero"] [class*="name"]');
    if (!nameEl) return;
    var txt = nameEl.textContent.trim();
    nameEl.setAttribute('data-text', txt);
    nameEl.classList.add('glitch');
  }
  initGlitch();

  /* ── 10. Page load progress bar ──────────────────────────── */
  var progressBar = document.createElement('div');
  progressBar.style.cssText = 'position:fixed;top:0;left:0;height:2px;width:0%;background:linear-gradient(90deg,var(--accent-champagne),rgba(200,184,154,0.4));z-index:999999;transition:width 0.3s ease;pointer-events:none;box-shadow:0 0 8px rgba(200,184,154,0.5);';
  document.body.appendChild(progressBar);

  window.addEventListener('scroll', function() {
    var scrollTop = window.scrollY;
    var docHeight = document.documentElement.scrollHeight - window.innerHeight;
    var pct = docHeight > 0 ? (scrollTop / docHeight * 100) : 0;
    progressBar.style.width = pct + '%';
  }, { passive: true });

  console.log('[AdvancedFeatures] ✓ Cursor ✓ Tilt ✓ Magnetic ✓ Reveal ✓ Typewriter ✓ Counter ✓ Parallax ✓ Spotlight ✓ Glitch ✓ ProgressBar');
})();
