// Pan and zoom for one image inside a stage: wheel, pinch, drag, double-click.
// The image is resized rather than scaled, so browsers redraw it sharp at every step.
export function createZoom(stage, img) {
  const pointers = new Map();
  let base = { w: 0, h: 0 }; // size when fitted
  let natural = 0; // width of the sharpest file loaded so far
  let scale = 1;
  let x = 0;
  let y = 0;
  let dragged = false;

  const maxScale = () => Math.max(4, (natural * 1.5) / (base.w || 1));
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  function draw() {
    const w = base.w * scale;
    const h = base.h * scale;
    const { clientWidth: sw, clientHeight: sh } = stage;
    // Center when it fits; otherwise keep at least part of every edge reachable.
    x = w <= sw ? (sw - w) / 2 : clamp(x, sw * 0.6 - w, sw * 0.4);
    y = h <= sh ? (sh - h) / 2 : clamp(y, sh * 0.6 - h, sh * 0.4);
    img.style.width = `${w}px`;
    img.style.height = `${h}px`;
    img.style.transform = `translate(${x}px, ${y}px)`;
    stage.classList.toggle('is-zoomed', scale > 1.01);
  }

  function measure() {
    if (!img.naturalWidth) return;
    const pad = Math.min(stage.clientWidth, stage.clientHeight) * 0.07;
    const k = Math.min(
      (stage.clientWidth - pad * 2) / img.naturalWidth,
      (stage.clientHeight - pad * 2) / img.naturalHeight
    );
    base = { w: img.naturalWidth * k, h: img.naturalHeight * k };
  }

  function zoomAt(factor, cx, cy) {
    const next = clamp(scale * factor, 1, maxScale());
    const k = next / scale;
    x = cx - (cx - x) * k;
    y = cy - (cy - y) * k;
    scale = next;
    draw();
  }

  const local = (e) => {
    const r = stage.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top];
  };
  const by = (factor) => zoomAt(factor, stage.clientWidth / 2, stage.clientHeight / 2);

  function fit() {
    scale = 1;
    measure();
    draw();
  }

  stage.addEventListener(
    'wheel',
    (e) => {
      e.preventDefault();
      const unit = e.deltaMode === 1 ? 16 : 1;
      zoomAt(Math.exp(-clamp(e.deltaY * unit, -120, 120) * (e.ctrlKey ? 0.01 : 0.003)), ...local(e));
    },
    { passive: false }
  );

  stage.addEventListener('pointerdown', (e) => {
    if (e.button) return;
    stage.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, local(e));
    if (pointers.size === 1) dragged = false;
  });

  stage.addEventListener('pointermove', (e) => {
    const was = pointers.get(e.pointerId);
    if (!was) return;
    const now = local(e);
    const other = [...pointers].find(([id]) => id !== e.pointerId)?.[1];
    pointers.set(e.pointerId, now);
    if (Math.hypot(now[0] - was[0], now[1] - was[1]) > 1) dragged = true;
    if (!dragged) return;
    if (other) {
      const before = Math.hypot(was[0] - other[0], was[1] - other[1]) || 1;
      const after = Math.hypot(now[0] - other[0], now[1] - other[1]);
      x += (now[0] - was[0]) / 2;
      y += (now[1] - was[1]) / 2;
      zoomAt(after / before, (now[0] + other[0]) / 2, (now[1] + other[1]) / 2);
    } else {
      stage.classList.add('is-dragging');
      x += now[0] - was[0];
      y += now[1] - was[1];
      draw();
    }
  });

  const release = (e) => {
    const tapped = pointers.delete(e.pointerId) && !dragged && !pointers.size && e.type === 'pointerup';
    if (!pointers.size) stage.classList.remove('is-dragging');
    // A click on the fitted image goes straight in to that spot.
    if (tapped && scale <= 1.01) zoomAt(3, ...local(e));
  };
  stage.addEventListener('pointerup', release);
  stage.addEventListener('pointercancel', release);

  new ResizeObserver(() => {
    measure();
    draw();
  }).observe(stage);

  return {
    by,
    fit,
    load(src) {
      natural = 0;
      base = { w: 0, h: 0 };
      scale = 1;
      draw();
      img.onload = () => {
        natural = Math.max(natural, img.naturalWidth);
        if (!base.w) fit();
      };
      img.src = src;
    },
    /** Swap in a sharper copy of the same image, keeping the current view. */
    upgrade(large) {
      natural = large.naturalWidth;
      img.src = large.src;
      if (!base.w) fit();
    },
  };
}
