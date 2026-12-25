// Starts the Unity map, makes it fill the browser window, and keeps the page around it scrollable.
{
  const $ = (id) => document.getElementById(id);
  const stage = $('stage'), view = $('view'), canvas = $('unity-canvas'), key = $('key'), full = $('full');
  const loading = $('loading'), track = $('track'), train = $('train'), status = $('status');
  const isFull = () => document.fullscreenElement === stage;

  // Unity scales the map by the height of the canvas and centers it. In canvas heights: the map with its title needs a
  // width of 1.5. The color legend stands far to the right, so a centered canvas needs 2.25 to show it. The left part
  // of such a canvas is empty, so a window of 1.87 is enough when the canvas is moved to the left.
  const MAP = 1.5, WITH_LEGEND = 1.87, CENTERED = 2.25;

  function layout() {
    const w = document.documentElement.clientWidth, h = window.innerHeight;
    key.hidden = false;
    const strip = key.offsetHeight;
    let high, wide = w;
    if (w / WITH_LEGEND >= h - strip) {
      // Wide window: the legend of the map itself is visible.
      key.hidden = true;
      high = Math.min(h, Math.floor(w / WITH_LEGEND));
      wide = Math.max(w, Math.ceil(high * CENTERED));
    } else {
      // Narrow window: the legend stands below the map.
      high = Math.min(h - strip, Math.floor(w / MAP));
    }
    view.style.height = high + 'px';
    canvas.style.width = wide + 'px';
    canvas.style.height = high + 'px';
    canvas.style.left = w - wide + 'px';
    stage.classList.toggle('small', high < 380);
  }
  layout();
  addEventListener('resize', layout);
  new ResizeObserver(layout).observe(document.body); // the scroll bar coming or going changes the width, too
  document.fonts.ready.then(layout);

  // Unity would use every turn of the wheel to zoom, and the page could not scroll. Ctrl (or a pinch on a touchpad)
  // zooms the map; in full screen the wheel alone does.
  view.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey && !isFull()) e.stopPropagation();
  }, { capture: true, passive: true });
  // Without this, a finger on the map could not scroll the page. A tap still reaches Unity, as a mouse click.
  for (const type of ['touchstart', 'touchmove', 'touchend', 'touchcancel']) {
    view.addEventListener(type, (e) => e.stopPropagation(), { capture: true, passive: true });
  }

  // Unity would swallow Space and the arrow keys for the whole page. The map itself uses no keys.
  for (const type of ['keydown', 'keypress', 'keyup']) {
    addEventListener(type, (e) => e.stopImmediatePropagation(), { capture: true });
  }

  if (document.fullscreenEnabled) {
    full.hidden = false;
    full.onclick = () => (isFull() ? document.exitFullscreen() : stage.requestFullscreen()).catch(() => {});
    // Unity must not see this event: it would force the size of the screen on the canvas and distort the map.
    addEventListener('fullscreenchange', (e) => {
      e.stopImmediatePropagation();
      full.textContent = isFull() ? 'Exit full screen' : 'Full screen';
      layout();
    }, { capture: true });
  }

  const failed = (why) => {
    console.error(why);
    loading.hidden = false;
    status.textContent = 'The map could not start in this browser. Try reloading the page, or open it on a computer.';
  };
  const build = 'Build/WebGL_MarkovMetroSeirModel';
  const script = document.createElement('script');
  script.src = build + '.loader.js';
  script.onerror = () => failed('The Unity loader did not load.');
  script.onload = () => {
    createUnityInstance(canvas, {
      dataUrl: build + '.data.unityweb',
      frameworkUrl: build + '.framework.js.unityweb',
      codeUrl: build + '.wasm.unityweb',
      streamingAssetsUrl: 'StreamingAssets',
      companyName: 'Kenz LLC',
      productName: 'MarkovMetroGraph',
      productVersion: '.2',
      showBanner: (message, type) => (type === 'error' ? failed(message) : console.warn(message)),
    }, (progress) => {
      const percent = Math.round(progress * 100);
      train.style.left = percent + '%';
      track.setAttribute('aria-valuenow', percent);
    }).then(() => { loading.hidden = true; }, failed);
  };
  document.body.append(script);
}
