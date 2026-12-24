/* Interactive Whittaker Biome Diagram & Living Biome Diorama (Bab 4.4).
   Exact mathematical alignment between drawn chart regions and classifyBiome(temp, precip),
   labeled X/Y axes with ticks, crosshair guides, live animated biome landscape preview responding
   to human disturbance, and full Light/Dark Kertas Atelier Alam theme support. */
(function (root) {
  "use strict";

  const T_MIN = -10, T_MAX = 32;
  const P_MIN = 10, P_MAX = 380;

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }

  function classifyBiome(temp, precip) {
    if (temp < 2) return { name: "Tundra", flora: "Lumut dan liken pendek", fauna: "Hewan berlapis lemak tebal", loc: "Kutub Utara" };
    if (temp < 10 && precip >= 50) return { name: "Taiga", flora: "Pohon jarum konifer (pinus, cemara)", fauna: "Satwa berbulu tebal", loc: "Kanada & Rusia" };
    if (precip < 50) return { name: "Gurun", flora: "Kaktus dan semak berduri", fauna: "Hewan nokturnal tahan panas", loc: "Sahara" };
    if (precip < 110) return { name: "Padang Rumput", flora: "Rumput dan pohon akasia", fauna: "Hewan pengerat & penggembala", loc: "Afrika" };
    if (temp >= 20 && precip >= 180) return { name: "Hutan Hujan Tropis", flora: "Pohon tinggi berkanopi rapat", fauna: "Keanekaragaman sangat tinggi", loc: "Indonesia" };
    return { name: "Hutan Gugur", flora: "Pohon berdaun lebar (4 musim)", fauna: "Hewan beradaptasi hibernasi", loc: "Eropa" };
  }

  function wrapLines(ctx, text, maxW) {
    const words = String(text).split(" ");
    const lines = [];
    let cur = "";
    words.forEach((wd) => {
      const test = cur ? cur + " " + wd : wd;
      if (ctx.measureText(test).width > maxW && cur) { lines.push(cur); cur = wd; }
      else cur = test;
    });
    if (cur) lines.push(cur);
    return lines;
  }

  function drawStump(ctx, x, y, s, col) {
    ctx.fillStyle = col;
    ctx.fillRect(x - 4 * s, y - 5 * s, 8 * s, 6 * s);
    ctx.fillStyle = "#DEC29A";
    ctx.beginPath(); ctx.ellipse(x, y - 5 * s, 4.2 * s, 1.8 * s, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawBiomeScene(ctx, x, y, w, h, biomeName, disturb, t, dark) {
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 10);
    ctx.clip();

    const d = clamp(disturb / 100, 0, 1);
    const groundY = y + h * 0.72;

    // Sky palette by biome
    const skies = {
      "Hutan Hujan Tropis": dark ? ["#183834", "#275447"] : ["#9FD0CA", "#E7F2E8"],
      "Hutan Gugur": dark ? ["#332A24", "#4D3B2C"] : ["#C7D9E3", "#F4DFC2"],
      "Taiga": dark ? ["#1B2F3B", "#2D4652"] : ["#AFC8D9", "#E5EEF2"],
      "Tundra": dark ? ["#1C2B36", "#314654"] : ["#BBD4E6", "#EDF3F6"],
      "Padang Rumput": dark ? ["#362C1E", "#524129"] : ["#C9E0E6", "#F7E6BE"],
      "Gurun": dark ? ["#3A271B", "#5C3D26"] : ["#D9E6EE", "#F9DFB5"]
    };
    const [sTop, sBot] = skies[biomeName] || skies["Hutan Hujan Tropis"];
    const sg = ctx.createLinearGradient(0, y, 0, groundY);
    sg.addColorStop(0, sTop); sg.addColorStop(1, sBot);
    ctx.fillStyle = sg; ctx.fillRect(x, y, w, h);

    // Sun glow
    const sunColor = biomeName === "Tundra" || biomeName === "Taiga" ? "#E8F0F4" : "#F3BE59";
    ctx.fillStyle = sunColor; ctx.globalAlpha = biomeName === "Hutan Hujan Tropis" ? 0.55 : 0.85;
    ctx.beginPath(); ctx.arc(x + w * 0.83, y + h * 0.24, 11 + Math.sin(t * 1.4) * 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.globalAlpha = 1;

    // Distant rolling ridge
    ctx.fillStyle = biomeName === "Tundra" ? (dark ? "#435866" : "#CADCE6")
      : biomeName === "Gurun" ? (dark ? "#7A5233" : "#E0B982")
      : biomeName === "Padang Rumput" ? (dark ? "#545231" : "#B8BC7C")
      : (dark ? "#284639" : "#89B09A");
    ctx.beginPath();
    ctx.moveTo(x, groundY);
    ctx.quadraticCurveTo(x + w * 0.28, groundY - h * 0.26, x + w * 0.56, groundY - h * 0.08);
    ctx.quadraticCurveTo(x + w * 0.82, groundY - h * 0.24, x + w, groundY - h * 0.06);
    ctx.lineTo(x + w, y + h); ctx.lineTo(x, y + h); ctx.closePath(); ctx.fill();

    // Foreground ground
    ctx.fillStyle = biomeName === "Tundra" ? (dark ? "#5D7280" : "#E3EDF2")
      : biomeName === "Gurun" ? (dark ? "#8F6138" : "#DFBA7E")
      : biomeName === "Padang Rumput" ? (dark ? "#635E30" : "#B9B568")
      : biomeName === "Hutan Gugur" ? (dark ? "#4F462A" : "#9BA863")
      : biomeName === "Taiga" ? (dark ? "#2C4B40" : "#5F8F78")
      : (dark ? "#1F4B3B" : "#3E805E");
    ctx.fillRect(x, groundY, w, y + h - groundY);

    // Biome-specific living elements (respond to disturb slider!)
    const aliveSlots = Math.max(1, Math.round(5 * (1 - d * 0.72)));

    if (biomeName === "Hutan Hujan Tropis") {
      // Multi-tier emerald trees + swaying canopy + gentle rain
      for (let i = 0; i < 5; i++) {
        const tx = x + w * (0.14 + i * 0.18);
        if (i < aliveSlots) {
          const sw = Math.sin(t * 1.4 + i) * 2;
          ctx.fillStyle = "#4E3826"; ctx.fillRect(tx - 2.5, groundY - 34, 5, 35);
          ctx.fillStyle = i % 2 === 0 ? "#185947" : "#277259";
          ctx.beginPath(); ctx.arc(tx + sw, groundY - 38, 17, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#43946F";
          ctx.beginPath(); ctx.arc(tx + sw - 6, groundY - 34, 11, 0, Math.PI * 2); ctx.fill();
        } else drawStump(ctx, tx, groundY, 1.0, "#6E4D34");
      }
      ctx.strokeStyle = "rgba(215, 240, 238, 0.65)"; ctx.lineWidth = 1.2;
      for (let i = 0; i < 16; i++) {
        const sp = (t * 1.2 + i * 0.17) % 1;
        const rx = x + ((i * 29) % w);
        const ry = y + sp * (h * 0.85);
        ctx.beginPath(); ctx.moveTo(rx, ry); ctx.lineTo(rx - 2.5, ry + 7); ctx.stroke();
      }
      if (d < 0.65) {
        const bx = x + ((t * 24) % (w + 20)) - 10, by = y + h * 0.24 + Math.sin(t * 4) * 3;
        ctx.strokeStyle = dark ? "#EDF2EF" : "#1B2420"; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(bx - 5, by); ctx.quadraticCurveTo(bx - 2, by - 4, bx, by); ctx.quadraticCurveTo(bx + 2, by - 4, bx + 5, by); ctx.stroke();
      }
    } else if (biomeName === "Hutan Gugur") {
      const cols = ["#C85A34", "#D88C34", "#8FA050", "#BD492E", "#DDA344"];
      for (let i = 0; i < 5; i++) {
        const tx = x + w * (0.14 + i * 0.18);
        if (i < aliveSlots) {
          const sw = Math.sin(t * 1.3 + i) * 2;
          ctx.fillStyle = "#5C402B"; ctx.fillRect(tx - 2.4, groundY - 28, 4.8, 29);
          ctx.fillStyle = cols[i];
          ctx.beginPath(); ctx.arc(tx + sw, groundY - 33, 14, 0, Math.PI * 2); ctx.fill();
        } else drawStump(ctx, tx, groundY, 0.95, "#6E4D34");
      }
      // Drifting falling autumn leaves
      for (let i = 0; i < 8; i++) {
        const sp = (t * 0.35 + i * 0.13) % 1;
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath();
        ctx.ellipse(x + ((i * 31 + Math.sin(t * 2 + i) * 10) % w), y + 14 + sp * (h * 0.72), 3, 1.8, t * 2 + i, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (biomeName === "Taiga") {
      for (let i = 0; i < 5; i++) {
        const tx = x + w * (0.13 + i * 0.185);
        if (i < aliveSlots) {
          const sw = Math.sin(t * 1.2 + i) * 1.6;
          ctx.fillStyle = "#4A3628"; ctx.fillRect(tx - 2, groundY - 12, 4, 13);
          [[0, 12, 16], [-11, 9.5, 14], [-21, 7, 11]].forEach(([oy, hw, ht]) => {
            ctx.fillStyle = dark ? "#244C40" : "#2D6450";
            ctx.beginPath(); ctx.moveTo(tx + sw, groundY - 12 + oy - ht); ctx.lineTo(tx + hw, groundY - 12 + oy); ctx.lineTo(tx - hw, groundY - 12 + oy); ctx.closePath(); ctx.fill();
          });
          ctx.fillStyle = "rgba(255,255,255,0.75)";
          ctx.beginPath(); ctx.moveTo(tx + sw, groundY - 44); ctx.lineTo(tx + 4, groundY - 37); ctx.lineTo(tx - 4, groundY - 37); ctx.closePath(); ctx.fill();
        } else drawStump(ctx, tx, groundY, 0.9, "#6E4D34");
      }
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      for (let i = 0; i < 14; i++) {
        const sp = (t * 0.45 + i * 0.19) % 1;
        ctx.beginPath(); ctx.arc(x + ((i * 23 + Math.sin(t * 1.5 + i) * 6) % w), y + sp * h, 1.8, 0, Math.PI * 2); ctx.fill();
      }
    } else if (biomeName === "Tundra") {
      // Mossy boulders & drifting snow
      for (let i = 0; i < 4; i++) {
        ctx.fillStyle = dark ? "#687882" : "#9AA8B0";
        ctx.beginPath(); ctx.ellipse(x + w * (0.18 + i * 0.22), groundY + 4, 12, 6, 0, Math.PI, 0); ctx.fill();
        ctx.fillStyle = "#8EA870";
        ctx.beginPath(); ctx.ellipse(x + w * (0.18 + i * 0.22), groundY + 2, 7, 2.5, 0, Math.PI, 0); ctx.fill();
      }
      ctx.fillStyle = "rgba(255,255,255,0.88)";
      for (let i = 0; i < 16; i++) {
        const sx = x + ((i * 27 + t * 28) % w);
        const sy = y + ((i * 19 + t * 18) % h);
        ctx.beginPath(); ctx.arc(sx, sy, 1.6, 0, Math.PI * 2); ctx.fill();
      }
    } else if (biomeName === "Padang Rumput") {
      // Iconic flat-topped acacia + waving grass
      const ax = x + w * 0.34;
      if (d < 0.78) {
        ctx.fillStyle = "#5C442B"; ctx.fillRect(ax - 2.5, groundY - 30, 5, 31);
        ctx.fillStyle = dark ? "#4B6B38" : "#5D803E";
        ctx.beginPath(); ctx.ellipse(ax, groundY - 32, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
      } else drawStump(ctx, ax, groundY, 1.1, "#6E4D34");
      ctx.strokeStyle = dark ? "#A59E55" : "#8F8B3C"; ctx.lineWidth = 1.5;
      for (let i = 0; i < 18; i++) {
        const gx = x + 6 + i * ((w - 12) / 18), sw = Math.sin(t * 2 + i) * 3;
        ctx.beginPath(); ctx.moveTo(gx, groundY + 2); ctx.quadraticCurveTo(gx + sw, groundY - 6, gx + sw * 1.4, groundY - 12); ctx.stroke();
      }
    } else {
      // Gurun: cacti + subtle heat shimmer
      [0.24, 0.56, 0.78].forEach((fx, i) => {
        if (i >= aliveSlots && i > 0) return;
        const cx = x + w * fx, ch = i === 0 ? 32 : i === 1 ? 24 : 19;
        ctx.fillStyle = "#487A50";
        ctx.beginPath(); ctx.roundRect(cx - 4, groundY - ch, 8, ch + 2, 4); ctx.fill();
        ctx.beginPath(); ctx.roundRect(cx - 11, groundY - ch * 0.65, 8, 4, 2); ctx.fill();
        ctx.beginPath(); ctx.roundRect(cx - 11, groundY - ch * 0.85, 4, ch * 0.25, 2); ctx.fill();
      });
    }

    // Human disturbance haze overlay
    if (d > 0.12) {
      ctx.fillStyle = `rgba(110, 88, 66, ${(d * 0.42).toFixed(2)})`;
      ctx.fillRect(x, y, w, h);
    }

    // Subtle scene pill label in corner
    const tag = d >= 0.6 ? "Terganggu berat" : d >= 0.3 ? "Mulai tertekan" : "Lanskap alami";
    ctx.font = `600 9.5px "JetBrains Mono", monospace`;
    const tw = ctx.measureText(tag).width + 14;
    ctx.fillStyle = dark ? "rgba(18, 26, 23, 0.82)" : "rgba(255, 255, 255, 0.88)";
    ctx.beginPath(); ctx.roundRect(x + 8, y + 8, tw, 19, 999); ctx.fill();
    ctx.fillStyle = d >= 0.6 ? (dark ? "#F2958D" : "#9E2A2B") : d >= 0.3 ? (dark ? "#F2C86E" : "#8A5600") : (dark ? "#93DEC9" : "#165446");
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(tag, x + 15, y + 17.8);

    ctx.restore();
    ctx.strokeStyle = dark ? "rgba(255,255,255,0.1)" : "rgba(27,36,32,0.12)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(x, y, w, h, 10); ctx.stroke();
  }

  function draw(ctx, w, h, p, state, simTime, isDark, metricsEl) {
    const temp = state.temp ?? 26;
    const precip = state.precip ?? 260;
    const disturb = state.disturb ?? 15;
    const stability = state.stability ?? 86;
    const biome = classifyBiome(temp, precip);
    const compact = w < 520;

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    // Chart bounds with crisp margins for labeled Y-axis & X-axis ticks
    const cx0 = compact ? 50 : 52;
    const cy0 = compact ? 18 : 24;
    const cw = compact ? (w - cx0 - 14) : (w * 0.54 - cx0 - 10);
    const ch = compact ? Math.round(h * 0.42) : (h - cy0 - 44);

    const xOf = (tv) => cx0 + (clamp(tv, T_MIN, T_MAX) - T_MIN) / (T_MAX - T_MIN) * cw;
    const yOf = (pv) => cy0 + (1 - (clamp(pv, P_MIN, P_MAX) - P_MIN) / (P_MAX - P_MIN)) * ch;

    // Exact regions matching classifyBiome(temp, precip) boundaries!
    const regions = [
      // Tundra: temp < 2
      { t0: -10, t1: 2, p0: 10, p1: 380, c: isDark ? "#4D7386" : "#BED7E4", lbl: "Tundra", ink: isDark ? "#EEF6FA" : "#1B2E38" },
      // Taiga: 2 <= temp < 10 && precip >= 50
      { t0: 2, t1: 10, p0: 50, p1: 380, c: isDark ? "#386B5B" : "#70A38D", lbl: "Taiga", ink: isDark ? "#EFF7F3" : "#132920" },
      // Gurun: temp >= 2 && precip < 50
      { t0: 2, t1: 32, p0: 10, p1: 50, c: isDark ? "#876C42" : "#E5C996", lbl: "Gurun", ink: isDark ? "#FDF6EA" : "#3E2E14" },
      // Padang Rumput: temp >= 10 && 50 <= precip < 110
      { t0: 10, t1: 32, p0: 50, p1: 110, c: isDark ? "#667A3E" : "#B0C57D", lbl: "P. Rumput", ink: isDark ? "#F4F9EA" : "#273314" },
      // Hutan Gugur (L-shape part A: 10 <= temp < 20, precip >= 110)
      { t0: 10, t1: 20, p0: 110, p1: 380, c: isDark ? "#3A7250" : "#5B9E74", lbl: "H. Gugur", ink: "#FFFFFF" },
      // Hutan Gugur (L-shape part B: 20 <= temp <= 32, 110 <= precip < 180)
      { t0: 20, t1: 32, p0: 110, p1: 180, c: isDark ? "#3A7250" : "#5B9E74", lbl: "", ink: "#FFFFFF" },
      // Hutan Hujan Tropis: temp >= 20 && precip >= 180
      { t0: 20, t1: 32, p0: 180, p1: 380, c: isDark ? "#1B5E4E" : "#1D6B5A", lbl: "H. Hujan", ink: "#FFFFFF" }
    ];

    // Clip chart area & draw exact biome tiles with subtle seams
    ctx.save();
    ctx.beginPath(); ctx.roundRect(cx0, cy0, cw, ch, 10); ctx.clip();
    regions.forEach((r) => {
      const rx = xOf(r.t0), ry = yOf(r.p1), rw = xOf(r.t1) - rx, rh = yOf(r.p0) - ry;
      ctx.fillStyle = r.c; ctx.fillRect(rx, ry, rw + 0.5, rh + 0.5);
    });
    // Fine internal boundary seams for crisp readability
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.22)" : "rgba(255,255,255,0.52)";
    ctx.lineWidth = 1;
    [[2, 10, 2, 380], [10, 50, 10, 380], [20, 180, 20, 380], [2, 50, 32, 50], [10, 110, 32, 110], [20, 180, 32, 180]].forEach(([t1, p1, t2, p2]) => {
      ctx.beginPath(); ctx.moveTo(xOf(t1), yOf(p1)); ctx.lineTo(xOf(t2), yOf(p2)); ctx.stroke();
    });
    // Crisp region labels
    ctx.font = `700 ${compact ? 9 : 10.5}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    regions.forEach((r) => {
      if (!r.lbl) return;
      const rx = xOf(r.t0), ry = yOf(r.p1), rw = xOf(r.t1) - rx, rh = yOf(r.p0) - ry;
      ctx.fillStyle = r.ink;
      ctx.fillText(r.lbl, rx + rw / 2, ry + rh / 2);
    });
    ctx.restore();

    ctx.strokeStyle = p.grid; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(cx0, cy0, cw, ch, 10); ctx.stroke();

    // Axis ticks & labels (Y = Curah Hujan cm/thn, X = Suhu °C)
    ctx.fillStyle = p.muted;
    ctx.font = `600 9.5px "JetBrains Mono", monospace`;
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    [50, 110, 180, 280, 380].forEach((pv) => {
      const py = yOf(pv);
      ctx.fillText(String(pv), cx0 - 6, py);
      ctx.strokeStyle = p.grid; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(cx0 - 3, py); ctx.lineTo(cx0, py); ctx.stroke();
    });

    ctx.textAlign = "center"; ctx.textBaseline = "top";
    [-10, 0, 10, 20, 30].forEach((tv) => {
      const px = xOf(tv);
      ctx.fillText(`${tv}°`, px, cy0 + ch + 6);
      ctx.strokeStyle = p.grid; ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(px, cy0 + ch); ctx.lineTo(px, cy0 + ch + 3); ctx.stroke();
    });

    ctx.fillStyle = p.ink;
    ctx.font = `600 10.5px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.fillText("Suhu rata-rata (°C)", cx0 + cw / 2, cy0 + ch + 22);

    ctx.save();
    ctx.translate(compact ? 11 : 12, cy0 + ch / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.font = `600 ${compact ? 9.5 : 10.5}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("Hujan (cm/thn)", 0, 0);
    ctx.restore();

    // Crosshair dashed guides to both axes + pulsing locator pin + live coord chip
    const tx = xOf(temp), ty = yOf(precip);
    ctx.save();
    ctx.strokeStyle = isDark ? "rgba(255,255,255,0.65)" : "rgba(27,36,32,0.55)";
    ctx.lineWidth = 1.2;
    ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(cx0, ty); ctx.lineTo(tx, ty); ctx.moveTo(tx, cy0 + ch); ctx.lineTo(tx, ty); ctx.stroke();
    ctx.setLineDash([]);

    const pulse = (simTime * 1.1) % 1;
    ctx.strokeStyle = p.accent; ctx.globalAlpha = (1 - pulse) * 0.72; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(tx, ty, 7 + pulse * 14, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    ctx.fillStyle = p.accent; ctx.beginPath(); ctx.arc(tx, ty, 7.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#FFFFFF"; ctx.lineWidth = 2.4; ctx.stroke();

    // Pin tooltip pill flipped safely away from edges
    const coord = `${Math.round(temp)}°C · ${Math.round(precip)} cm`;
    ctx.font = `700 9.2px "JetBrains Mono", monospace`;
    const bw = ctx.measureText(coord).width + 12;
    const tipX = (tx + bw + 12 > cx0 + cw) ? tx - bw - 10 : tx + 10;
    const tipY = clamp(ty - 10, cy0 + 4, cy0 + ch - 22);
    ctx.fillStyle = isDark ? "rgba(18,26,23,0.9)" : "rgba(255,255,255,0.94)";
    ctx.beginPath(); ctx.roundRect(tipX, tipY, bw, 18, 999); ctx.fill();
    ctx.fillStyle = isDark ? "#EDF2EF" : "#1B2420";
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(coord, tipX + 6, tipY + 9.2);
    ctx.restore();

    // Right panel (or bottom on compact mobile): Living Biome Diorama + Info Card
    const rx = compact ? 12 : (w * 0.56);
    const ry = compact ? (cy0 + ch + 42) : cy0;
    const rw = compact ? (w - 24) : (w - rx - 18);
    const rh = compact ? (h - ry - 10) : (h - cy0 - 18);

    ctx.fillStyle = p.card; ctx.strokeStyle = p.grid; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 14); ctx.fill(); ctx.stroke();

    const sceneH = compact ? Math.max(58, Math.round(rh * 0.42)) : Math.round(rh * 0.50);
    drawBiomeScene(ctx, rx + 8, ry + 8, rw - 16, sceneH, biome.name, disturb, simTime, isDark);

    const textX = rx + 14;
    let curY = ry + sceneH + (compact ? 25 : 30);
    ctx.fillStyle = p.ink;
    ctx.font = `700 ${compact ? 13.5 : 15.5}px "Plus Jakarta Sans", system-ui, sans-serif`;
    ctx.textAlign = "left"; ctx.textBaseline = "alphabetic";
    ctx.fillText(biome.name, textX, curY);

    ctx.fillStyle = p.muted;
    ctx.font = `500 ${compact ? 10.5 : 11.4}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const floraLines = wrapLines(ctx, `Flora: ${biome.flora}`, rw - 28);
    curY += compact ? 15 : 18;
    floraLines.slice(0, 2).forEach((ln) => { ctx.fillText(ln, textX, curY); curY += compact ? 13 : 15; });

    if (!compact) {
      const faunaLines = wrapLines(ctx, `Fauna: ${biome.fauna}`, rw - 28);
      curY += 3;
      faunaLines.slice(0, 2).forEach((ln) => { ctx.fillText(ln, textX, curY); curY += 15; });
      curY += 3;
      ctx.fillText(`Lokasi: ${biome.loc}`, textX, curY);
    }

    // Homeostasis bar pinned neatly near bottom of card
    const barY = ry + rh - 20;
    ctx.fillStyle = p.ink;
    ctx.font = `600 10.5px "JetBrains Mono", monospace`;
    ctx.fillText(`Homeostasis ${Math.round(stability)}/100`, textX, barY - 7);
    ctx.fillStyle = p.grid;
    ctx.beginPath(); ctx.roundRect(textX, barY, rw - 28, 9, 5); ctx.fill();
    ctx.fillStyle = stability >= 65 ? p.primary : stability >= 40 ? p.gold : p.danger;
    ctx.beginPath(); ctx.roundRect(textX, barY, Math.max(8, ((rw - 28) * stability) / 100), 9, 5); ctx.fill();

    if (metricsEl) {
      metricsEl.innerHTML = `
        <div><span class="summary-metric-label">Bioma</span><span class="summary-metric-val">${biome.name}</span></div>
        <div><span class="summary-metric-label">Iklim</span><span class="summary-metric-val">${Math.round(temp)}°C | ${Math.round(precip)} cm/thn</span></div>
        <div><span class="summary-metric-label">Homeostasis</span><span class="summary-metric-val">${Math.round(stability)}/100</span></div>
        <div><span class="summary-metric-label">Status</span><span class="summary-metric-val">${stability >= 65 ? "Stabil" : stability >= 40 ? "Tertekan" : "Rentan"}</span></div>
      `;
    }
  }

  root.BIOME_SIM = { draw, classifyBiome };
  if (typeof module !== "undefined" && module.exports) module.exports = { draw, classifyBiome };
})(typeof window !== "undefined" ? window : globalThis);
