(function() {
      let stored = null;
      try { stored = localStorage.getItem('mm_theme_pref'); } catch (e) { /* Storage may be disabled. */ }
      if (stored === 'light' || stored === 'dark') {
        document.documentElement.setAttribute('data-theme', stored);
      } else {
        const prefersDark = !window.matchMedia || window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.setAttribute('data-theme', prefersDark ? 'dark' : 'light');
      }
    })();

window.initializePortfolioCube = function() {
  if (window.portfolioCubeStarted || typeof THREE === "undefined") return;
  const cubeContainer = document.getElementById("threejs-container-ANIMATION_14");
  if (!cubeContainer) return;
  try {
  (function() {
    const container = document.getElementById('threejs-container-ANIMATION_14');
    const devicePixelRatio = window.devicePixelRatio || 1;
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;
  
  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 1000);
  camera.position.set(0, 0, 7.5);
  camera.lookAt(0, 0, 0);
  
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(width, height);
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.position = 'fixed';
  renderer.domElement.style.top = '0';
  renderer.domElement.style.left = '0';
  renderer.domElement.style.pointerEvents = 'none';
  renderer.domElement.style.zIndex = '0';
  container.appendChild(renderer.domElement);
  
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.95);
  scene.add(ambientLight);
  
  const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.85);
  dirLight1.position.set(6, 10, 8);
  scene.add(dirLight1);
  
  const accentLight = new THREE.DirectionalLight(0x38bdf8, 0.7);
  accentLight.position.set(-6, -4, -6);
  scene.add(accentLight);
  
  const COLORS = {
    R: 0xdc2626, // Crimson red (+X)
    O: 0xf97316, // Vibrant orange (-X)
    W: 0xf8fafc, // Crisp off-white (+Y)
    Y: 0xfacc15, // Golden yellow (-Y)
    G: 0x10b981, // Emerald green (+Z)
    B: 0x2563eb, // Cobalt electric blue (-Z, matches Obsidian Kinetic primary)
    INTERNAL: 0x0f131c // Obsidian base core plastic
  };
  
  function createFaceTexture(hexColor) {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
  
    // Outer bevel / cubelet body
    ctx.fillStyle = '#111722';
    ctx.fillRect(0, 0, 128, 128);
  
    // Sticker face with smooth rounded corners
    ctx.fillStyle = '#' + hexColor.toString(16).padStart(6, '0');
    const pad = 10;
    const rad = 14;
    const size = 128 - pad * 2;
    ctx.beginPath();
    ctx.moveTo(pad + rad, pad);
    ctx.lineTo(pad + size - rad, pad);
    ctx.quadraticCurveTo(pad + size, pad, pad + size, pad + rad);
    ctx.lineTo(pad + size, pad + size - rad);
    ctx.quadraticCurveTo(pad + size, pad + size, pad + size - rad, pad + size);
    ctx.lineTo(pad + rad, pad + size);
    ctx.quadraticCurveTo(pad, pad + size, pad, pad + size - rad);
    ctx.lineTo(pad, pad + rad);
    ctx.quadraticCurveTo(pad, pad, pad + rad, pad);
    ctx.closePath();
    ctx.fill();
  
    // Subtle gloss gradient highlight
    const grad = ctx.createLinearGradient(pad, pad, pad + size, pad + size);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.3)');
    grad.addColorStop(0.4, 'rgba(255, 255, 255, 0.05)');
    grad.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
    ctx.fillStyle = grad;
    ctx.fill();
  
    // Fine inner border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  
    return new THREE.CanvasTexture(canvas);
  }
  
  const matInternal = new THREE.MeshLambertMaterial({ color: COLORS.INTERNAL });
  const matR = new THREE.MeshLambertMaterial({ map: createFaceTexture(COLORS.R) });
  const matO = new THREE.MeshLambertMaterial({ map: createFaceTexture(COLORS.O) });
  const matW = new THREE.MeshLambertMaterial({ map: createFaceTexture(COLORS.W) });
  const matY = new THREE.MeshLambertMaterial({ map: createFaceTexture(COLORS.Y) });
  const matG = new THREE.MeshLambertMaterial({ map: createFaceTexture(COLORS.G) });
  const matB = new THREE.MeshLambertMaterial({ map: createFaceTexture(COLORS.B) });
  
  // Build 3x3x3 Cube
  const cubeGroup = new THREE.Group();
  scene.add(cubeGroup);
  
  const cubelets = [];
  const cubeletSize = 0.94;
  const spacing = 1.0;
  const geom = new THREE.BoxGeometry(cubeletSize, cubeletSize, cubeletSize);
  
  for (let x = -1; x <= 1; x++) {
    for (let y = -1; y <= 1; y++) {
      for (let z = -1; z <= 1; z++) {
        const mats = [
          x === 1 ? matR : matInternal,
          x === -1 ? matO : matInternal,
          y === 1 ? matW : matInternal,
          y === -1 ? matY : matInternal,
          z === 1 ? matG : matInternal,
          z === -1 ? matB : matInternal,
        ];
        const mesh = new THREE.Mesh(geom, mats);
        mesh.position.set(x * spacing, y * spacing, z * spacing);
        mesh.userData = {
          origPos: new THREE.Vector3(x, y, z),
          currPos: new THREE.Vector3(x, y, z)
        };
        cubeGroup.add(mesh);
        cubelets.push(mesh);
      }
    }
  }
  
  // Scramble & Solve sequence:
  // At scroll = 0 (top of page), all moves are in scrambled position.
  // As scroll goes from 0 -> 1 (bottom of page), the moves sequentially resolve back to solved.
  const SOLVE_STEPS = [
    { axis: 'x', layer: 1, angle: Math.PI / 2 },    // R
    { axis: 'y', layer: 1, angle: Math.PI / 2 },    // U
    { axis: 'z', layer: 1, angle: -Math.PI / 2 },   // F'
    { axis: 'x', layer: -1, angle: Math.PI / 2 },   // L
    { axis: 'y', layer: -1, angle: -Math.PI / 2 },  // D'
    { axis: 'z', layer: 1, angle: Math.PI / 2 },    // B
    { axis: 'x', layer: 1, angle: -Math.PI / 2 },   // R'
    { axis: 'y', layer: 1, angle: -Math.PI / 2 },   // U'
  ];
  
  let targetProgress = 0;
  let currentProgress = 0;
  
  function updateScrollProgress() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0) {
      targetProgress = Math.min(Math.max(window.scrollY / docHeight, 0), 1);
    } else {
      targetProgress = 0;
    }
  }
  
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();
  
  const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let isReducedMotion = mediaQuery.matches;
  if (mediaQuery.addEventListener) mediaQuery.addEventListener('change', () => { isReducedMotion = mediaQuery.matches; });
  else if (mediaQuery.addListener) mediaQuery.addListener(() => { isReducedMotion = mediaQuery.matches; });
  
  function applyLayerRotation(step, fraction) {
    const angle = step.angle * (1 - fraction);
    if (Math.abs(angle) < 0.0001) return;

    const rotAxis = step.axis === 'x' ? new THREE.Vector3(1, 0, 0) :
                    step.axis === 'y' ? new THREE.Vector3(0, 1, 0) :
                    new THREE.Vector3(0, 0, 1);

    cubelets.forEach(mesh => {
      const pos = mesh.userData.currPos;
      const coord = step.axis === 'x' ? Math.round(pos.x) :
                    step.axis === 'y' ? Math.round(pos.y) :
                    Math.round(pos.z);

      if (coord === step.layer) {
        mesh.position.copy(pos).applyAxisAngle(rotAxis, angle);
        mesh.rotateOnWorldAxis(rotAxis, angle);
        // Keep the logical grid coordinates in lockstep with the displayed move.
        pos.applyAxisAngle(rotAxis, angle);
      }
    });
  }

  function resetCubelets() {
    cubelets.forEach(mesh => {
      mesh.position.copy(mesh.userData.origPos);
      mesh.rotation.set(0, 0, 0);
      mesh.userData.currPos.copy(mesh.userData.origPos);
    });
  }

  function renderCubeState(progress) {
    resetCubelets();
    const numSteps = SOLVE_STEPS.length;

    SOLVE_STEPS.forEach((step, idx) => {
      const stepStart = idx / numSteps;
      const stepEnd = (idx + 1) / numSteps;
      let stepProgress = 0;

      if (progress <= stepStart) {
        stepProgress = 0;
      } else if (progress >= stepEnd) {
        stepProgress = 1;
      } else {
        const rawT = (progress - stepStart) / (stepEnd - stepStart);
        stepProgress = rawT * rawT * (3 - 2 * rawT);
      }

      applyLayerRotation(step, stepProgress);
    });
  }

  function updateCubeLayout(w) {
    cubeGroup.position.set(0, 0, 0);
    
    if (w < 640) {
      camera.position.set(0, 0, 9.2);
      cubeGroup.scale.set(0.68, 0.68, 0.68);
    } else if (w < 1024) {
      camera.position.set(0, 0, 8.2);
      cubeGroup.scale.set(0.82, 0.82, 0.82);
    } else {
      camera.position.set(0, 0, 7.2);
      cubeGroup.scale.set(1.0, 1.0, 1.0);
    }
  }
  
  const clock = new THREE.Clock();
  
  function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();
    const elapsedTime = clock.getElapsedTime();
  
    if (isReducedMotion) {
      renderCubeState(1);
      renderer.render(scene, camera);
      return;
    }
  
    currentProgress += (targetProgress - currentProgress) * 0.14;
    renderCubeState(currentProgress);
  
    const baseRotX = 0.45 + Math.sin(elapsedTime * 0.35) * 0.04 + currentProgress * 0.25;
    const baseRotY = 0.65 + elapsedTime * 0.08 + currentProgress * (Math.PI * 0.85);
    const baseRotZ = Math.cos(elapsedTime * 0.28) * 0.03;
  
    cubeGroup.rotation.x = baseRotX;
    cubeGroup.rotation.y = baseRotY;
    cubeGroup.rotation.z = baseRotZ;
  
    renderer.render(scene, camera);
  }
  
  function onWindowResize() {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
    updateCubeLayout(w);
  }
  
  window.addEventListener('resize', onWindowResize, { passive: true });
  onWindowResize();
  animate();
  })();
  window.portfolioCubeStarted = true;
  cubeContainer.parentNode.classList.add('cube-ready');
  } catch (error) {
    cubeContainer.innerHTML = "";
    cubeContainer.parentNode.classList.add("cube-unavailable");
  }
};
document.addEventListener("DOMContentLoaded", window.initializePortfolioCube);

document.addEventListener('DOMContentLoaded', () => {
    // 1. Theme toggle functionality
    const root = document.documentElement;
    const themeToggleBtn = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');

    function syncThemeIcon() {
      const currentTheme = root.getAttribute('data-theme');
      if (currentTheme === 'light') {
        themeIcon.querySelector('path').setAttribute('d', portfolioThemeIcons.light_mode);
      } else {
        themeIcon.querySelector('path').setAttribute('d', portfolioThemeIcons.dark_mode);
      }
    }

    syncThemeIcon();

    if (themeToggleBtn) {
      themeToggleBtn.addEventListener('click', () => {
        const currentTheme = root.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        root.setAttribute('data-theme', newTheme);
        try { localStorage.setItem('mm_theme_pref', newTheme); } catch (e) { /* Theme still works for this visit. */ }
        syncThemeIcon();
      });
    }

    // 2. Mobile Drawer Navigation
    const drawer = document.getElementById('mobile-nav-drawer');
    const drawerOpenBtn = document.getElementById('drawer-open-btn');
    const drawerCloseBtn = document.getElementById('drawer-close-btn');
    const drawerLinks = document.querySelectorAll('.drawer-nav-item');

    function openDrawer() {
      drawer.hidden = false;
      drawer.classList.remove('opacity-0', 'pointer-events-none');
      drawer.classList.add('opacity-100');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('opacity-100');
      drawer.classList.add('opacity-0', 'pointer-events-none');
      drawer.hidden = true;
      document.body.style.overflow = '';
    }

    if (drawerOpenBtn) drawerOpenBtn.addEventListener('click', openDrawer);
    if (drawerCloseBtn) drawerCloseBtn.addEventListener('click', closeDrawer);
    window.addEventListener('resize', () => {
      if (window.innerWidth >= 768 && drawer && !drawer.hidden) closeDrawer();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && drawer && !drawer.hidden) {
        closeDrawer();
        if (drawerOpenBtn) drawerOpenBtn.focus();
      }
    });

    drawerLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeDrawer();
      });
    });

    // 3. Back to Top Smooth Scroll
    const backToTopBtn = document.getElementById('back-to-top');
    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  });


document.addEventListener('DOMContentLoaded', function () {
  var modal = document.getElementById('cert-modal');
  var title = document.getElementById('cert-modal-title');
  var org = document.getElementById('cert-modal-org');
  var frame = document.getElementById('cert-frame');
  var lastFocused = null;

  if (!modal || !title || !org || !frame) return;

  function closeCertificate() {
    if (modal.hidden) return;
    modal.hidden = true;
    frame.src = 'about:blank';
    document.body.style.overflow = '';
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  Array.prototype.forEach.call(document.querySelectorAll('[data-cert-src]'), function (button) {
    button.addEventListener('click', function (event) {
      var src = button.getAttribute('data-cert-src');
      if (!src) return;
      event.preventDefault();
      lastFocused = button;
      title.textContent = button.getAttribute('data-cert-title') || '';
      org.textContent = button.getAttribute('data-cert-org') || '';
      var pdf = encodeURI(src);
      frame.src = pdf + '#toolbar=0&view=FitH';
      var openLink = document.getElementById('cert-open');
      if (openLink) openLink.href = pdf;
      modal.hidden = false;
      document.body.style.overflow = 'hidden';
      var closeButton = modal.querySelector('button[aria-label="Close certificate"]');
      if (closeButton) closeButton.focus();
    });
  });

  Array.prototype.forEach.call(modal.querySelectorAll('[data-cert-close]'), function (button) {
    button.addEventListener('click', closeCertificate);
  });

  document.addEventListener('keydown', function (event) {
    if (modal.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeCertificate();
      return;
    }
    if (event.key !== 'Tab') return;
    var focusable = modal.querySelectorAll('a[href], button:not([disabled]):not([tabindex="-1"])');
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });
});
