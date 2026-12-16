import { useEffect, useRef } from 'react';
import {
  AdditiveBlending,
  BufferGeometry,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  Line,
  LineBasicMaterial,
  LineSegments,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  Quaternion,
  RingGeometry,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  SRGBColorSpace,
  Texture,
  Vector3,
  WebGLRenderer,
} from 'three';
import { indiaOutline } from '../data/indiaOutline';
import { journeyChapters } from '../data/portfolioData';
import { loadAtlasImage } from '../lib/globeAssets';

const RADIUS = 1;
const FRONT = new Vector3(0, 0, 1);
const X_AXIS = new Vector3(1, 0, 0);
const Y_AXIS = new Vector3(0, 1, 0);
const DEG = Math.PI / 180;

/* Hero framing: far enough back that the full sphere and its atmosphere stay
   inside the stage, with a small margin for the glow. */
const CAMERA_FOV = 38;
const SPHERE_RADIUS = 1.035;
const HERO_SPIN = 0.11;
const HERO_PITCH = journeyChapters[0].coordinates[0] * DEG;

/** Fit the whole sphere inside both axes, even in a tall/narrow column. */
const heroDistanceFor = (aspect) => {
  const vFov = CAMERA_FOV * DEG;
  const hFov = 2 * Math.atan(Math.tan(vFov / 2) * Math.max(aspect, 0.2));
  return (SPHERE_RADIUS * 1.05) / Math.sin(Math.min(vFov, hFov) / 2);
};

/** Nearest equivalent angle so the globe always takes the short way round. */
const shortestAngle = (from, to) =>
  to + Math.PI * 2 * Math.round((from - to) / (Math.PI * 2));

const latLonToVector = (lat, lon, radius = RADIUS) => {
  const phi = (90 - lat) * DEG;
  const theta = (lon + 180) * DEG;
  return new Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
};

const damp = (current, target, lambda, dt) =>
  current + (target - current) * (1 - Math.exp(-lambda * dt));

const earthVertex = `
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const earthFragment = `
  uniform sampler2D uMap;
  uniform vec3 uOcean;
  uniform vec3 uLand;
  uniform vec3 uCoast;
  uniform vec3 uRim;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vView;

  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(-vView);
    vec3 map = texture2D(uMap, vUv).rgb;
    float land = smoothstep(0.32, 0.62, map.r);
    float coast = smoothstep(0.18, 0.55, map.g);
    float ocean = map.b;

    vec3 lightDir = normalize(vec3(-0.55, 0.72, 0.85));
    float diffuse = clamp(dot(n, lightDir), 0.0, 1.0);

    vec3 base = mix(uOcean, uLand, land);
    vec3 color = base * (0.46 + 0.68 * diffuse);

    color += uCoast * coast * (0.18 + 0.22 * diffuse);

    vec3 halfDir = normalize(lightDir + viewDir);
    float spec = pow(max(dot(n, halfDir), 0.0), 34.0) * ocean * 0.16;
    color += vec3(spec);

    float rim = pow(1.0 - max(dot(n, viewDir), 0.0), 3.2);
    color += uRim * rim * 0.24;

    gl_FragColor = vec4(color, 1.0);
  }
`;

const atmosphereVertex = `
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vView = mv.xyz;
    gl_Position = projectionMatrix * mv;
  }
`;

const atmosphereFragment = `
  uniform vec3 uColor;
  uniform float uStrength;
  varying vec3 vNormal;
  varying vec3 vView;
  void main() {
    vec3 n = normalize(vNormal);
    vec3 viewDir = normalize(-vView);
    float rim = pow(1.0 - abs(dot(n, viewDir)), 2.4);
    gl_FragColor = vec4(uColor, rim * uStrength);
  }
`;

function graticuleGeometry(radius) {
  const positions = [];

  for (let lat = -60; lat <= 60; lat += 30) {
    for (let lon = -180; lon < 180; lon += 4) {
      const a = latLonToVector(lat, lon, radius);
      const b = latLonToVector(lat, lon + 4, radius);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  for (let lon = -150; lon <= 150; lon += 30) {
    for (let lat = -88; lat < 88; lat += 4) {
      const a = latLonToVector(lat, lon, radius);
      const b = latLonToVector(lat + 4, lon, radius);
      positions.push(a.x, a.y, a.z, b.x, b.y, b.z);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  return geometry;
}

function indiaLines(radius) {
  const group = new Group();
  const material = new LineBasicMaterial({
    color: new Color('#c8f25a'),
    transparent: true,
    opacity: 0,
    depthWrite: false,
  });

  indiaOutline.forEach((loop) => {
    const points = loop.map(([lat, lon]) => latLonToVector(lat, lon, radius));
    points.push(points[0].clone());
    const geometry = new BufferGeometry().setFromPoints(points);
    group.add(new Line(geometry, material));
  });

  return { group, material };
}

export default function GlobeScene({
  activeStep = 0,
  reducedMotion = false,
  mode = 'journey',
  onReady,
}) {
  const containerRef = useRef(null);
  const apiRef = useRef(null);
  const stepRef = useRef(activeStep);
  const reducedRef = useRef(reducedMotion);
  const modeRef = useRef(mode);
  const onReadyRef = useRef(onReady);

  useEffect(() => {
    onReadyRef.current = onReady;
  }, [onReady]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const mobile = window.matchMedia('(max-width: 767px)').matches;
    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: !mobile,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1 : 1.7));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = SRGBColorSpace;

    const canvas = renderer.domElement;
    canvas.className = 'globe-canvas';
    canvas.style.opacity = '0';
    container.appendChild(canvas);

    const scene = new Scene();
    const camera = new PerspectiveCamera(CAMERA_FOV, 1, 0.1, 50);
    camera.position.set(0, 0, 4.2);

    const autoGroup = new Group();
    const dragGroup = new Group();
    const worldGroup = new Group();
    dragGroup.rotation.order = 'YXZ';
    scene.add(autoGroup);
    autoGroup.add(dragGroup);
    dragGroup.add(worldGroup);

    const markReady = () => onReadyRef.current?.();
    let disposed = false;

    /* A blank texture keeps the material valid while the shared atlas decodes.
       The CSS placeholder beneath the canvas covers this first frame. */
    const texture = new Texture();
    loadAtlasImage()
      .then((image) => {
        if (disposed) return;
        texture.image = image;
        texture.needsUpdate = true;
        texture.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy());
        container.dataset.loaded = 'true';
        canvas.style.opacity = '1';
        renderFrame(0, true);
        markReady();
      })
      .catch(() => {
        /* Keep the poster/placeholder visible rather than an endless loader. */
        if (!disposed) markReady();
      });

    const earthMaterial = new ShaderMaterial({
      uniforms: {
        uMap: { value: texture },
        uOcean: { value: new Color('#0a0f0b') },
        uLand: { value: new Color('#222a1f') },
        uCoast: { value: new Color('#efeadd') },
        uRim: { value: new Color('#c8f25a') },
      },
      vertexShader: earthVertex,
      fragmentShader: earthFragment,
    });

    const earth = new Mesh(
      new SphereGeometry(RADIUS, mobile ? 48 : 96, mobile ? 36 : 64),
      earthMaterial
    );
    worldGroup.add(earth);

    const atmosphere = new Mesh(
      new SphereGeometry(RADIUS * 1.035, 64, 48),
      new ShaderMaterial({
        uniforms: {
          uColor: { value: new Color('#c8f25a') },
          uStrength: { value: 0.3 },
        },
        vertexShader: atmosphereVertex,
        fragmentShader: atmosphereFragment,
        transparent: true,
        blending: AdditiveBlending,
        depthWrite: false,
      })
    );
    scene.add(atmosphere);

    const grid = new LineSegments(
      graticuleGeometry(RADIUS * 1.0015),
      new LineBasicMaterial({
        color: new Color('#efeadd'),
        transparent: true,
        opacity: 0.07,
        depthWrite: false,
      })
    );
    worldGroup.add(grid);

    const { group: countryLines, material: countryMaterial } = indiaLines(RADIUS * 1.004);
    worldGroup.add(countryLines);

    const pinPosition = new Vector3();

    const pin = new Group();
    pinPosition.copy(
      latLonToVector(
        journeyChapters[0].coordinates[0],
        journeyChapters[0].coordinates[1],
        RADIUS
      )
    );
    pin.position.copy(pinPosition);
    pin.quaternion.setFromUnitVectors(FRONT, pinPosition.clone().normalize());
    worldGroup.add(pin);

    const pinDot = new Mesh(
      new SphereGeometry(0.013, 16, 16),
      new MeshBasicMaterial({ color: new Color('#c8f25a'), transparent: true })
    );
    pin.add(pinDot);

    const pinCore = new Mesh(
      new SphereGeometry(0.005, 12, 12),
      new MeshBasicMaterial({ color: new Color('#f6f2e7') })
    );
    pin.add(pinCore);

    const pulse = new Mesh(
      new RingGeometry(0.026, 0.031, 48),
      new MeshBasicMaterial({
        color: new Color('#c8f25a'),
        transparent: true,
        opacity: 0.7,
        depthWrite: false,
        side: DoubleSide,
      })
    );
    pin.add(pulse);

    const halo = new Mesh(
      new RingGeometry(0.038, 0.04, 48),
      new MeshBasicMaterial({
        color: new Color('#efeadd'),
        transparent: true,
        opacity: 0.25,
        depthWrite: false,
        side: DoubleSide,
      })
    );
    pin.add(halo);

    const label = document.createElement('div');
    label.className = 'globe-label mono';
    label.setAttribute('aria-hidden', 'true');
    container.appendChild(label);

    const anchor = new Vector3();
    const projected = new Vector3();

    let targetYaw = 0;
    let targetPitch = 0;
    let currentYaw = 0;
    let currentPitch = 0;
    let targetDistance = 4.2;
    let currentDistance = 4.2;
    let heroDistance = heroDistanceFor(1);
    let autoYaw = 0;
    let dragYaw = 0;
    let dragPitch = 0;
    let dragging = false;
    let lastPointer = { x: 0, y: 0 };
    let pointer = { x: 0, y: 0 };
    let visible = true;
    let labelAlpha = 0;
    let step = stepRef.current;
    let hero = modeRef.current === 'hero';
    let elapsed = 0;
    let last = 0;
    let frame = 0;

    const pitchQuat = new Quaternion();
    const yawQuat = new Quaternion();

    /**
     * North-up orientation: yaw about Y centres the longitude, pitch about X
     * centres the latitude. Building the rotation this way (instead of a
     * shortest-arc quaternion to the point) guarantees the map is never
     * rolled sideways or upside down.
     */
    const applyOrientation = () => {
      pitchQuat.setFromAxisAngle(X_AXIS, currentPitch);
      yawQuat.setFromAxisAngle(Y_AXIS, currentYaw);
      worldGroup.quaternion.copy(pitchQuat).multiply(yawQuat);
    };

    const applyStep = (next, snap = false) => {
      step = Math.max(0, Math.min(journeyChapters.length - 1, next));
      const chapter = journeyChapters[step];

      targetYaw = shortestAngle(
        currentYaw,
        -Math.PI / 2 - chapter.coordinates[1] * DEG
      );
      targetPitch = chapter.coordinates[0] * DEG;
      targetDistance = mobile ? chapter.zoom + 0.35 : chapter.zoom;

      const showPin = Boolean(chapter.pin);
      if (showPin) {
        pinPosition.copy(
          latLonToVector(chapter.coordinates[0], chapter.coordinates[1], RADIUS)
        );
        pin.position.copy(pinPosition);
        pin.quaternion.setFromUnitVectors(FRONT, pinPosition.clone().normalize());
      }
      pin.visible = showPin;
      pulse.visible = showPin;
      halo.visible = showPin;
      countryMaterial.opacity = step === 0 ? 0.78 : step === 3 ? 0.4 : 0.22;
      label.style.display = step === 3 ? 'none' : 'block';

      anchor.copy(
        showPin
          ? pinPosition
          : latLonToVector(chapter.coordinates[0], chapter.coordinates[1], RADIUS)
      );

      label.textContent =
        step === 0
          ? 'Uttar Pradesh · 26.8000° N 82.7400° E'
          : step === 1 || step === 2
            ? 'Nashik · 20.0110° N 73.7903° E'
            : 'Next coordinate · open';
      labelAlpha = 1;

      if (snap || reducedRef.current) {
        currentYaw = targetYaw;
        currentPitch = targetPitch;
        applyOrientation();
        currentDistance = targetDistance;
        autoYaw = 0;
        dragYaw = 0;
        dragPitch = 0;
        autoGroup.rotation.y = 0;
        dragGroup.rotation.set(0, 0, 0);
        camera.position.set(0, 0, currentDistance);
        camera.lookAt(0, 0, 0);
        updateLabel();
        renderer.render(scene, camera);
      }
    };

    const updateLabel = () => {
      container.dataset.ready = 'true';
      if (!label) return;
      scene.updateMatrixWorld(true);
      camera.updateMatrixWorld();
      projected.copy(anchor).applyMatrix4(worldGroup.matrixWorld);
      const world = projected.clone();
      projected.project(camera);

      const facing = world.clone().normalize().dot(camera.position.clone().normalize());

      const x = (projected.x * 0.5 + 0.5) * container.clientWidth;
      const y = (-projected.y * 0.5 + 0.5) * container.clientHeight;
      const onScreen = projected.z < 1 && x > -40 && x < container.clientWidth + 40;

      label.style.transform = `translate(-50%, -140%) translate(${x}px, ${y}px)`;
      label.style.opacity =
        labelAlpha > 0 && onScreen && facing > 0.05 ? String(labelAlpha) : '0';
    };

    const renderFrame = (dt, force = false) => {
      if (!force && (!visible || document.hidden)) return;

      elapsed += dt;

      if (hero) {
        /* The hero globe turns continuously. The journey view keeps its own
           chapter-centred sway below, so this speed never leaks into it. */
        if (!dragging && !reducedRef.current) {
          currentYaw += HERO_SPIN * (dt || 0.016);
          if (currentYaw > Math.PI * 2) currentYaw -= Math.PI * 2;
        }
        targetYaw = currentYaw;
        targetPitch = HERO_PITCH;
        autoYaw = damp(autoYaw, 0, 3, dt || 0.016);
      } else if (!dragging) {
        /* Slow sway around the chapter-centred view. Unlike an endless drift it
           never carries the active pin toward the back of the globe, so the
           selected location stays on the front-facing hemisphere while the card
           for it is on screen. */
        autoYaw = damp(autoYaw, Math.sin(elapsed * 0.16) * 0.24, 1.4, dt || 0.016);
      }
      autoGroup.rotation.y = autoYaw;

      if (!dragging) {
        /* If a drag has left the active pin round the back, unwind that offset
           faster than the usual relaxed return so the card and marker stay
           together. */
        let returnRate = 0.35;
        if (pin.visible) {
          scene.updateMatrixWorld(true);
          projected.copy(anchor).applyMatrix4(worldGroup.matrixWorld).normalize();
          const facing = projected.dot(camera.position.clone().normalize());
          if (facing < 0.32) returnRate = 1.8;
        }
        dragYaw = damp(shortestAngle(0, dragYaw), 0, returnRate, dt || 1);
        dragPitch = damp(dragPitch, 0, returnRate, dt || 1);
        dragGroup.rotation.set(dragPitch, dragYaw, 0);
      }

      const ease = reducedRef.current ? 1 : 1 - Math.exp(-3.4 * (dt || 0.016));
      currentYaw += (targetYaw - currentYaw) * ease;
      currentPitch += (targetPitch - currentPitch) * ease;
      applyOrientation();

      currentDistance = damp(currentDistance, targetDistance, 2.6, dt || 1);
      camera.position.x = pointer.x * 0.05;
      camera.position.y = -pointer.y * 0.04;
      camera.position.z = currentDistance;
      camera.lookAt(0, 0, 0);

      const beat = 1 + Math.sin(elapsed * 1.8) * 0.16;
      if (pulse.visible) {
        pulse.scale.setScalar(reducedRef.current ? 1 : beat);
        pulse.material.opacity = reducedRef.current ? 0.65 : 0.55 + Math.sin(elapsed * 1.8) * 0.2;
      }

      labelAlpha = damp(labelAlpha, 1, 4, dt || 1);
      updateLabel();
      renderer.render(scene, camera);
    };

    const tick = (now) => {
      frame = requestAnimationFrame(tick);
      if (!visible || document.hidden) {
        last = now;
        return;
      }
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
      last = now;
      renderFrame(dt);
    };

    const start = () => {
      if (reducedRef.current) {
        renderFrame(0, true);
        return;
      }
      if (!frame) {
        last = 0;
        frame = requestAnimationFrame(tick);
      }
    };

    const stop = () => {
      if (frame) {
        cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const resize = () => {
      const { clientWidth: width, clientHeight: height } = container;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      if (hero) {
        heroDistance = heroDistanceFor(camera.aspect);
        targetDistance = heroDistance;
        currentDistance = heroDistance;
      }
      renderFrame(0, true);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    const intersection = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) start();
        else stop();
      },
      { threshold: 0.02 }
    );
    intersection.observe(container);

    const onVisibility = () => {
      if (!document.hidden && visible) start();
    };
    document.addEventListener('visibilitychange', onVisibility);

    const onPointerMove = (event) => {
      if (event.pointerType === 'mouse') {
        const rect = container.getBoundingClientRect();
        pointer = {
          x: ((event.clientX - rect.left) / rect.width) * 2 - 1,
          y: ((event.clientY - rect.top) / rect.height) * 2 - 1,
        };
      }
      if (!dragging) return;
      const dx = event.clientX - lastPointer.x;
      const dy = event.clientY - lastPointer.y;
      lastPointer = { x: event.clientX, y: event.clientY };
      const factor = event.pointerType === 'mouse' ? 0.0045 : 0.0062;
      dragYaw += dx * factor;
      dragPitch = Math.max(-0.7, Math.min(0.7, dragPitch + dy * factor));
      dragGroup.rotation.set(dragPitch, dragYaw, 0);
      labelAlpha = 0;
      renderFrame(0, true);
    };

    const onPointerDown = (event) => {
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      dragging = true;
      lastPointer = { x: event.clientX, y: event.clientY };
      container.dataset.dragging = 'true';
      if (event.pointerType !== 'mouse') {
        try {
          container.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is best-effort; dragging still works without it.
        }
      }
    };

    const onPointerUp = (event) => {
      if (event?.pointerId != null && container.hasPointerCapture?.(event.pointerId)) {
        container.releasePointerCapture(event.pointerId);
      }
      if (!dragging) return;
      dragging = false;
      container.dataset.dragging = 'false';
      labelAlpha = 1;
      renderFrame(0, true);
    };

    container.addEventListener('pointermove', onPointerMove);
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointerup', onPointerUp);
    window.addEventListener('pointercancel', onPointerUp);
    window.addEventListener('blur', onPointerUp);

    resize();

    const applyHero = (snap = false) => {
      hero = true;
      pin.visible = false;
      pulse.visible = false;
      halo.visible = false;
      countryMaterial.opacity = 0.42;
      label.style.display = 'none';
      labelAlpha = 0;
      targetDistance = heroDistance;
      targetPitch = HERO_PITCH;
      if (snap) {
        currentPitch = HERO_PITCH;
        targetYaw = currentYaw;
        currentDistance = heroDistance;
        autoYaw = 0;
        autoGroup.rotation.y = 0;
        applyOrientation();
        camera.position.set(0, 0, currentDistance);
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      }
    };

    const enterJourney = (snap = false) => {
      hero = false;
      applyStep(step, snap || reducedRef.current);
      labelAlpha = 0;
    };

    if (hero) {
      currentYaw = -Math.PI / 2 - journeyChapters[0].coordinates[1] * DEG;
      currentPitch = HERO_PITCH;
      targetYaw = currentYaw;
      applyHero(true);
    } else {
      applyStep(stepRef.current, true);
      /* On first arrival, ease the zoom into the focus instead of snapping. */
      if (!reducedRef.current) {
        currentYaw = targetYaw;
        currentPitch = targetPitch;
        applyOrientation();
        currentDistance = targetDistance + 1.1;
        camera.position.set(0, 0, currentDistance);
        renderer.render(scene, camera);
      }
    }
    start();

    apiRef.current = {
      setStep: (next) => {
        if (hero) {
          step = Math.max(0, Math.min(journeyChapters.length - 1, next));
          return;
        }
        if (next === step) return;
        applyStep(next, reducedRef.current);
        labelAlpha = 0;
      },
      setReduced: (value) => {
        if (value) {
          stop();
          if (hero) {
            renderFrame(0, true);
          } else {
            applyStep(step, true);
          }
        } else {
          start();
        }
      },
      setMode: (next) => {
        if (next === (hero ? 'hero' : 'journey')) return;
        if (next === 'hero') {
          applyHero(false);
        } else {
          enterJourney(false);
        }
        renderFrame(0, true);
      },
    };

    return () => {
      disposed = true;
      stop();
      resizeObserver.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', onVisibility);
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('pointercancel', onPointerUp);
      window.removeEventListener('blur', onPointerUp);

      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      texture.dispose();
      renderer.dispose();
      canvas.remove();
      label.remove();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => {
    stepRef.current = activeStep;
    apiRef.current?.setStep(activeStep);
  }, [activeStep]);

  useEffect(() => {
    reducedRef.current = reducedMotion;
    apiRef.current?.setReduced(reducedMotion);
  }, [reducedMotion]);

  useEffect(() => {
    modeRef.current = mode;
    apiRef.current?.setMode(mode);
  }, [mode]);

  return <div ref={containerRef} className="globe-canvas-wrap" aria-hidden="true" />;
}
