// Flags drawn on a canvas, so the same drawing is used for the pins and for
// painting a country on the globe (emoji flags don't show on Windows).
// Keys are ISO 3166-1 numeric codes, as in world-atlas.

const star = (ctx, cx, cy, r, rotation = -Math.PI / 2) => {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = rotation + (i * Math.PI) / 5;
    const d = i % 2 ? r * 0.382 : r;
    ctx.lineTo(cx + Math.cos(a) * d, cy + Math.sin(a) * d);
  }
  ctx.closePath();
  ctx.fill();
};

const france = (ctx, w, h) => {
  ["#0055A4", "#FFFFFF", "#EF4135"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.fillRect((i * w) / 3, 0, w / 3 + 0.5, h);
  });
};

const unitedStates = (ctx, w, h) => {
  const stripe = h / 13;
  for (let i = 0; i < 13; i++) {
    ctx.fillStyle = i % 2 ? "#FFFFFF" : "#B22234";
    ctx.fillRect(0, i * stripe, w, stripe + 0.5);
  }
  const cw = w * 0.4;
  const ch = stripe * 7;
  ctx.fillStyle = "#3C3B6E";
  ctx.fillRect(0, 0, cw, ch);
  ctx.fillStyle = "#FFFFFF";
  // 50 stars: nine rows of six and five
  for (let row = 0; row < 9; row++) {
    const odd = row % 2;
    for (let col = 0; col < (odd ? 5 : 6); col++) {
      star(ctx, (cw * (1 + odd + col * 2)) / 12, (ch * (row + 1)) / 10, stripe * 0.31);
    }
  }
};

const pakistan = (ctx, w, h) => {
  const green = "#01411C";
  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, w, h);
  ctx.fillStyle = green;
  ctx.fillRect(w / 4, 0, (w * 3) / 4, h);
  const cx = w * 0.625;
  const cy = h / 2;
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath();
  ctx.arc(cx, cy, h * 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = green;
  ctx.beginPath();
  ctx.arc(cx + h * 0.075, cy - h * 0.067, h * 0.275, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#FFFFFF";
  star(ctx, cx + h * 0.15, cy - h * 0.135, h * 0.1, -Math.PI / 4);
};

// `box` is where the flag is laid on the map (west, east, north, south), so it
// covers the mainland; `rest` fills far-off parts such as Alaska.
export const FLAGS = {
  250: { draw: france, box: [-4.8, 8.2, 51.1, 42.3], rest: "#0055A4" },
  840: { draw: unitedStates, box: [-124.8, -66.9, 49.4, 24.5], rest: "#3C3B6E" },
  586: { draw: pakistan, box: [60.9, 77.8, 37.1, 23.7], rest: "#01411C" },
};

const urls = {};
export const flagUrl = (id) => {
  if (!FLAGS[id]) return null;
  if (!urls[id]) {
    const c = document.createElement("canvas");
    c.width = 240;
    c.height = 160;
    FLAGS[id].draw(c.getContext("2d"), c.width, c.height);
    urls[id] = c.toDataURL();
  }
  return urls[id];
};
