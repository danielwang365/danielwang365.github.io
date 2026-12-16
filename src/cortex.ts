// Each point stores XYZ, a smoothed surface normal, and exposure to ambient light.
// The pulse pattern is illustrative. See /brain/credits.txt for geometry credits.
const cols = 160, rows = 124, pitch = 6;
const levels = 24;

function glyphs(light: boolean) {
  const sheet = document.createElement('canvas');
  sheet.width = levels * 10;
  sheet.height = 20;
  const ctx = sheet.getContext('2d')!;
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  const ramp = '..·:;+=x*#%@';
  for (let i = 0; i < levels; i++) {
    const t = i / (levels - 1);
    for (const hot of [0, 1]) {
      ctx.fillStyle = hot ? (light ? '#b2480d' : '#f1c400') :
        light ? '#006456' : 'rgb(' + [78+117*t*t, 151+82*t, 224+31*t].join(',') + ')';
      ctx.globalAlpha = 0.16 + 0.84 * t;
      ctx.fillText(ramp[Math.floor(i/2)], 5 + i*10, 8 + hot*10);
    }
  }
  return sheet;
}

export async function renderCortex(root: HTMLElement) {
  const canvas = root.querySelector('canvas')!;
  const ctx = canvas.getContext('2d');
  const button = root.querySelector('button')!;
  if (!ctx) return;
  const data = await fetch('/brain/cortex.bin')
    .then(response => response.ok ? response.arrayBuffer() : null)
    .catch(() => null);
  if (!data?.byteLength || data.byteLength % 7) return;
  const points = new Uint8Array(data);
  const depth = new Float32Array(cols * rows);
  const visible = new Int32Array(cols * rows);
  const light = () => document.documentElement.dataset.theme === 'light';
  let sheet = glyphs(light());
  let angle = -0.35, time = 0;

  function draw() {
    if (!ctx) return;
    const a = Math.cos(angle), b = Math.sin(angle);
    const tilt = 0.25 + 0.08*Math.sin(time*0.33);
    const c = Math.cos(tilt), d = Math.sin(tilt);
    // Orthographic depth buffer, one frontmost surface sample per text cell.
    depth.fill(-200);
    visible.fill(-1);
    for (let i = 0; i < points.length; i += 7) {
      const x = points[i]-128, y = points[i+1]-128, z = points[i+2]-128;
      const side = a*x - b*z;
      const u = Math.round(cols/2 - 0.52*(a*z+b*x));
      const v = Math.round(rows/2 + 2 - 0.52*(c*y-d*side));
      const distance = c*side+d*y;
      if (u<0 || u>=cols || v<0 || v>=rows) continue;
      const j = v*cols + u;
      if (distance > depth[j]) {
        depth[j] = distance;
        visible[j] = i;
      }
    }

    ctx.clearRect(0,0,canvas.width,canvas.height);
    const night = !light();
    const sparks = [];
    // Locate the moving pulses on the visible cortex, away from empty space.
    for (let k=0; k<5; k++) {
      const phase = k*2.4 + time*0.34;
      const u = cols/2 + 33*Math.cos(phase);
      const v = rows/2 - 7 + 24*Math.sin(phase);
      const intensity = (0.5+0.5*Math.sin(2.7*time+k*2.6))**3;
      const z = depth[Math.round(v)*cols+Math.round(u)];
      if (z > -200) sparks.push({u,v,z,intensity});
    }
    for (let j=0; j<visible.length; j++) {
      const i = visible[j];
      if (i < 0) continue;
      const u = j%cols, v = Math.floor(j/cols);
      const x = points[i+3]-128, y = points[i+4]-128, z = points[i+5]-128;
      const normal = (0.5*(a*z+b*x) + 0.69*y + 0.48*(a*x-b*z))/128;
      const exposure = points[i+6]/110;
      let tone = exposure*(0.66+normal*0.41) + 0.1*depth[j]/100;
      let energy = 0;
      for (const s of sparks) {
        const r2 = (u-s.u)**2 + (v-s.v)**2 + ((depth[j]-s.z)*0.4)**2;
        if (r2 < 360) {
          const wave = Math.cos(Math.sqrt(r2)*0.96 - time*5);
          energy += s.intensity*(1-r2/360)**3*(0.9+0.48*wave);
        }
      }
      tone += energy * 0.82;
      const shade = Math.min(levels-1, Math.max(0,Math.floor(tone*levels)));
      ctx.drawImage(sheet,shade*10,energy>0.39 ? 10:0,10,10,u*pitch-2,v*pitch-2,10,10);
    }
    ctx.globalCompositeOperation = night ? 'lighter' : 'source-over';
    for (const {u,v,intensity} of sparks) {
      const x=u*pitch+3, y=v*pitch+3;
      const glow = ctx.createRadialGradient(x,y,0,x,y,76);
      glow.addColorStop(0,night ? '#fff3be' : '#ffdc9b');
      glow.addColorStop(.12,night ? '#f1c40099' : '#ff963a99');
      glow.addColorStop(1,night ? '#f1c40000' : '#f7973200');
      ctx.globalAlpha = intensity;
      ctx.fillStyle = glow;
      ctx.fillRect(x-76,y-76,152,152);
    }
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = 'source-over';
  }

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = reduced.matches, onScreen = false, frame = 0, last = 0;
  let dragging = false;
  function tick(now: number) {
    if (now-last >= 1000/24) {
      const delta = Math.min(0.08,(now-last)/1000);
      time += delta;
      angle += delta*0.17;
      last = now;
      draw();
    }
    frame = requestAnimationFrame(tick);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (onScreen && !paused && !dragging && !document.hidden) frame = requestAnimationFrame(tick);
    button.dataset.paused = String(paused);
    button.title = (paused ? 'Play' : 'Pause') + ' brain animation';
    button.setAttribute('aria-label',button.title);
  }
  canvas.tabIndex = 0;
  canvas.title = 'Drag or use the left and right arrow keys to rotate';
  canvas.setAttribute('aria-description',canvas.title);
  canvas.onkeydown = event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    angle += event.key === 'ArrowLeft' ? -0.15 : 0.15;
    draw();
  };
  canvas.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    dragging = true;
    update();
    const start = event.clientX, initialAngle = angle;
    canvas.onpointermove = move => {
      if (event.pointerId !== move.pointerId) return;
      angle = initialAngle + (move.clientX-start)*Math.PI/canvas.clientWidth;
      draw();
    };
  };
  canvas.onlostpointercapture = () => {
    canvas.onpointermove = null;
    dragging = false;
    update();
  };
  button.hidden = false;
  button.onclick = () => { paused = !paused; update(); };
  reduced.onchange = () => { paused = reduced.matches; update(); };
  document.addEventListener('visibilitychange', update);
  new IntersectionObserver(([entry]) => { onScreen = entry.isIntersecting; update(); }).observe(root);
  new MutationObserver(() => { sheet = glyphs(light()); draw(); })
    .observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  draw();
}
