// Paints the chosen name onto the wall sign in the hall render.
// All coordinates are in the source image's pixels (1024 x 512).
const SignPreview = (() => {
  const SRC = "assets/project/vision-columns.jpg";
  const W = 1024;
  const H = 512;
  const SCALE = 3;
  // The original lettering, between the book icon and the swoosh.
  const ERASE = { x: 29, y: 267, w: 106, h: 30 };
  // Clean wall rows above the book icon and below the swoosh's shadow.
  const SAMPLE_TOP = 236;
  const SAMPLE_BOTTOM = 324;
  const TEXT = { cx: 81, baseline: 289, maxWidth: 128, size: 30, minSingle: 15 };
  const CLOSE = { x: 0, y: 226, w: 190, h: 95 };
  const INK = "#283c72";
  const INK_EDGE = "#141f40";

  const img = new Image();
  let ready = false;
  let main;
  let close;
  let pending = null;
  let current = { text: "", placeholder: "" };

  // Blends the wall rows above and below with the wall columns to the left and
  // right, so the patch meets the real wall exactly on every side.
  function buildPixelPatch() {
    const { x, y, w, h } = ERASE;
    const left = x - 1;
    const right = x + w;
    const src = document.createElement("canvas");
    src.width = W;
    src.height = H;
    const s = src.getContext("2d", { willReadFrequently: true });
    s.drawImage(img, 0, 0);
    const box = s.getImageData(left, SAMPLE_TOP, right - left + 1, SAMPLE_BOTTOM - SAMPLE_TOP + 1);
    const at = (px, py, c) => box.data[((py - SAMPLE_TOP) * box.width + (px - left)) * 4 + c];
    const span = SAMPLE_BOTTOM - SAMPLE_TOP;
    const vertical = (px, py, c) => {
      const ty = (py - SAMPLE_TOP) / span;
      return (1 - ty) * at(px, SAMPLE_TOP, c) + ty * at(px, SAMPLE_BOTTOM, c);
    };

    const out = s.createImageData(w, h);
    for (let py = y; py < y + h; py += 1) {
      const edge = Math.min(py - y + 0.5, y + h - py - 0.5);
      const alpha = Math.min(1, edge / 1.5);
      for (let px = x; px < x + w; px += 1) {
        const tx = (px - left) / (right - left);
        const i = ((py - y) * w + (px - x)) * 4;
        for (let c = 0; c < 3; c += 1) {
          const leftFix = at(left, py, c) - vertical(left, py, c);
          const rightFix = at(right, py, c) - vertical(right, py, c);
          out.data[i + c] = vertical(px, py, c) + (1 - tx) * leftFix + tx * rightFix;
        }
        out.data[i + 3] = Math.round(alpha * 255);
      }
    }
    const patch = document.createElement("canvas");
    patch.width = w;
    patch.height = h;
    patch.getContext("2d").putImageData(out, 0, 0);
    return patch;
  }

  let pixelPatch;

  function patchWall(ctx) {
    if (pixelPatch === undefined) {
      try {
        pixelPatch = buildPixelPatch();
      } catch (err) {
        // file:// pages cannot read image pixels.
        pixelPatch = null;
      }
    }
    if (pixelPatch) {
      ctx.drawImage(pixelPatch, ERASE.x, ERASE.y, ERASE.w, ERASE.h);
      return;
    }
    const { x, y, w, h } = ERASE;
    const patch = document.createElement("canvas");
    patch.width = w * SCALE;
    patch.height = h * SCALE;
    const p = patch.getContext("2d");
    p.drawImage(img, x, SAMPLE_TOP, w, 1, 0, 0, patch.width, patch.height);

    const lower = document.createElement("canvas");
    lower.width = patch.width;
    lower.height = patch.height;
    const l = lower.getContext("2d");
    l.drawImage(img, x, SAMPLE_BOTTOM, w, 1, 0, 0, lower.width, lower.height);
    const span = SAMPLE_BOTTOM - SAMPLE_TOP;
    const fade = l.createLinearGradient(0, 0, 0, lower.height);
    fade.addColorStop(0, `rgba(0,0,0,${(y - SAMPLE_TOP) / span})`);
    fade.addColorStop(1, `rgba(0,0,0,${(y + h - SAMPLE_TOP) / span})`);
    l.globalCompositeOperation = "destination-in";
    l.fillStyle = fade;
    l.fillRect(0, 0, lower.width, lower.height);
    p.drawImage(lower, 0, 0);

    p.globalCompositeOperation = "destination-in";
    const edgeX = 3 * SCALE;
    const across = p.createLinearGradient(0, 0, patch.width, 0);
    across.addColorStop(0, "rgba(0,0,0,0)");
    across.addColorStop(edgeX / patch.width, "rgba(0,0,0,1)");
    across.addColorStop(1 - edgeX / patch.width, "rgba(0,0,0,1)");
    across.addColorStop(1, "rgba(0,0,0,0)");
    p.fillStyle = across;
    p.fillRect(0, 0, patch.width, patch.height);
    const edgeY = 1.5 * SCALE;
    const down = p.createLinearGradient(0, 0, 0, patch.height);
    down.addColorStop(0, "rgba(0,0,0,0)");
    down.addColorStop(edgeY / patch.height, "rgba(0,0,0,1)");
    down.addColorStop(1 - edgeY / patch.height, "rgba(0,0,0,1)");
    down.addColorStop(1, "rgba(0,0,0,0)");
    p.fillStyle = down;
    p.fillRect(0, 0, patch.width, patch.height);

    ctx.drawImage(patch, x, y, w, h);
  }

  function splitInTwo(text) {
    const words = text.split(/\s+/);
    if (words.length < 2) return [text];
    let best = 1;
    let bestDiff = Infinity;
    for (let i = 1; i < words.length; i += 1) {
      const diff = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
      if (diff < bestDiff) {
        bestDiff = diff;
        best = i;
      }
    }
    return [words.slice(0, best).join(" "), words.slice(best).join(" ")];
  }

  function drawLetters(ctx, line, x, y, size) {
    ctx.font = `700 ${size}px Heebo, "Arial Hebrew", sans-serif`;
    ctx.save();
    ctx.shadowColor = "rgba(20, 24, 40, 0.28)";
    ctx.shadowBlur = 1.6 * SCALE;
    ctx.shadowOffsetX = 0.8 * SCALE;
    ctx.shadowOffsetY = 1.2 * SCALE;
    ctx.fillStyle = INK_EDGE;
    ctx.fillText(line, x + 0.5, y + 0.7);
    ctx.restore();
    ctx.fillStyle = INK;
    ctx.fillText(line, x, y);
  }

  function drawName(ctx, text, faded) {
    ctx.save();
    ctx.textAlign = "center";
    ctx.textBaseline = "alphabetic";
    ctx.direction = /[\u0590-\u05FF]/.test(text) ? "rtl" : "ltr";
    if (faded) ctx.globalAlpha = 0.5;
    ctx.font = `700 ${TEXT.size}px Heebo, "Arial Hebrew", sans-serif`;
    const width = ctx.measureText(text).width;
    let size = width > TEXT.maxWidth ? (TEXT.size * TEXT.maxWidth) / width : TEXT.size;
    const lines = size < TEXT.minSingle ? splitInTwo(text) : [text];

    if (lines.length === 1) {
      drawLetters(ctx, text, TEXT.cx, TEXT.baseline - (TEXT.size - size) * 0.3, size);
    } else {
      size = 15;
      ctx.font = `700 ${size}px Heebo, "Arial Hebrew", sans-serif`;
      const widest = Math.max(...lines.map((line) => ctx.measureText(line).width));
      if (widest > TEXT.maxWidth) size = (size * TEXT.maxWidth) / widest;
      drawLetters(ctx, lines[0], TEXT.cx, 280, size);
      drawLetters(ctx, lines[1], TEXT.cx, 280 + size * 0.98, size);
    }
    ctx.restore();
  }

  function paint() {
    pending = null;
    if (!ready || !main) return;
    const ctx = main.getContext("2d");
    ctx.setTransform(SCALE, 0, 0, SCALE, 0, 0);
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, 0, 0, W, H);
    patchWall(ctx);
    const text = current.text.trim();
    drawName(ctx, text || current.placeholder, !text);

    if (close) {
      const c = close.getContext("2d");
      c.imageSmoothingQuality = "high";
      c.drawImage(
        main,
        CLOSE.x * SCALE,
        CLOSE.y * SCALE,
        CLOSE.w * SCALE,
        CLOSE.h * SCALE,
        0,
        0,
        close.width,
        close.height,
      );
    }
  }

  function schedule() {
    if (pending === null) pending = requestAnimationFrame(paint);
  }

  function mount(mainCanvas, closeCanvas) {
    main = mainCanvas;
    close = closeCanvas;
    main.width = W * SCALE;
    main.height = H * SCALE;
    if (close) {
      close.width = CLOSE.w * 4;
      close.height = CLOSE.h * 4;
    }
    img.onload = () => {
      ready = true;
      schedule();
    };
    img.src = SRC;
    if (document.fonts && document.fonts.load) {
      document.fonts.load(`700 ${TEXT.size}px Heebo`, "אבג").then(schedule, schedule);
    }
  }

  function update(text, placeholder) {
    current = { text: text || "", placeholder: placeholder || "" };
    schedule();
  }

  return { mount, update };
})();
