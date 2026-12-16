const ATLAS_URL = '/globe/earth-lossy.webp';

let atlasPromise = null;
let scenePromise = null;
let webglSupport = null;

/** Test WebGL once, then reuse the answer for both globe sections. */
export function supportsWebGL() {
  if (webglSupport !== null) return webglSupport;
  try {
    const canvas = document.createElement('canvas');
    webglSupport = Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    webglSupport = false;
  }
  return webglSupport;
}

/**
 * The hero and journey globes use the same atlas. Keeping one image promise
 * means the browser decodes it once and both scenes share the decoded bitmap
 * instead of racing two identical requests.
 */
export function loadAtlasImage() {
  if (!atlasPromise) {
    atlasPromise = new Promise((resolve, reject) => {
      const image = new Image();
      image.decoding = 'async';
      image.onload = () => {
        if (typeof image.decode === 'function') {
          image.decode().then(
            () => resolve(image),
            () => resolve(image)
          );
        } else {
          resolve(image);
        }
      };
      image.onerror = reject;
      image.src = ATLAS_URL;
    });
  }
  return atlasPromise;
}

/**
 * Warm the atlas and the WebGL chunk while the page is idle so the globe is
 * already prepared by the time either section is reached.
 */
export function preloadGlobe() {
  loadAtlasImage().catch(() => {});

  const idle =
    typeof window.requestIdleCallback === 'function'
      ? window.requestIdleCallback
      : (callback) => window.setTimeout(callback, 900);

  idle(
    () => {
      if (!scenePromise) scenePromise = import('../components/GlobeScene');
      scenePromise.catch(() => {
        scenePromise = null;
      });
    },
    { timeout: 2500 }
  );
}
