(function () {
  function runWhenReady(fn) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', fn);
    } else {
      fn();
    }
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = src;
      s.onload = resolve;
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }

  runWhenReady(async function initBody3D() {
    const tabOrgans = document.getElementById('tab-organs');
    const organsGrid = document.getElementById('organs-grid');
    if (!tabOrgans || !organsGrid || document.getElementById('body-3d-wrapper')) return;

    // 1) إدراج واجهة المجسم ثلاثي الأبعاد تلقائياً أعلى شبكة الأعضاء
    const wrapper = document.createElement('div');
    wrapper.id = 'body-3d-wrapper';
    wrapper.className = 'relative rounded-2xl overflow-hidden border border-slate-700/60 shadow-xl mb-5';
    wrapper.style.background = 'radial-gradient(circle at 50% 35%, #162447 0%, #0b132b 70%, #070b19 100%)';
    wrapper.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/80 border-b border-slate-700/50 text-white text-xs sm:text-sm">
        <div class="flex items-center gap-2 flex-wrap">
          <span class="inline-block w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
          <span class="font-bold">مجسم جسم الإنسان 3D</span>
          <span id="organ-3d-status" class="hidden px-2.5 py-0.5 rounded-full bg-sky-500/20 border border-sky-400/40 text-sky-200 text-xs font-semibold"></span>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <button type="button" id="btn-3d-go-drugs"
                  class="hidden px-2.5 py-1 rounded-lg bg-sky-600 hover:bg-sky-500 text-xs font-bold text-white transition">
            💊 عرض الأدوية ↓
          </button>
          <button type="button" id="btn-3d-animate-all"
                  class="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600/60 text-xs text-slate-200 transition">
            تحريك جميع الأعضاء
          </button>
          <button type="button" id="btn-3d-reset"
                  class="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-xs font-semibold text-white transition">
            إعادة ضبط
          </button>
        </div>
      </div>

      <div id="body-3d-stage" class="relative w-full cursor-grab active:cursor-grabbing select-none" style="height: 410px; touch-action: none;">
        <div id="body-3d-loading" class="absolute inset-0 flex flex-col items-center justify-center text-slate-300 text-sm gap-2 px-4 text-center">
          <div class="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin"></div>
          <span>جاري تحميل مجسم جسم الإنسان ثلاثي الأبعاد...</span>
        </div>
        <div id="body-3d-tooltip"
             class="hidden absolute pointer-events-none z-20 px-3 py-1.5 rounded-xl bg-slate-900/95 border border-emerald-400/60 text-white text-xs font-bold shadow-lg">
        </div>
        <div class="absolute bottom-2.5 right-3 left-3 flex flex-wrap justify-between items-center gap-1 pointer-events-none text-[11px] text-slate-200/85">
          <span class="bg-slate-900/65 px-2.5 py-1 rounded-lg">اسحب للتدوير 360° • قرّب بالإصبع</span>
          <span class="bg-slate-900/65 px-2.5 py-1 rounded-lg">اضغط على أي عضو لعرض أدويته</span>
        </div>
      </div>
    `;
    tabOrgans.insertBefore(wrapper, organsGrid);

    const stage = document.getElementById('body-3d-stage');
    const loadingEl = document.getElementById('body-3d-loading');
    const tooltipEl = document.getElementById('body-3d-tooltip');
    const statusEl = document.getElementById('organ-3d-status');
    const resetBtn = document.getElementById('btn-3d-reset');
    const animateAllBtn = document.getElementById('btn-3d-animate-all');
    const goDrugsBtn = document.getElementById('btn-3d-go-drugs');

    goDrugsBtn.addEventListener('click', () => {
      const box = document.getElementById('organ-drugs-box');
      if (box) box.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // 2) تحميل مكتبة Three.js
    try {
      await loadScript('https://cdn.jsdelivr.net/npm/three@0.147.0/build/three.min.js');
      await loadScript('https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/controls/OrbitControls.js');
      await loadScript('https://cdn.jsdelivr.net/npm/three@0.147.0/examples/js/loaders/GLTFLoader.js');
    } catch (e) {
      loadingEl.innerHTML = '<span class="text-amber-300">يرجى الاتصال بالإنترنت في المرة الأولى لتحميل المجسم ثلاثي الأبعاد.</span>';
      return;
    }

    const THREE = window.THREE;
    if (!THREE) return;

    // 3) إعداد المشهد والكاميرا والإضاءة
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, (stage.clientWidth || 600) / 410, 0.1, 100);
    const DEFAULT_CAM_POS = new THREE.Vector3(0, 0.25, 4.15);
    const DEFAULT_TARGET = new THREE.Vector3(0, 0.15, 0);
    camera.position.copy(DEFAULT_CAM_POS);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(stage.clientWidth || 600, 410);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    stage.appendChild(renderer.domElement);

    const controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.07;
    controls.minDistance = 1.5;
    controls.maxDistance = 6.2;
    controls.target.copy(DEFAULT_TARGET);

    scene.add(new THREE.AmbientLight(0xdbeafe, 0.9));
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(2.5, 4, 3.5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x38bdf8, 0.9);
    rimLight.position.set(-3, 2, -3);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(0xfb7185, 0.7, 6);
    warmFill.position.set(0.4, 0.5, 1.2);
    scene.add(warmFill);

    const focusLight = new THREE.PointLight(0x34d399, 0, 2.5);
    scene.add(focusLight);

    // 4) تعريف الأعضاء المرتبطة بتطبيقك
    const ORGAN_META = {
      brain:     { label: 'الدماغ والأعصاب', status: '🧠 الدماغ محدّد', camOffset: [0, 1.4, 1.85], target: [0, 1.38, 0] },
      ent:       { label: 'الأنف والأذن والحنجرة', status: '👂 الأنف والأذن والحنجرة', camOffset: [0.4, 1.2, 1.85], target: [0, 1.15, 0] },
      lung:      { label: 'الرئة والتنفس', status: '🫁 الرئتان تتنفسان الآن', camOffset: [0, 0.62, 2.15], target: [0, 0.54, 0] },
      heart:     { label: 'القلب والأوعية', status: '💓 القلب ينبض الآن', camOffset: [0.35, 0.52, 1.7], target: [0.09, 0.47, 0.11] },
      stomach:   { label: 'المعدة والهضم', status: '🩺 المعدة والكبد والأمعاء', camOffset: [0.25, 0.05, 2.05], target: [0.05, 0.05, 0.08] },
      endocrine: { label: 'الغدد والسكري', status: '🦋 الغدد الصماء', camOffset: [0, 0.55, 2.15], target: [0, 0.45, 0.05] },
      kidney:    { label: 'الكلى والمسالك', status: '🫘 الكليتان تتحركان الآن', camOffset: [-0.3, -0.05, -2.0], target: [0, -0.08, -0.1] },
      joints:    { label: 'العظام والمفاصل', status: '🦴 العمود الفقري والمفاصل', camOffset: [0.9, 0.25, 2.7], target: [0, 0.15, 0] },
      skin:      { label: 'الجلد والشعر', status: '🧴 الجسم الخارجي', camOffset: [0, 0.25, 3.8], target: [0, 0.15, 0] },
      immune:    { label: 'المناعة والحمى', status: '🛡️ الطحال والمناعة', camOffset: [0.7, 0.35, 2.1], target: [0.15, 0.32, 0.05] }
    };

    const bodyRoot = new THREE.Group();
    scene.add(bodyRoot);

    const clickableMeshes = [];
    const organMaterials = {};

    function registerOrgan(organId, group, opts) {
      organMaterials[organId] = [];
      group.traverse((obj) => {
        if (obj.isMesh) {
          obj.userData.organId = organId;
          obj.userData.baseEmissive = obj.material.emissive ? obj.material.emissive.clone() : new THREE.Color(0x000000);
          obj.userData.baseOpacity = obj.material.opacity;
          obj.userData.isShell = !!(opts && opts.isShell);
          clickableMeshes.push(obj);
          organMaterials[organId].push(obj);
        }
      });
      bodyRoot.add(group);
    }

    function makeMat(color, opts = {}) {
      return new THREE.MeshPhysicalMaterial({
        color,
        roughness: opts.roughness ?? 0.38,
        metalness: opts.metalness ?? 0.05,
        clearcoat: opts.clearcoat ?? 0.45,
        clearcoatRoughness: 0.25,
        emissive: new THREE.Color(opts.emissive ?? 0x000000),
        emissiveIntensity: opts.emissiveIntensity ?? 0.1,
        transparent: opts.transparent ?? true,
        opacity: opts.opacity ?? 0.94,
        depthWrite: opts.depthWrite ?? true
      });
    }

    function addPart(group, geo, mat, pos, rot = [0, 0, 0], scale = [1, 1, 1]) {
      const m = new THREE.Mesh(geo, mat.clone());
      m.position.set(pos[0], pos[1], pos[2]);
      m.rotation.set(rot[0], rot[1], rot[2]);
      m.scale.set(scale[0], scale[1], scale[2]);
      group.add(m);
      return m;
    }

    // --- الغلاف الخارجي (skin) ---
    const skinGroup = new THREE.Group();
    const skinMat = makeMat(0x7dd3fc, { opacity: 0.14, roughness: 0.2, clearcoat: 0.8, depthWrite: false });
    addPart(skinGroup, new THREE.SphereGeometry(0.24, 32, 24), skinMat, [0, 1.38, 0], [0, 0, 0], [0.9, 1.12, 0.96]);
    addPart(skinGroup, new THREE.CylinderGeometry(0.095, 0.115, 0.24, 24), skinMat, [0, 1.08, 0]);
    addPart(skinGroup, new THREE.CylinderGeometry(0.42, 0.32, 0.72, 32), skinMat, [0, 0.56, 0], [0, 0, 0], [1, 1, 0.65]);
    addPart(skinGroup, new THREE.CylinderGeometry(0.32, 0.35, 0.64, 32), skinMat, [0, -0.08, 0], [0, 0, 0], [1, 1, 0.66]);
    addPart(skinGroup, new THREE.CapsuleGeometry(0.085, 0.62, 12, 20), skinMat, [-0.52, 0.45, 0], [0, 0, -0.14]);
    addPart(skinGroup, new THREE.CapsuleGeometry(0.085, 0.62, 12, 20), skinMat, [0.52, 0.45, 0], [0, 0, 0.14]);
    addPart(skinGroup, new THREE.CapsuleGeometry(0.135, 0.72, 12, 20), skinMat, [-0.20, -0.82, 0]);
    addPart(skinGroup, new THREE.CapsuleGeometry(0.135, 0.72, 12, 20), skinMat, [0.20, -0.82, 0]);
    registerOrgan('skin', skinGroup, { isShell: true });

    // --- الدماغ (brain) ---
    const brainGroup = new THREE.Group();
    const brainMat = makeMat(0xf4a29e, { roughness: 0.48, clearcoat: 0.3 });
    addPart(brainGroup, new THREE.SphereGeometry(0.145, 28, 22), brainMat, [-0.072, 1.41, 0.01], [0, 0, 0.1], [0.82, 0.95, 1.15]);
    addPart(brainGroup, new THREE.SphereGeometry(0.145, 28, 22), brainMat, [0.072, 1.41, 0.01], [0, 0, -0.1], [0.82, 0.95, 1.15]);
    addPart(brainGroup, new THREE.SphereGeometry(0.075, 20, 16), makeMat(0xe57373), [0, 1.29, -0.09], [0, 0, 0], [1.35, 0.75, 0.85]);
    addPart(brainGroup, new THREE.CylinderGeometry(0.032, 0.025, 0.18, 16), makeMat(0xf8bbd0), [0, 1.21, -0.03]);
    registerOrgan('brain', brainGroup);

    // --- الأنف والأذن والحنجرة (ent) ---
    const entGroup = new THREE.Group();
    const entMat = makeMat(0xfbbf24, { roughness: 0.35 });
    addPart(entGroup, new THREE.ConeGeometry(0.045, 0.12, 16), entMat, [0, 1.33, 0.20], [Math.PI * 0.42, 0, 0]);
    addPart(entGroup, new THREE.TorusGeometry(0.045, 0.016, 12, 24), entMat, [-0.22, 1.35, 0], [0, Math.PI / 2, 0]);
    addPart(entGroup, new THREE.TorusGeometry(0.045, 0.016, 12, 24), entMat, [0.22, 1.35, 0], [0, Math.PI / 2, 0]);
    addPart(entGroup, new THREE.CylinderGeometry(0.038, 0.038, 0.34, 20), makeMat(0xf59e0b), [0, 0.96, 0.05]);
    registerOrgan('ent', entGroup);

    // --- الرئتان (lung) ---
    const lungGroup = new THREE.Group();
    const rightLungPivot = new THREE.Group();
    const leftLungPivot = new THREE.Group();
    rightLungPivot.position.set(-0.22, 0.54, 0.02);
    leftLungPivot.position.set(0.22, 0.54, 0.02);
    const lungMat = makeMat(0xf472b6, { roughness: 0.42, emissive: 0x831843, emissiveIntensity: 0.08 });
    addPart(rightLungPivot, new THREE.SphereGeometry(0.18, 28, 24), lungMat, [0, 0.03, 0], [0, 0, -0.15], [0.88, 1.48, 0.85]);
    addPart(rightLungPivot, new THREE.SphereGeometry(0.13, 24, 20), lungMat, [-0.02, -0.13, 0.01], [0, 0, 0], [0.95, 0.9, 0.82]);
    addPart(leftLungPivot, new THREE.SphereGeometry(0.165, 28, 24), lungMat, [0.02, 0.04, 0], [0, 0, 0.16], [0.84, 1.44, 0.85]);
    addPart(leftLungPivot, new THREE.SphereGeometry(0.12, 24, 20), lungMat, [0.04, -0.12, 0.01], [0, 0, 0], [0.88, 0.88, 0.8]);
    lungGroup.add(rightLungPivot, leftLungPivot);
    registerOrgan('lung', lungGroup);

    // --- القلب (heart) ---
    const heartGroup = new THREE.Group();
    heartGroup.position.set(0.09, 0.47, 0.11);
    const heartPivot = new THREE.Group();
    heartGroup.add(heartPivot);
    const heartMat = makeMat(0xdc2626, { roughness: 0.25, clearcoat: 0.75, emissive: 0x991b1b, emissiveIntensity: 0.18 });
    addPart(heartPivot, new THREE.SphereGeometry(0.105, 28, 24), heartMat, [0, 0.02, 0], [0.15, 0, 0.35], [0.95, 1.25, 0.88]);
    addPart(heartPivot, new THREE.ConeGeometry(0.09, 0.16, 24), heartMat, [0.03, -0.08, 0.02], [Math.PI, 0, -0.35]);
    const aortaCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.01, 0.06, 0),
      new THREE.Vector3(-0.02, 0.18, 0.01),
      new THREE.Vector3(0.04, 0.20, -0.04),
      new THREE.Vector3(0.03, 0.02, -0.08)
    ]);
    addPart(heartPivot, new THREE.TubeGeometry(aortaCurve, 24, 0.024, 14, false), makeMat(0xb91c1c), [0, 0, 0]);
    registerOrgan('heart', heartGroup);

    // --- المعدة والكبد والأمعاء (stomach) ---
    const stomachGroup = new THREE.Group();
    addPart(stomachGroup, new THREE.SphereGeometry(0.16, 26, 22), makeMat(0x7c2d12, { roughness: 0.32 }), [-0.15, 0.16, 0.08], [0, 0, -0.28], [1.25, 0.72, 0.78]);
    const stomCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.05, 0.24, 0.08),
      new THREE.Vector3(0.16, 0.14, 0.11),
      new THREE.Vector3(0.14, 0.02, 0.12),
      new THREE.Vector3(0.03, 0.01, 0.10)
    ]);
    addPart(stomachGroup, new THREE.TubeGeometry(stomCurve, 24, 0.062, 18, false), makeMat(0xfb923c), [0, 0, 0]);
    const gutCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, -0.22, 0.07),
      new THREE.Vector3(-0.18, -0.05, 0.08),
      new THREE.Vector3(0.18, -0.06, 0.08),
      new THREE.Vector3(0.18, -0.24, 0.07),
      new THREE.Vector3(0.0, -0.28, 0.05)
    ]);
    addPart(stomachGroup, new THREE.TubeGeometry(gutCurve, 36, 0.042, 14, false), makeMat(0xfdba74), [0, 0, 0]);
    addPart(stomachGroup, new THREE.TorusKnotGeometry(0.08, 0.022, 48, 12, 2, 3), makeMat(0xfed7aa), [0, -0.15, 0.09], [0.2, 0, 0], [1.2, 0.85, 0.65]);
    registerOrgan('stomach', stomachGroup);

    // --- الغدد الصماء (endocrine) ---
    const endoGroup = new THREE.Group();
    const endoMat = makeMat(0xa855f7, { emissive: 0x581c87, emissiveIntensity: 0.15 });
    addPart(endoGroup, new THREE.SphereGeometry(0.04, 18, 16), endoMat, [-0.035, 0.99, 0.075], [0, 0, 0.2], [0.85, 1.35, 0.7]);
    addPart(endoGroup, new THREE.SphereGeometry(0.04, 18, 16), endoMat, [0.035, 0.99, 0.075], [0, 0, -0.2], [0.85, 1.35, 0.7]);
    addPart(endoGroup, new THREE.CapsuleGeometry(0.032, 0.16, 10, 16), makeMat(0xc084fc), [0.03, 0.03, 0.02], [0, 0, 1.35]);
    addPart(endoGroup, new THREE.ConeGeometry(0.032, 0.045, 12), endoMat, [-0.18, 0.05, -0.11]);
    addPart(endoGroup, new THREE.ConeGeometry(0.032, 0.045, 12), endoMat, [0.18, 0.09, -0.11]);
    registerOrgan('endocrine', endoGroup);

    // --- الكليتان والمسالك (kidney) ---
    const kidneyGroup = new THREE.Group();
    const rightKidneyPivot = new THREE.Group();
    const leftKidneyPivot = new THREE.Group();
    rightKidneyPivot.position.set(-0.18, -0.05, -0.11);
    leftKidneyPivot.position.set(0.18, -0.01, -0.11);
    const kidMat = makeMat(0x991b1b, { roughness: 0.3, clearcoat: 0.65, emissive: 0x450a0a, emissiveIntensity: 0.15 });
    addPart(rightKidneyPivot, new THREE.CapsuleGeometry(0.055, 0.095, 14, 20), kidMat, [0, 0, 0], [0, 0, -0.22], [0.85, 1.05, 0.65]);
    addPart(leftKidneyPivot, new THREE.CapsuleGeometry(0.055, 0.095, 14, 20), kidMat, [0, 0, 0], [0, 0, 0.22], [0.85, 1.05, 0.65]);
    const ureterR = new THREE.CatmullRomCurve3([new THREE.Vector3(-0.14, -0.06, -0.10), new THREE.Vector3(-0.08, -0.25, -0.02), new THREE.Vector3(-0.03, -0.40, 0.08)]);
    const ureterL = new THREE.CatmullRomCurve3([new THREE.Vector3(0.14, -0.02, -0.10), new THREE.Vector3(0.08, -0.25, -0.02), new THREE.Vector3(0.03, -0.40, 0.08)]);
    addPart(kidneyGroup, new THREE.TubeGeometry(ureterR, 18, 0.012, 8, false), makeMat(0xfca5a5), [0, 0, 0]);
    addPart(kidneyGroup, new THREE.TubeGeometry(ureterL, 18, 0.012, 8, false), makeMat(0xfca5a5), [0, 0, 0]);
    addPart(kidneyGroup, new THREE.SphereGeometry(0.072, 20, 18), makeMat(0xf87171), [0, -0.42, 0.09], [0, 0, 0], [1, 0.85, 0.9]);
    kidneyGroup.add(rightKidneyPivot, leftKidneyPivot);
    registerOrgan('kidney', kidneyGroup);

    // --- العظام والمفاصل (joints) ---
    const jointsGroup = new THREE.Group();
    const boneMat = makeMat(0xe2e8f0, { roughness: 0.45, opacity: 0.82 });
    for (let i = 0; i < 16; i++) {
      addPart(jointsGroup, new THREE.CylinderGeometry(0.042, 0.045, 0.065, 14), boneMat, [0, 0.95 - i * 0.088, -0.18]);
    }
    for (let r = 0; r < 5; r++) {
      const y = 0.72 - r * 0.095;
      const rad = 0.29 + Math.sin((r + 1) * 0.45) * 0.05;
      addPart(jointsGroup, new THREE.TorusGeometry(rad, 0.014, 10, 28, Math.PI * 1.45), boneMat, [0, y, -0.02], [Math.PI / 2, 0, -Math.PI * 0.22], [1.1, 0.65, 1]);
    }
    [[-0.44, 0.80, 0], [0.44, 0.80, 0], [-0.20, -0.42, 0], [0.20, -0.42, 0], [-0.20, -1.05, 0], [0.20, -1.05, 0]].forEach(p => {
      addPart(jointsGroup, new THREE.SphereGeometry(0.065, 16, 14), boneMat, p);
    });
    registerOrgan('joints', jointsGroup);

    // --- المناعة (immune) ---
    const immuneGroup = new THREE.Group();
    const immMat = makeMat(0x2dd4bf, { emissive: 0x0f766e, emissiveIntensity: 0.18 });
    addPart(immuneGroup, new THREE.SphereGeometry(0.075, 20, 18), immMat, [0.28, 0.16, -0.02], [0, 0, 0.3], [0.75, 1.35, 0.8]);
    addPart(immuneGroup, new THREE.SphereGeometry(0.055, 18, 16), immMat, [0, 0.70, 0.14], [0, 0, 0], [1.1, 0.9, 0.6]);
    [[-0.14, 1.05, 0.02], [0.14, 1.05, 0.02], [-0.32, 0.62, 0.04], [0.32, 0.62, 0.04]].forEach(p => {
      addPart(immuneGroup, new THREE.SphereGeometry(0.026, 12, 12), immMat, p);
    });
    registerOrgan('immune', immuneGroup);

    // 5) تمييز العضو المحدد والتركيز عليه
    let activeOrganId = null;
    let animateAll = false;
    let camTransition = null;

    function updateVisualHighlight(selectedId) {
      Object.entries(organMaterials).forEach(([id, meshes]) => {
        const isSelected = id === selectedId;
        meshes.forEach((mesh) => {
          const mat = mesh.material;
          if (!selectedId) {
            mat.opacity = mesh.userData.baseOpacity;
            mat.emissive.copy(mesh.userData.baseEmissive);
            mat.emissiveIntensity = 0.12;
          } else if (isSelected) {
            mat.opacity = mesh.userData.isShell ? 0.36 : 1.0;
            mat.emissive.setHex(mesh.userData.isShell ? 0x38bdf8 : 0x34d399);
            mat.emissiveIntensity = mesh.userData.isShell ? 0.45 : 0.44;
          } else {
            mat.opacity = mesh.userData.isShell ? 0.08 : 0.24;
            mat.emissive.copy(mesh.userData.baseEmissive);
            mat.emissiveIntensity = 0.03;
          }
        });
      });

      if (selectedId && ORGAN_META[selectedId]) {
        const meta = ORGAN_META[selectedId];
        statusEl.textContent = meta.status;
        statusEl.classList.remove('hidden');
        goDrugsBtn.classList.remove('hidden');
        focusLight.position.set(meta.target[0], meta.target[1], meta.target[2]);
        focusLight.intensity = 2.0;
        camTransition = {
          pos: new THREE.Vector3(meta.camOffset[0], meta.camOffset[1], meta.camOffset[2]),
          target: new THREE.Vector3(meta.target[0], meta.target[1], meta.target[2])
        };
      } else {
        statusEl.classList.add('hidden');
        goDrugsBtn.classList.add('hidden');
        focusLight.intensity = 0;
      }
    }

    function resize3D() {
      const w = stage.clientWidth || 600;
      const h = stage.clientHeight || 410;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    }

    // ربط تلقائي بدوال الموقع الحالية بدون الحاجة لتعديل الكود الأصلي
    if (typeof window.switchTab === 'function') {
      const origSwitchTab = window.switchTab;
      window.switchTab = function (tab) {
        origSwitchTab.apply(this, arguments);
        if (tab === 'organs') setTimeout(resize3D, 30);
      };
    }

    if (typeof window.selectOrgan === 'function') {
      const origSelectOrgan = window.selectOrgan;
      window.selectOrgan = function (id) {
        origSelectOrgan.apply(this, arguments);
        activeOrganId = id;
        updateVisualHighlight(id);
      };
    }

    resetBtn.addEventListener('click', () => {
      activeOrganId = null;
      updateVisualHighlight(null);
      camTransition = { pos: DEFAULT_CAM_POS.clone(), target: DEFAULT_TARGET.clone() };
    });

    animateAllBtn.addEventListener('click', () => {
      animateAll = !animateAll;
      animateAllBtn.textContent = animateAll ? 'إيقاف الحركة الجماعية' : 'تحريك جميع الأعضاء';
      animateAllBtn.classList.toggle('bg-emerald-600', animateAll);
    });

    // 6) النقر بالماوس أو اللمس
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPos = { x: 0, y: 0 };

    function getHitOrgan(clientX, clientY) {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(clickableMeshes, false);
      return hits.find(h => !h.object.userData.isShell) || hits[0] || null;
    }

    renderer.domElement.addEventListener('pointerdown', (e) => {
      downPos = { x: e.clientX, y: e.clientY };
      camTransition = null;
    });

    renderer.domElement.addEventListener('pointerup', (e) => {
      if (Math.hypot(e.clientX - downPos.x, e.clientY - downPos.y) > 8) return;
      const hit = getHitOrgan(e.clientX, e.clientY);
      if (hit && typeof window.selectOrgan === 'function') {
        window.selectOrgan(hit.object.userData.organId);
      }
    });

    renderer.domElement.addEventListener('pointermove', (e) => {
      const hit = getHitOrgan(e.clientX, e.clientY);
      if (hit) {
        const organId = hit.object.userData.organId;
        const rect = stage.getBoundingClientRect();
        tooltipEl.textContent = ORGAN_META[organId]?.label || organId;
        tooltipEl.style.left = Math.min(e.clientX - rect.left + 12, rect.width - 140) + 'px';
        tooltipEl.style.top = Math.max(e.clientY - rect.top - 34, 8) + 'px';
        tooltipEl.classList.remove('hidden');
        renderer.domElement.style.cursor = 'pointer';
      } else {
        tooltipEl.classList.add('hidden');
        renderer.domElement.style.cursor = 'grab';
      }
    });

    // 7) الحركات الحيوية (القلب ينبض، الرئتان تتنفسان، الكليتان تتحركان)
    const clock = new THREE.Clock();
    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // نبض القلب
      const heartActive = animateAll || activeOrganId === 'heart';
      const beatCycle = (t * 1.25) % 1;
      const lub = Math.exp(-Math.pow((beatCycle - 0.14) / 0.055, 2));
      const dub = Math.exp(-Math.pow((beatCycle - 0.30) / 0.05, 2)) * 0.65;
      const beatStrength = heartActive ? (lub + dub) : (lub + dub) * 0.22;
      const hScale = 1 + beatStrength * (heartActive ? 0.18 : 0.04);
      heartPivot.scale.set(hScale, hScale, hScale);
      if (activeOrganId === 'heart' && organMaterials.heart) {
        organMaterials.heart.forEach(m => {
          m.material.emissive.setHex(0xff1e42);
          m.material.emissiveIntensity = 0.25 + beatStrength * 0.95;
        });
      }

      // تنفس الرئتين
      const lungActive = animateAll || activeOrganId === 'lung';
      const breathWave = 0.5 - 0.5 * Math.cos(t * (lungActive ? 2.1 : 1.1));
      const breathAmp = lungActive ? 0.13 : 0.025;
      rightLungPivot.scale.set(1 + breathWave * breathAmp, 1 + breathWave * breathAmp * 0.7, 1 + breathWave * breathAmp);
      leftLungPivot.scale.set(1 + breathWave * breathAmp, 1 + breathWave * breathAmp * 0.7, 1 + breathWave * breathAmp);
      if (activeOrganId === 'lung' && organMaterials.lung) {
        organMaterials.lung.forEach(m => {
          m.material.emissive.setHex(0xf472b6);
          m.material.emissiveIntensity = 0.2 + breathWave * 0.55;
        });
      }

      // حركة الكليتين
      const kidneyActive = animateAll || activeOrganId === 'kidney';
      if (kidneyActive) {
        const kWave = Math.sin(t * 2.8);
        rightKidneyPivot.position.y = -0.05 + kWave * 0.026;
        leftKidneyPivot.position.y = -0.01 - kWave * 0.026;
        rightKidneyPivot.rotation.z = kWave * 0.08;
        leftKidneyPivot.rotation.z = -kWave * 0.08;
        const kPulse = 1 + Math.abs(kWave) * 0.06;
        rightKidneyPivot.scale.set(kPulse, kPulse, kPulse);
        leftKidneyPivot.scale.set(kPulse, kPulse, kPulse);
      } else {
        rightKidneyPivot.position.y = -0.05;
        leftKidneyPivot.position.y = -0.01;
        rightKidneyPivot.rotation.z = 0;
        leftKidneyPivot.rotation.z = 0;
        rightKidneyPivot.scale.set(1, 1, 1);
        leftKidneyPivot.scale.set(1, 1, 1);
      }

      if (camTransition) {
        camera.position.lerp(camTransition.pos, 0.08);
        controls.target.lerp(camTransition.target, 0.08);
        if (camera.position.distanceTo(camTransition.pos) < 0.03) camTransition = null;
      }

      controls.update();
      renderer.render(scene, camera);
    }

    if (window.ResizeObserver) {
      new ResizeObserver(resize3D).observe(stage);
    }
    loadingEl.classList.add('hidden');
    animate();
  });
})();