/* Illustrated 60fps Biogeochemical Cycle Diorama Engine (Daur Air, Nitrogen, Sulfur, Fosfor).
   Features crisp directional flow arrows (halo backing + animated chevron flow + bold arrowheads
   at midpoint AND tip) and dramatic, unmistakably responsive visual reactions to all three sliders:
   Curah Hujan / Air, Tutupan Hutan & Pori, and Emisi Industri / Pupuk. */
(function (root) {
  "use strict";

  function clamp(v, lo, hi) { return Math.max(lo, Math.min(hi, v)); }
  function mix(a, b, t) { return a + (b - a) * clamp(t, 0, 1); }

  function parseRgb(col) {
    if (col.startsWith("#")) {
      const n = parseInt(col.slice(1), 16);
      return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
    }
    const m = col.match(/(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/);
    return m ? [Number(m[1]), Number(m[2]), Number(m[3])] : [128, 128, 128];
  }

  function mixHex(h1, h2, t) {
    const k = clamp(t, 0, 1);
    const a = parseRgb(h1), b = parseRgb(h2);
    const r = Math.round(a[0] * (1 - k) + b[0] * k);
    const g = Math.round(a[1] * (1 - k) + b[1] * k);
    const bl = Math.round(a[2] * (1 - k) + b[2] * k);
    return `rgb(${r},${g},${bl})`;
  }

  function themeColors(dark, mode, rain, forest, emission) {
    const rainN = clamp((rain - 20) / 80, 0, 1);
    const forestN = clamp((forest - 10) / 90, 0, 1);
    const emisN = clamp(emission / 100, 0, 1);
    const acidStress = mode === "sulfur" ? clamp((emission - 40) / 60, 0, 1) : 0;

    if (dark) {
      let skyTop = mixHex("#183647", "#1F262D", rainN * 0.85);
      let skyBot = mixHex("#2C5154", "#2B3238", rainN * 0.85);
      if (emisN > 0.1) {
        skyTop = mixHex(skyTop, "#3A2C22", emisN * (mode === "sulfur" ? 0.72 : 0.42));
        skyBot = mixHex(skyBot, "#4D3828", emisN * (mode === "sulfur" ? 0.65 : 0.38));
      }
      let hillFront = mixHex("#534631", "#2E5E44", forestN);
      let hillBack = mixHex("#453B2B", "#264B3A", forestN);
      let grassEdge = mixHex("#74613F", "#4B865E", forestN);
      let treeDark = mixHex("#1B3F30", "#4A482A", acidStress);
      let treeMid = mixHex("#295E44", "#6B6030", acidStress);
      let treeLit = mixHex("#3E825E", "#8A7638", acidStress);
      return {
        skyTop, skyBot, rainN, forestN, emisN, acidStress,
        sun: "#F3D388", sunGlow: "rgba(243, 211, 136, 0.22)",
        mtnFar: "#24393D", mtnMid: "#2A423C", cliff: "#53585A", cliffLit: "#6D7270",
        hillBack, hillFront, grassEdge,
        humus: mixHex("#332920", "#2C2017", forestN), topsoil: "#4E3A2A", subsoil: "#3B2B1F", bedrock: "#26282B",
        aquifer: `rgba(88, 190, 224, ${mix(0.14, 0.54, forestN * 0.65 + rainN * 0.35).toFixed(2)})`,
        aquiferLine: "#7AD2EE",
        waterTop: mixHex("#2A6B82", "#3E5247", emisN * 0.35),
        waterMid: "#1E4E63", waterBot: "#122F3D",
        mudPlume: "rgba(130, 96, 58, 0.65)",
        foam: "rgba(232, 245, 248, 0.5)",
        cloudTop: mixHex("#DDE7EA", "#58646C", rainN * 0.85 + emisN * 0.3),
        cloudBot: mixHex("#8CA1A9", "#283138", rainN * 0.88 + emisN * 0.45),
        treeDark, treeMid, treeLit, trunk: "#4C3626", stump: "#6D513A",
        rain: mode === "sulfur" && emission > 45 ? "rgba(255, 168, 92, 0.9)" : "rgba(148, 220, 245, 0.82)",
        vapor: "rgba(222, 245, 250, 0.56)",
        tagBg: "rgba(16, 24, 22, 0.9)", tagBorder: "rgba(162, 212, 196, 0.42)", tagInk: "#F2F7F4",
        arrowHalo: "rgba(12, 18, 16, 0.72)",
        gold: "#F5CE72", peach: "#F4A286", mint: "#7BE0BE", cyan: "#78D2F0", violet: "#C4B2F2", amber: "#F6AA58",
        sand: "#5A4D39", rockBed: "#353A3E", magma: "#FF7B44", algae: "#6FD168",
        inkMuted: "#A7B5AF"
      };
    }

    let skyTop = mixHex("#9AD5EB", "#6D8598", rainN * 0.88);
    let skyBot = mixHex("#F8F4DF", "#BFCAD0", rainN * 0.82);
    if (emisN > 0.1) {
      skyTop = mixHex(skyTop, "#B9A286", emisN * (mode === "sulfur" ? 0.74 : 0.44));
      skyBot = mixHex(skyBot, "#DECBB1", emisN * (mode === "sulfur" ? 0.68 : 0.4));
    }
    let hillFront = mixHex("#B39B6D", "#5D9664", forestN);
    let hillBack = mixHex("#C2AD81", "#7EB07D", forestN);
    let grassEdge = mixHex("#947D4E", "#417D49", forestN);
    let treeDark = mixHex("#296343", "#70662E", acidStress);
    let treeMid = mixHex("#3E7E57", "#8F7C37", acidStress);
    let treeLit = mixHex("#5FA16B", "#B39642", acidStress);
    return {
      skyTop, skyBot, rainN, forestN, emisN, acidStress,
      sun: "#F2B649", sunGlow: "rgba(242, 182, 73, 0.28)",
      mtnFar: "#8FB0BA", mtnMid: "#6D948B", cliff: "#8B8477", cliffLit: "#B0A794",
      hillBack, hillFront, grassEdge,
      humus: mixHex("#7D664B", "#4F3621", forestN), topsoil: "#866041", subsoil: "#A37E59", bedrock: "#68645D",
      aquifer: `rgba(54, 152, 198, ${mix(0.14, 0.56, forestN * 0.65 + rainN * 0.35).toFixed(2)})`,
      aquiferLine: "#1A7398",
      waterTop: mixHex("#57A8C4", "#7C8A6D", emisN * 0.38),
      waterMid: "#367E9A", waterBot: "#1F5068",
      mudPlume: "rgba(138, 92, 50, 0.62)",
      foam: "rgba(255, 255, 255, 0.78)",
      cloudTop: mixHex("#FFFFFF", "#98A4AE", rainN * 0.8 + emisN * 0.32),
      cloudBot: mixHex("#D7E4E8", "#5E6973", rainN * 0.86 + emisN * 0.45),
      treeDark, treeMid, treeLit, trunk: "#6E4C34", stump: "#8C694A",
      rain: mode === "sulfur" && emission > 45 ? "rgba(208, 86, 36, 0.92)" : "rgba(26, 108, 148, 0.84)",
      vapor: "rgba(255, 255, 255, 0.78)",
      tagBg: "rgba(253, 251, 246, 0.94)", tagBorder: "rgba(27, 99, 84, 0.34)", tagInk: "#17211C",
      arrowHalo: "rgba(255, 255, 255, 0.88)",
      gold: "#C47A12", peach: "#CC5D42", mint: "#145D4E", cyan: "#176B92", violet: "#5D4296", amber: "#C25B18",
      sand: "#C8B897", rockBed: "#7B766B", magma: "#D94B24", algae: "#3D8E3E",
      inkMuted: "#4C5852"
    };
  }

  /* ===================== SCENIC PRIMITIVES ===================== */
  function drawSkyAndSun(ctx, w, h, c, t, rainN, emisN, showRays) {
    const g = ctx.createLinearGradient(0, 0, 0, h * 0.66);
    g.addColorStop(0, c.skyTop);
    g.addColorStop(1, c.skyBot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h * 0.68);

    const sx = w * 0.86, sy = h * 0.16;
    const sunAlpha = clamp(1 - rainN * 0.72 - emisN * 0.42, 0.18, 1);
    const sunScale = mix(1.22, 0.82, rainN);
    ctx.save();
    ctx.globalAlpha = sunAlpha;
    const halo = ctx.createRadialGradient(sx, sy, 8, sx, sy, (52 + Math.sin(t * 1.4) * 5) * sunScale);
    halo.addColorStop(0, c.sunGlow);
    halo.addColorStop(1, "rgba(242,182,73,0)");
    ctx.fillStyle = halo;
    ctx.beginPath(); ctx.arc(sx, sy, 66 * sunScale, 0, Math.PI * 2); ctx.fill();

    if (showRays && rainN < 0.75) {
      ctx.strokeStyle = c.sunGlow;
      ctx.lineWidth = 2.6;
      for (let i = 0; i < 8; i++) {
        const a = t * 0.16 + i * (Math.PI / 4);
        ctx.beginPath();
        ctx.moveTo(sx + Math.cos(a) * 26 * sunScale, sy + Math.sin(a) * 26 * sunScale);
        ctx.lineTo(sx + Math.cos(a) * 40 * sunScale, sy + Math.sin(a) * 40 * sunScale);
        ctx.stroke();
      }
    }
    ctx.fillStyle = c.sun;
    ctx.beginPath(); ctx.arc(sx, sy, 19 * sunScale, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawVolumetricCloud(ctx, x, y, s, c, puffs = 5, alpha = 0.96) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = c.cloudBot;
    ctx.beginPath();
    ctx.ellipse(x, y + 6 * s, 44 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    const layout = [
      [-28, 2, 16, 12], [-12, -8, 22, 16], [8, -11, 24, 18], [27, -2, 18, 13], [4, 2, 26, 13]
    ];
    for (let i = 0; i < Math.min(puffs, layout.length); i++) {
      const [ox, oy, rx, ry] = layout[i];
      const pg = ctx.createLinearGradient(x + ox * s, y + (oy - ry) * s, x + ox * s, y + (oy + ry) * s);
      pg.addColorStop(0, c.cloudTop);
      pg.addColorStop(1, c.cloudBot);
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(x + ox * s, y + oy * s, rx * s, ry * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMountainRange(ctx, w, h, c, isCliffMode, isVolcanoMode, t) {
    ctx.fillStyle = c.mtnFar;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.56);
    ctx.lineTo(w * 0.11, h * 0.34);
    ctx.lineTo(w * 0.23, h * 0.48);
    ctx.lineTo(w * 0.36, h * 0.37);
    ctx.lineTo(w * 0.50, h * 0.52);
    ctx.lineTo(w * 0.64, h * 0.44);
    ctx.lineTo(w * 0.74, h * 0.58);
    ctx.lineTo(0, h * 0.62);
    ctx.closePath();
    ctx.fill();

    if (isVolcanoMode) {
      ctx.fillStyle = c.cliff;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.64);
      ctx.quadraticCurveTo(w * 0.08, h * 0.46, w * 0.135, h * 0.29);
      ctx.lineTo(w * 0.19, h * 0.29);
      ctx.quadraticCurveTo(w * 0.245, h * 0.46, w * 0.34, h * 0.64);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.cliffLit;
      ctx.beginPath();
      ctx.moveTo(w * 0.165, h * 0.29);
      ctx.lineTo(w * 0.19, h * 0.29);
      ctx.quadraticCurveTo(w * 0.245, h * 0.46, w * 0.34, h * 0.64);
      ctx.lineTo(w * 0.195, h * 0.62);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.magma;
      ctx.beginPath();
      ctx.ellipse(w * 0.162, h * 0.292, w * 0.028, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = c.magma;
      ctx.globalAlpha = 0.65 + Math.sin(t * 3.5) * 0.2;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(w * 0.155, h * 0.295);
      ctx.quadraticCurveTo(w * 0.145, h * 0.36, w * 0.165, h * 0.43);
      ctx.moveTo(w * 0.175, h * 0.295);
      ctx.quadraticCurveTo(w * 0.195, h * 0.35, w * 0.19, h * 0.40);
      ctx.stroke();
      ctx.globalAlpha = 1;
    } else if (isCliffMode) {
      ctx.fillStyle = c.cliff;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.26);
      ctx.lineTo(w * 0.14, h * 0.28);
      ctx.lineTo(w * 0.20, h * 0.36);
      ctx.lineTo(w * 0.26, h * 0.48);
      ctx.lineTo(w * 0.32, h * 0.58);
      ctx.lineTo(0, h * 0.64);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.cliffLit;
      [[0.31, 0.16], [0.39, 0.21], [0.47, 0.25], [0.54, 0.29]].forEach(([yf, xf]) => {
        ctx.beginPath();
        ctx.moveTo(0, h * yf);
        ctx.lineTo(w * xf, h * (yf + 0.015));
        ctx.lineTo(w * xf, h * (yf + 0.04));
        ctx.lineTo(0, h * (yf + 0.03));
        ctx.closePath();
        ctx.fill();
      });
    } else {
      ctx.fillStyle = c.mtnMid;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.60);
      ctx.lineTo(w * 0.13, h * 0.28);
      ctx.lineTo(w * 0.29, h * 0.56);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = c.cloudTop;
      ctx.globalAlpha = 0.88;
      ctx.beginPath();
      ctx.moveTo(w * 0.13, h * 0.28);
      ctx.lineTo(w * 0.09, h * 0.365);
      ctx.lineTo(w * 0.115, h * 0.35);
      ctx.lineTo(w * 0.13, h * 0.37);
      ctx.lineTo(w * 0.15, h * 0.35);
      ctx.lineTo(w * 0.175, h * 0.368);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function drawSoilAndOcean(ctx, w, h, c, t, showAquifer, algaeBoost, mudBoost, waveAmp) {
    ctx.fillStyle = c.hillBack;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.57);
    ctx.quadraticCurveTo(w * 0.22, h * 0.49, w * 0.42, h * 0.57);
    ctx.quadraticCurveTo(w * 0.56, h * 0.62, w * 0.67, h * 0.60);
    ctx.lineTo(w * 0.67, h * 0.68);
    ctx.lineTo(0, h * 0.68);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = c.hillFront;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.61);
    ctx.quadraticCurveTo(w * 0.30, h * 0.55, w * 0.66, h * 0.635);
    ctx.lineTo(w * 0.66, h * 0.68);
    ctx.lineTo(0, h * 0.68);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = c.grassEdge;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.615);
    ctx.quadraticCurveTo(w * 0.30, h * 0.555, w * 0.655, h * 0.638);
    ctx.stroke();

    const shoreX = w * 0.645;
    const humusH = h * mix(0.025, 0.068, c.forestN);
    ctx.fillStyle = c.humus;
    ctx.fillRect(0, h * 0.64, shoreX, humusH);
    ctx.fillStyle = c.topsoil;
    ctx.fillRect(0, h * 0.64 + humusH, shoreX, h * 0.17 - humusH);
    ctx.fillStyle = c.subsoil;
    ctx.fillRect(0, h * 0.81, shoreX + w * 0.08, h * 0.095);
    ctx.fillStyle = c.bedrock;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.905);
    ctx.lineTo(shoreX + w * 0.06, h * 0.905);
    ctx.quadraticCurveTo(w * 0.82, h * 0.885, w, h * 0.89);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Soil cracks when drought & low forest!
    if (c.rainN < 0.35 && c.forestN < 0.45) {
      ctx.strokeStyle = "rgba(40, 26, 16, 0.42)";
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 4; i++) {
        const cx = w * (0.14 + i * 0.12);
        ctx.beginPath();
        ctx.moveTo(cx, h * 0.64);
        ctx.lineTo(cx - 5, h * 0.69);
        ctx.lineTo(cx + 3, h * 0.74);
        ctx.stroke();
      }
    }

    // Dynamic aquifer thickness scaled by BOTH rain and forest infiltration
    if (showAquifer) {
      const aqThick = h * mix(0.022, 0.085, clamp(c.forestN * 0.62 + c.rainN * 0.48, 0, 1));
      ctx.fillStyle = c.aquifer;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.885 - aqThick);
      ctx.quadraticCurveTo(w * 0.34, h * 0.868 - aqThick, shoreX + 18, h * 0.895 - aqThick * 0.85);
      ctx.lineTo(shoreX + 18, h * 0.895);
      ctx.quadraticCurveTo(w * 0.34, h * 0.875, 0, h * 0.89);
      ctx.closePath();
      ctx.fill();
    }

    // Ocean basin
    const wg = ctx.createLinearGradient(0, h * 0.62, 0, h * 0.92);
    wg.addColorStop(0, c.waterTop);
    wg.addColorStop(0.55, c.waterMid);
    wg.addColorStop(1, c.waterBot);
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.moveTo(shoreX - 6, h * 0.635);
    for (let x = shoreX - 6; x <= w + 12; x += 12) {
      ctx.lineTo(x, h * 0.632 + Math.sin(x * 0.045 + t * (2.2 + waveAmp * 0.35)) * waveAmp);
    }
    ctx.lineTo(w, h * 0.90);
    ctx.lineTo(shoreX + 20, h * 0.90);
    ctx.quadraticCurveTo(shoreX, h * 0.76, shoreX - 6, h * 0.635);
    ctx.closePath();
    ctx.fill();

    // Muddy sediment erosion plume into sea when deforestation + rain happen!
    if (mudBoost > 0.08) {
      ctx.save();
      const mg = ctx.createRadialGradient(shoreX + 12, h * 0.66, 6, shoreX + 35, h * 0.71, w * mix(0.08, 0.24, mudBoost));
      mg.addColorStop(0, c.mudPlume);
      mg.addColorStop(1, "rgba(138,92,50,0)");
      ctx.fillStyle = mg;
      ctx.beginPath();
      ctx.ellipse(shoreX + 26, h * 0.69, w * mix(0.07, 0.22, mudBoost), h * mix(0.04, 0.12, mudBoost), 0.15, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    ctx.fillStyle = c.sand;
    ctx.beginPath();
    ctx.moveTo(shoreX - 4, h * 0.64);
    ctx.quadraticCurveTo(shoreX + 26, h * 0.84, w, h * 0.89);
    ctx.lineTo(w, h * 0.915);
    ctx.quadraticCurveTo(shoreX + 16, h * 0.86, shoreX - 10, h * 0.66);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = c.foam;
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = shoreX; x <= w; x += 10) {
      const y = h * 0.634 + Math.sin(x * 0.045 + t * (2.2 + waveAmp * 0.35)) * waveAmp;
      if (x === shoreX) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Eutrophication algal bloom mat scaling visibly with fertilizer/emission
    if (algaeBoost > 0.05) {
      ctx.save();
      ctx.fillStyle = c.algae;
      ctx.globalAlpha = clamp(algaeBoost * 0.9, 0, 0.9);
      const count = Math.round(algaeBoost * 24);
      for (let i = 0; i < count; i++) {
        const ax = shoreX + 8 + ((i * 15) % Math.max(30, (w - shoreX) * 0.88));
        const ay = h * 0.642 + Math.sin(t * 1.9 + i) * waveAmp * 0.6 + (i % 4) * 4.2;
        ctx.beginPath();
        ctx.ellipse(ax, ay, 9 + (i % 4) * 4, 2.8 + algaeBoost * 1.8, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }

  function drawStump(ctx, x, y, s, c) {
    ctx.fillStyle = c.stump;
    ctx.fillRect(x - 5 * s, y - 6 * s, 10 * s, 7 * s);
    ctx.fillStyle = "#DEC29A";
    ctx.beginPath(); ctx.ellipse(x, y - 6 * s, 5.2 * s, 2.2 * s, 0, 0, Math.PI * 2); ctx.fill();
  }

  function drawBroadleafTree(ctx, x, y, s, c, t, phase) {
    const sway = Math.sin(t * 1.45 + phase) * 2.5 * s;
    ctx.fillStyle = c.trunk;
    ctx.fillRect(x - 3 * s, y - 22 * s, 6 * s, 23 * s);
    ctx.fillStyle = c.treeDark;
    ctx.beginPath(); ctx.arc(x - 9 * s + sway * 0.7, y - 27 * s, 12 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.treeMid;
    ctx.beginPath(); ctx.arc(x + 9 * s + sway * 0.8, y - 26 * s, 11.5 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = c.treeLit;
    ctx.beginPath(); ctx.arc(x + sway, y - 34 * s, 14 * s, 0, Math.PI * 2); ctx.fill();
  }

  function drawPineTree(ctx, x, y, s, c, t, phase) {
    const sway = Math.sin(t * 1.3 + phase) * 2 * s;
    ctx.fillStyle = c.trunk;
    ctx.fillRect(x - 2.4 * s, y - 14 * s, 4.8 * s, 15 * s);
    [[-10, 14, 15, c.treeDark], [-20, 11.5, 14, c.treeMid], [-30, 8.5, 12, c.treeLit]].forEach(([oy, hw, ht, col], idx) => {
      const sw = sway * (0.4 + idx * 0.3);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.moveTo(x + sw, y + (oy - ht) * s);
      ctx.lineTo(x + hw * s + sw * 0.3, y + oy * s);
      ctx.lineTo(x - hw * s + sw * 0.3, y + oy * s);
      ctx.closePath();
      ctx.fill();
    });
  }

  function drawMushroom(ctx, x, y, s, c) {
    ctx.fillStyle = "#EADCC6";
    ctx.fillRect(x - 2 * s, y - 8 * s, 4 * s, 9 * s);
    ctx.fillStyle = c.peach;
    ctx.beginPath(); ctx.ellipse(x, y - 8 * s, 7.5 * s, 4.8 * s, 0, Math.PI, 0, false); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.72)";
    ctx.beginPath(); ctx.arc(x - 2.5 * s, y - 10 * s, 1.1 * s, 0, Math.PI * 2); ctx.arc(x + 2.5 * s, y - 9.5 * s, 0.9 * s, 0, Math.PI * 2); ctx.fill();
  }

  function drawFactory(ctx, x, y, s, c, emission, t) {
    ctx.fillStyle = c.cliff;
    ctx.fillRect(x, y - 24 * s, 34 * s, 25 * s);
    ctx.beginPath();
    ctx.moveTo(x, y - 24 * s);
    ctx.lineTo(x + 11 * s, y - 33 * s);
    ctx.lineTo(x + 11 * s, y - 24 * s);
    ctx.lineTo(x + 22 * s, y - 33 * s);
    ctx.lineTo(x + 22 * s, y - 24 * s);
    ctx.lineTo(x + 34 * s, y - 24 * s);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = c.gold;
    ctx.globalAlpha = 0.78;
    for (let i = 0; i < 3; i++) ctx.fillRect(x + (5 + i * 10) * s, y - 14 * s, 6 * s, 7 * s);
    ctx.globalAlpha = 1;
    ctx.fillStyle = c.bedrock;
    ctx.fillRect(x + 24 * s, y - 50 * s, 8 * s, 28 * s);
    ctx.fillStyle = c.peach;
    ctx.fillRect(x + 24 * s, y - 47 * s, 8 * s, 3.5 * s);

    if (emission > 4) {
      const count = Math.max(2, Math.round(emission / 8));
      for (let i = 0; i < count; i++) {
        const p = ((t * (0.28 + emission * 0.002) + i / count) % 1);
        const sx = x + 28 * s + p * (22 + emission * 0.42) * s + Math.sin(t * 2 + i) * 5;
        const sy = y - 52 * s - p * (55 + emission * 0.55) * s;
        const r = (4 + p * (10 + emission * 0.14)) * s;
        ctx.fillStyle = c.cloudBot;
        ctx.globalAlpha = (1 - p) * clamp(0.18 + emission * 0.007, 0.18, 0.86);
        ctx.beginPath(); ctx.arc(sx, sy, r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
  }

  /* ===================== UNMISTAKABLE DIRECTIONAL ARROWS ===================== */
  function quadPoint(p0, p1, p2, u) {
    const inv = 1 - u;
    return [
      inv * inv * p0[0] + 2 * inv * u * p1[0] + u * u * p2[0],
      inv * inv * p0[1] + 2 * inv * u * p1[1] + u * u * p2[1]
    ];
  }

  function quadTangent(p0, p1, p2, u) {
    const inv = 1 - u;
    return [
      2 * inv * (p1[0] - p0[0]) + 2 * u * (p2[0] - p1[0]),
      2 * inv * (p1[1] - p0[1]) + 2 * u * (p2[1] - p1[1])
    ];
  }

  function drawArrowHead(ctx, x, y, dx, dy, size, color, haloColor) {
    const ang = Math.atan2(dy, dx);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.beginPath();
    ctx.moveTo(size * 0.85, 0);
    ctx.lineTo(-size * 0.72, -size * 0.62);
    ctx.lineTo(-size * 0.36, 0);
    ctx.lineTo(-size * 0.72, size * 0.62);
    ctx.closePath();
    ctx.strokeStyle = haloColor;
    ctx.lineWidth = 2.6;
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function drawDirectionalFlow(ctx, p0, p1, p2, color, c, t, speed, thickness = 3, showMidArrow = true) {
    ctx.save();
    // 1. Contrasting outer halo so the path pops cleanly over ANY landscape color
    ctx.strokeStyle = c.arrowHalo;
    ctx.lineWidth = thickness + 3.2;
    ctx.lineCap = "round";
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
    ctx.stroke();

    // 2. Crisp colored flow ribbon
    ctx.strokeStyle = color;
    ctx.lineWidth = thickness;
    ctx.globalAlpha = 0.92;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
    ctx.stroke();

    // 3. Moving directional dashes streaming forward
    ctx.strokeStyle = "#FFFFFF";
    ctx.lineWidth = Math.max(1.4, thickness * 0.42);
    ctx.setLineDash([4, 10]);
    ctx.lineDashOffset = -t * speed * 115;
    ctx.globalAlpha = 0.72;
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.quadraticCurveTo(p1[0], p1[1], p2[0], p2[1]);
    ctx.stroke();
    ctx.setLineDash([]);

    // 4. Crisp solid arrowheads pointing clearly along the curve
    if (showMidArrow) {
      const mp = quadPoint(p0, p1, p2, 0.5);
      const mt = quadTangent(p0, p1, p2, 0.5);
      ctx.globalAlpha = 1;
      drawArrowHead(ctx, mp[0], mp[1], mt[0], mt[1], 7.2 + thickness * 0.45, color, c.arrowHalo);
    }
    const ep = quadPoint(p0, p1, p2, 0.96);
    const et = quadTangent(p0, p1, p2, 0.96);
    ctx.globalAlpha = 1;
    drawArrowHead(ctx, ep[0], ep[1], et[0], et[1], 8.2 + thickness * 0.5, color, c.arrowHalo);

    // 5. Traveling glowing chevron bead gliding strictly in direction of flow
    for (let i = 0; i < 2; i++) {
      const u = (t * speed + i * 0.5) % 1;
      const gp = quadPoint(p0, p1, p2, u);
      const gt = quadTangent(p0, p1, p2, u);
      ctx.globalAlpha = clamp(Math.sin(u * Math.PI) * 1.15, 0, 1);
      drawArrowHead(ctx, gp[0], gp[1], gt[0], gt[1], 5.6 + thickness * 0.25, "#FFFFFF", color);
    }
    ctx.restore();
  }

  function drawRainStreaks(ctx, w, h, c, t, rain, xMinFrac, xMaxFrac, yTopFrac, ySpanFrac, maxDrops) {
    const count = Math.round(clamp((rain - 15) / 85, 0, 1) * maxDrops);
    if (count <= 0) return;
    ctx.save();
    ctx.strokeStyle = c.rain;
    ctx.lineWidth = mix(1.3, 2.3, c.rainN);
    ctx.lineCap = "round";
    for (let i = 0; i < count; i++) {
      const span = (t * mix(0.85, 1.55, c.rainN) + i * 0.137) % 1;
      const rx = w * (xMinFrac + ((i * 29) % 100) * 0.01 * (xMaxFrac - xMinFrac)) - span * 18;
      const ry = h * yTopFrac + span * h * ySpanFrac;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4.5, ry + mix(9, 15, c.rainN));
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawForestBand(ctx, w, h, c, t, forest, startX, endX, baseY, maxTrees = 9) {
    const active = Math.max(1, Math.round(mix(1, maxTrees, c.forestN)));
    const step = (endX - startX) / Math.max(1, maxTrees - 1);
    for (let i = 0; i < maxTrees; i++) {
      const tx = w * (startX + i * step);
      const ty = h * (baseY + Math.sin(tx * 0.015) * 0.012);
      if (i < active) {
        if (i % 2 === 0) drawPineTree(ctx, tx, ty, 0.78 + (i % 3) * 0.1, c, t, i * 0.75);
        else drawBroadleafTree(ctx, tx, ty, 0.78 + (i % 2) * 0.16, c, t, i * 1.1);
      } else if (i % 2 === 0) {
        drawStump(ctx, tx, ty + 2, 0.9, c);
      }
    }
  }

  function drawCallout(ctx, x, y, text, color, c, w) {
    const fs = clamp(w * 0.0155, 9.2, 11.2);
    ctx.save();
    ctx.font = `600 ${fs.toFixed(1)}px "Plus Jakarta Sans", system-ui, sans-serif`;
    const tw = ctx.measureText(text).width;
    const padX = 7.5, h = 21, bw = tw + padX * 2 + 9;
    const bx = clamp(x - bw / 2, 6, w - bw - 6);
    const by = y - h / 2;

    ctx.fillStyle = c.tagBg;
    ctx.strokeStyle = c.tagBorder;
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, h, 999); ctx.fill(); ctx.stroke();

    ctx.fillStyle = color;
    ctx.beginPath(); ctx.arc(bx + 9, by + h / 2, 3.2, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = c.tagInk;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText(text, bx + 16, by + h / 2 + 0.5);
    ctx.restore();
  }

  function drawLiveStatusBadge(ctx, w, c, rain, forest, emission, mode) {
    // Skip redundant in-canvas pill on narrow mobile screens to keep clouds & labels overlap-free
    if (w < 460) return;
    const rTxt = rain >= 75 ? "Hujan lebat" : rain >= 45 ? "Hujan sedang" : "Cerah/kering";
    const fTxt = forest >= 70 ? "Hutan rapat" : forest >= 35 ? "Hutan sedang" : "Gundul";
    const eTxt = emission >= 65
      ? (mode === "sulfur" ? "Hujan asam" : "Polusi tinggi")
      : emission >= 35 ? "Emisi sedang" : "Udara bersih";
    const label = `${rTxt}  ·  ${fTxt}  ·  ${eTxt}`;
    ctx.save();
    const fs = clamp(w * 0.015, 9.5, 11);
    ctx.font = `600 ${fs.toFixed(1)}px "JetBrains Mono", monospace`;
    const bw = ctx.measureText(label).width + 20;
    ctx.fillStyle = c.tagBg;
    ctx.strokeStyle = c.tagBorder;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect(10, 10, bw, 24, 999); ctx.fill(); ctx.stroke();
    ctx.fillStyle = c.tagInk;
    ctx.textAlign = "left"; ctx.textBaseline = "middle";
    ctx.fillText(label, 20, 22.5);
    ctx.restore();
  }

  /* ===================== 4 CYCLE RENDERERS ===================== */
  function drawWaterCycle(ctx, w, h, c, t, rain, forest, emission) {
    const waveAmp = mix(1.4, 5.2, c.rainN);
    const mudBoost = c.rainN * (1 - c.forestN);
    drawSkyAndSun(ctx, w, h, c, t, c.rainN, c.emisN * 0.28, true);
    drawMountainRange(ctx, w, h, c, false, false, t);
    drawSoilAndOcean(ctx, w, h, c, t, true, 0, mudBoost, waveAmp);
    drawForestBand(ctx, w, h, c, t, forest, 0.18, 0.56, 0.59, 9);

    // Subtle clouds & evaporation scaling strongly with rain/sun
    const cloudScale = mix(0.56, 1.32, c.rainN);
    const drift = Math.sin(t * 0.2) * 18;
    drawVolumetricCloud(ctx, w * 0.25 + drift * 0.6, h * 0.19, cloudScale, c, c.rainN > 0.45 ? 5 : 4, mix(0.75, 0.99, c.rainN));
    drawVolumetricCloud(ctx, w * 0.48 - drift * 0.45, h * 0.15, cloudScale * 0.92, c, 5, mix(0.65, 0.96, c.rainN));
    if (c.rainN > 0.25) drawVolumetricCloud(ctx, w * 0.72 + drift * 0.5, h * 0.20, cloudScale * 0.76, c, 4, mix(0.5, 0.9, c.rainN));

    // Falling rain + splashes
    drawRainStreaks(ctx, w, h, c, t, rain, 0.14, 0.58, 0.22, 0.39, 78);
    if (rain > 30) {
      const rings = Math.round(mix(2, 7, c.rainN));
      ctx.save(); ctx.strokeStyle = c.rain; ctx.lineWidth = 1.4;
      for (let i = 0; i < rings; i++) {
        const sp = (t * 0.95 + i * 0.23) % 1;
        ctx.globalAlpha = (1 - sp) * 0.62;
        ctx.beginPath(); ctx.ellipse(w * (0.19 + i * 0.06), h * 0.61, 2 + sp * 10, 1 + sp * 3, 0, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    // Thick clear runoff stream (wider & muddy brown when forest low + rain high!)
    const runoffW = mix(1.6, 8.8, clamp(c.rainN * (1.15 - c.forestN * 0.72), 0.05, 1));
    ctx.save();
    ctx.strokeStyle = mudBoost > 0.35 ? "#8C6239" : c.cyan;
    ctx.lineWidth = runoffW; ctx.lineCap = "round"; ctx.globalAlpha = 0.85;
    ctx.beginPath(); ctx.moveTo(w * 0.16, h * 0.57); ctx.quadraticCurveTo(w * 0.42, h * 0.608, w * 0.65, h * 0.642); ctx.stroke();
    ctx.restore();

    // Unmistakable directional cycle arrows!
    const spd = mix(0.24, 0.72, c.rainN);
    drawDirectionalFlow(ctx, [w * 0.82, h * 0.61], [w * 0.84, h * 0.40], [w * 0.75, h * 0.22], c.cyan, c, t, spd, mix(2.2, 3.6, c.rainN)); // Evaporasi UP
    drawDirectionalFlow(ctx, [w * 0.71, h * 0.18], [w * 0.54, h * 0.09], [w * 0.33, h * 0.16], c.cyan, c, t, spd * 0.9, 2.8); // Kondensasi/Angin LEFT
    drawDirectionalFlow(ctx, [w * 0.31, h * 0.23], [w * 0.28, h * 0.40], [w * 0.25, h * 0.56], c.cyan, c, t, spd * 1.15, mix(1.8, 4.0, c.rainN)); // Presipitasi DOWN
    if (forest > 20) {
      drawDirectionalFlow(ctx, [w * 0.46, h * 0.53], [w * 0.47, h * 0.36], [w * 0.45, h * 0.22], c.mint, c, t, spd * 0.75, mix(1.5, 3.2, c.forestN)); // Transpirasi UP
    }
    drawDirectionalFlow(ctx, [w * 0.20, h * 0.64], [w * 0.21, h * 0.74], [w * 0.23, h * 0.84], c.aquiferLine, c, t, spd * 0.7, mix(1.5, 3.8, c.forestN)); // Infiltrasi DOWN
    drawDirectionalFlow(ctx, [w * 0.24, h * 0.855], [w * 0.46, h * 0.85], [w * 0.71, h * 0.845], c.aquiferLine, c, t, spd * 0.6, mix(1.6, 3.8, c.forestN)); // Akuifer RIGHT
    drawDirectionalFlow(ctx, [w * 0.36, h * 0.595], [w * 0.50, h * 0.618], [w * 0.64, h * 0.64], mudBoost > 0.35 ? c.amber : c.cyan, c, t, spd * 1.05, mix(1.8, 4.0, clamp(1 - c.forestN * 0.7, 0.2, 1)), false); // Run-off RIGHT

    // Optional light smog wisp in Air when industrial emission rises
    if (emission > 30) {
      drawFactory(ctx, w * 0.60, h * 0.625, 0.56, c, emission, t);
    }

    const compact = w < 460;
    drawCallout(ctx, w * 0.54, h * 0.095, "Kondensasi", c.cyan, c, w);
    drawCallout(ctx, w * 0.26, h * 0.36, "Presipitasi", c.cyan, c, w);
    drawCallout(ctx, w * 0.52, h * 0.37, "Transpirasi", c.mint, c, w);
    drawCallout(ctx, w * 0.86, h * 0.46, "Evaporasi", c.cyan, c, w);
    drawCallout(ctx, w * 0.54, h * 0.57, "Run-off", mudBoost > 0.35 ? c.amber : c.cyan, c, w);
    drawCallout(ctx, w * 0.16, h * 0.74, "Infiltrasi", c.aquiferLine, c, w);
    drawCallout(ctx, w * 0.49, h * 0.90, compact ? "Akuifer" : "Akuifer ke Laut", c.aquiferLine, c, w);
    drawLiveStatusBadge(ctx, w, c, rain, forest, emission, "air");
  }

  function drawNitrogenCycle(ctx, w, h, c, t, rain, forest, emission) {
    const waveAmp = mix(1.5, 4.2, c.rainN);
    const algaeBoost = clamp((emission - 20) / 80, 0, 1);
    drawSkyAndSun(ctx, w, h, c, t, c.rainN * 0.75, c.emisN * 0.35, true);
    drawMountainRange(ctx, w, h, c, false, false, t);
    drawSoilAndOcean(ctx, w, h, c, t, false, algaeBoost, c.rainN * (1 - c.forestN) * 0.7, waveAmp);
    drawForestBand(ctx, w, h, c, t, forest, 0.38, 0.56, 0.595, 5);

    // Floating N2 diatomic gas pairs
    for (let i = 0; i < 6; i++) {
      const gx = w * (0.14 + ((i * 0.13 + Math.sin(t * 0.5 + i) * 0.02) % 0.72));
      const gy = h * (0.11 + (i % 2) * 0.055 + Math.cos(t * 0.7 + i) * 0.012);
      ctx.save(); ctx.fillStyle = c.cyan; ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(gx - 3.6, gy, 3.8, 0, Math.PI * 2); ctx.arc(gx + 3.6, gy, 3.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = c.tagInk; ctx.font = `700 8px "JetBrains Mono", monospace`; ctx.textAlign = "center";
      ctx.fillText("N2", gx, gy + 12); ctx.restore();
    }

    // Cloud + rain + lightning frequency scales with rain!
    const lx = w * 0.30;
    const cScale = mix(0.6, 1.18, c.rainN);
    drawVolumetricCloud(ctx, lx, h * 0.18, cScale, c, 5, 0.95);
    drawRainStreaks(ctx, w, h, c, t, rain, 0.21, 0.44, 0.22, 0.39, 46);
    const flashPeriod = mix(0.25, 0.7, c.rainN);
    const pulse = (t * flashPeriod) % 1;
    if (pulse < 0.26 && rain > 25) {
      ctx.save(); ctx.strokeStyle = c.gold; ctx.lineWidth = 3.2; ctx.lineJoin = "round";
      ctx.globalAlpha = 1 - pulse / 0.26;
      ctx.beginPath(); ctx.moveTo(lx, h * 0.23); ctx.lineTo(lx - 11, h * 0.35); ctx.lineTo(lx + 4, h * 0.37); ctx.lineTo(lx - 8, h * 0.54); ctx.stroke();
      ctx.restore();
    }

    // Hero Legume plant + underground Rhizobium nodules
    const legX = w * 0.19, groundY = h * 0.625;
    drawBroadleafTree(ctx, legX, groundY, 1.06, c, t, 0.4);
    drawMushroom(ctx, w * 0.31, h * 0.62, 1.15, c);
    if (emission > 22) drawFactory(ctx, w * 0.53, h * 0.625, 0.62, c, emission, t);

    ctx.save();
    ctx.strokeStyle = "#CFA978"; ctx.lineWidth = 2.6; ctx.lineCap = "round";
    [[legX, groundY, legX - 24, h * 0.76], [legX, groundY, legX - 6, h * 0.80], [legX, groundY, legX + 22, h * 0.75], [legX + 12, h * 0.69, legX + 34, h * 0.78]].forEach(([x1, y1, x2, y2]) => {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) * 0.5 - 6, (y1 + y2) * 0.5, x2, y2); ctx.stroke();
    });
    const nodPulse = 0.88 + Math.sin(t * 3.2) * 0.18;
    [[legX - 18, h * 0.735], [legX - 5, h * 0.765], [legX + 15, h * 0.725], [legX + 26, h * 0.76]].forEach(([nx, ny]) => {
      ctx.fillStyle = c.peach; ctx.beginPath(); ctx.arc(nx, ny, 4.8 * nodPulse, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    const spd = mix(0.28, 0.65, c.rainN * 0.6 + c.emisN * 0.4);
    // Crystal-clear directional arrows
    drawDirectionalFlow(ctx, [w * 0.16, h * 0.24], [w * 0.11, h * 0.48], [legX - 10, h * 0.72], c.peach, c, t, spd, 2.8); // N2 -> Rhizobium DOWN
    drawDirectionalFlow(ctx, [w * 0.30, h * 0.27], [w * 0.30, h * 0.44], [w * 0.30, h * 0.59], c.gold, c, t, spd * 1.1, mix(1.6, 3.2, c.rainN)); // Petir DOWN
    drawDirectionalFlow(ctx, [legX + 24, h * 0.76], [w * 0.36, h * 0.82], [w * 0.49, h * 0.76], c.gold, c, t, spd, 2.8); // NH4+ -> NO3- RIGHT
    drawDirectionalFlow(ctx, [w * 0.49, h * 0.75], [w * 0.45, h * 0.62], [w * 0.43, h * 0.48], c.mint, c, t, spd, mix(1.8, 3.4, c.forestN)); // Asimilasi UP
    drawDirectionalFlow(ctx, [w * 0.57, h * 0.76], [w * 0.67, h * 0.50], [w * 0.61, h * 0.20], c.violet, c, t, spd * 0.9, 2.8); // Denitrifikasi UP
    if (emission > 18) {
      drawDirectionalFlow(ctx, [w * 0.50, h * 0.64], [w * 0.60, h * 0.65], [w * 0.74, h * 0.67], c.amber, c, t, spd * 1.2, mix(1.6, 3.8, c.emisN), false); // Pupuk berlebih -> Laut RIGHT
    }

    const compact = w < 460;
    drawCallout(ctx, w * 0.58, h * 0.10, compact ? "N2 (78%)" : "N2 Atmosfer (78%)", c.cyan, c, w);
    drawCallout(ctx, w * (compact ? 0.24 : 0.33), h * (compact ? 0.30 : 0.34), compact ? "Petir" : "Fiksasi Petir", c.gold, c, w);
    drawCallout(ctx, w * (compact ? 0.18 : 0.17), h * (compact ? 0.81 : 0.835), compact ? "Rhizobium" : "Fiksasi Rhizobium", c.peach, c, w);
    drawCallout(ctx, w * 0.34, h * 0.68, "Amonifikasi", c.gold, c, w);
    drawCallout(ctx, w * (compact ? 0.58 : 0.50), h * (compact ? 0.855 : 0.835), compact ? "Nitrifikasi" : "Nitrifikasi (NO3-)", c.gold, c, w);
    drawCallout(ctx, w * (compact ? 0.46 : 0.45), h * (compact ? 0.44 : 0.41), "Asimilasi", c.mint, c, w);
    drawCallout(ctx, w * (compact ? 0.80 : 0.68), h * (compact ? 0.36 : 0.40), "Denitrifikasi", c.violet, c, w);
    drawLiveStatusBadge(ctx, w, c, rain, forest, emission, "nitrogen");
  }

  function drawSulfurCycle(ctx, w, h, c, t, rain, forest, emission) {
    const waveAmp = mix(1.5, 4.6, c.rainN);
    drawSkyAndSun(ctx, w, h, c, t, c.rainN * 0.65, c.emisN, false);
    drawMountainRange(ctx, w, h, c, false, true, t);
    drawSoilAndOcean(ctx, w, h, c, t, false, 0, c.rainN * (1 - c.forestN) * 0.5, waveAmp);
    drawForestBand(ctx, w, h, c, t, forest, 0.25, 0.41, 0.595, 4);

    // Volcano plume escalates dramatically with emission!
    const vx = w * 0.162, vy = h * 0.285;
    const vCount = Math.max(4, Math.round(4 + c.emisN * 8));
    for (let i = 0; i < vCount; i++) {
      const p = (t * 0.28 + i / vCount) % 1;
      ctx.fillStyle = c.cloudBot;
      ctx.globalAlpha = (1 - p) * mix(0.32, 0.85, c.emisN);
      ctx.beginPath();
      ctx.arc(vx + p * w * mix(0.10, 0.22, c.emisN) + Math.sin(t * 2 + i) * 5, vy - p * h * mix(0.11, 0.19, c.emisN), 6 + p * mix(14, 28, c.emisN), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    drawFactory(ctx, w * 0.45, h * 0.625, 0.94, c, emission, t);
    drawMushroom(ctx, w * 0.22, h * 0.625, 1.0, c);

    // Cloud scale tracks rain + emission
    const cScale = mix(0.65, 1.25, clamp(c.rainN * 0.7 + c.emisN * 0.4, 0, 1));
    drawVolumetricCloud(ctx, w * 0.42, h * 0.17, cScale, c, 5, 0.97);
    drawVolumetricCloud(ctx, w * 0.69, h * 0.19, cScale * 0.86, c, 4, 0.9);
    drawRainStreaks(ctx, w, h, c, t, rain, 0.25, 0.61, 0.22, 0.40, 72);

    ctx.fillStyle = "#4A4331";
    ctx.beginPath(); ctx.moveTo(w * 0.70, h * 0.90); ctx.lineTo(w * 0.96, h * 0.89); ctx.lineTo(w * 0.96, h * 0.955); ctx.lineTo(w * 0.72, h * 0.955); ctx.closePath(); ctx.fill();
    ctx.fillStyle = c.gold;
    for (let i = 0; i < 6; i++) { ctx.globalAlpha = 0.78; ctx.beginPath(); ctx.arc(w * (0.74 + i * 0.036), h * 0.925, 2.6, 0, Math.PI * 2); ctx.fill(); }
    ctx.globalAlpha = 1;

    const spd = mix(0.28, 0.72, c.emisN * 0.6 + c.rainN * 0.4);
    const rainColor = emission > 45 ? c.amber : c.cyan;
    drawDirectionalFlow(ctx, [w * 0.19, h * 0.26], [w * 0.29, h * 0.15], [w * 0.39, h * 0.17], c.magma, c, t, spd, mix(2.2, 3.6, c.emisN)); // Vulkanik -> Awan
    drawDirectionalFlow(ctx, [w * 0.51, h * 0.45], [w * 0.52, h * 0.31], [w * 0.46, h * 0.20], c.amber, c, t, spd, mix(1.8, 3.8, c.emisN)); // Pabrik -> Awan UP
    drawDirectionalFlow(ctx, [w * 0.37, h * 0.23], [w * 0.34, h * 0.43], [w * 0.31, h * 0.61], rainColor, c, t, spd * 1.1, mix(1.8, 3.8, c.rainN)); // Hujan asam DOWN
    drawDirectionalFlow(ctx, [w * 0.30, h * 0.74], [w * 0.50, h * 0.81], [w * 0.75, h * 0.91], c.gold, c, t, spd * 0.7, 2.8); // Sedimen sulfida RIGHT
    drawDirectionalFlow(ctx, [w * 0.82, h * 0.62], [w * 0.82, h * 0.40], [w * 0.72, h * 0.21], c.cyan, c, t, spd * 0.8, 2.8); // DMS/H2S UP

    const compact = w < 460;
    drawCallout(ctx, w * 0.15, h * 0.16, compact ? "SO2 Vulkanik" : "Emisi Vulkanik SO2", c.magma, c, w);
    drawCallout(ctx, w * 0.49, h * 0.115, emission > 45 ? (compact ? "Hujan Asam" : "Hujan Asam (H2SO4)") : (compact ? "Sulfat" : "Deposisi Sulfat"), rainColor, c, w);
    drawCallout(ctx, w * (compact ? 0.52 : 0.58), h * (compact ? 0.50 : 0.48), compact ? "Pabrik" : "Asap Industri", c.amber, c, w);
    drawCallout(ctx, w * 0.29, h * 0.74, compact ? "SO4²⁻ Tanah" : "Ion SO4²⁻ Tanah", c.mint, c, w);
    drawCallout(ctx, w * (compact ? 0.83 : 0.83), h * (compact ? 0.38 : 0.44), compact ? "DMS/H2S" : "DMS & H2S Laut", c.cyan, c, w);
    drawCallout(ctx, w * 0.82, h * 0.95, compact ? "Sulfida" : "Sedimen Sulfida", c.gold, c, w);
    drawLiveStatusBadge(ctx, w, c, rain, forest, emission, "sulfur");
  }

  function drawPhosphorusCycle(ctx, w, h, c, t, rain, forest, emission) {
    const waveAmp = mix(1.4, 4.4, c.rainN);
    const algaeBoost = clamp((emission - 18) / 82, 0, 1);
    drawSkyAndSun(ctx, w, h, c, t, c.rainN * 0.35, c.emisN * 0.25, true);
    drawMountainRange(ctx, w, h, c, true, false, t);
    drawSoilAndOcean(ctx, w, h, c, t, false, algaeBoost, c.rainN * (1 - c.forestN) * 0.75, waveAmp);
    drawForestBand(ctx, w, h, c, t, forest, 0.31, 0.57, 0.60, 6);
    drawMushroom(ctx, w * 0.46, h * 0.618, 1.15, c);

    // Clear sky badge emphasizing ZERO atmospheric gas phase
    drawCallout(ctx, w * 0.58, h * 0.125, "Tanpa fase gas di atmosfer", c.mint, c, w);

    // Seabird silhouette (guano)
    const bx = w * 0.24 + Math.sin(t * 0.8) * 14, by = h * 0.24 + Math.cos(t * 1.4) * 5;
    ctx.strokeStyle = c.tagInk; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(bx - 10, by);
    ctx.quadraticCurveTo(bx - 5, by - 5 - Math.sin(t * 6) * 4, bx, by);
    ctx.quadraticCurveTo(bx + 5, by - 5 - Math.sin(t * 6) * 4, bx + 10, by);
    ctx.stroke();

    // Weathering cloud & rain directly over limestone cliff scales strongly with rain!
    drawVolumetricCloud(ctx, w * 0.12, h * 0.15, mix(0.5, 1.05, c.rainN), c, 4, mix(0.6, 0.95, c.rainN));
    drawRainStreaks(ctx, w, h, c, t, rain, 0.02, 0.24, 0.19, 0.36, 42);

    ctx.fillStyle = c.rockBed;
    ctx.fillRect(w * 0.69, h * 0.90, w * 0.30, h * 0.06);

    const spd = mix(0.24, 0.68, c.rainN);
    // Clear directional sediment loop arrows!
    drawDirectionalFlow(ctx, [w * 0.13, h * 0.42], [w * 0.24, h * 0.60], [w * 0.35, h * 0.74], c.gold, c, t, spd, mix(1.8, 3.8, c.rainN)); // Pelapukan DOWN-RIGHT
    drawDirectionalFlow(ctx, [w * 0.36, h * 0.73], [w * 0.35, h * 0.60], [w * 0.36, h * 0.47], c.mint, c, t, spd * 0.9, mix(1.6, 3.4, c.forestN)); // Serapan UP
    drawDirectionalFlow(ctx, [w * 0.45, h * 0.62], [w * 0.57, h * 0.64], [w * 0.73, h * 0.67], c.amber, c, t, spd * 1.1, mix(1.8, 4.0, clamp(c.rainN * 0.6 + c.emisN * 0.6, 0.1, 1))); // Limpasan RIGHT
    drawDirectionalFlow(ctx, [w * 0.81, h * 0.68], [w * 0.82, h * 0.79], [w * 0.82, h * 0.89], c.gold, c, t, spd * 0.7, 2.8); // Sedimentasi DOWN
    drawDirectionalFlow(ctx, [w * 0.78, h * 0.94], [w * 0.39, h * 0.96], [w * 0.09, h * 0.55], c.gold, c, t, 0.22, 3.0); // Pengangkatan Geologis LEFT-UP

    const compact = w < 460;
    drawCallout(ctx, w * 0.16, h * 0.34, compact ? "Pelapukan" : "Pelapukan Batuan", c.gold, c, w);
    drawCallout(ctx, w * 0.33, h * 0.77, compact ? "PO4³⁻" : "Fosfat (PO4³⁻)", c.gold, c, w);
    drawCallout(ctx, w * 0.43, h * 0.42, compact ? "Serapan" : "Serapan Akar", c.mint, c, w);
    drawCallout(ctx, w * 0.60, h * 0.56, compact ? "Limpasan" : "Limpasan ke Laut", c.amber, c, w);
    drawCallout(ctx, w * 0.85, h * 0.78, "Sedimentasi", c.gold, c, w);
    drawCallout(ctx, w * 0.42, h * 0.945, compact ? "Angkat Geologis" : "Pengangkatan Geologis", c.gold, c, w);
    drawLiveStatusBadge(ctx, w, c, rain, forest, emission, "fosfor");
  }

  function draw(ctx, w, h, p, state, simTime, isDark, metricsEl) {
    const mode = state.mode || "air";
    const rain = state.rain ?? 65;
    const forest = state.forest ?? 70;
    const emission = state.emission ?? 30;
    const c = themeColors(isDark, mode, rain, forest, emission);

    if (mode === "nitrogen") drawNitrogenCycle(ctx, w, h, c, simTime, rain, forest, emission);
    else if (mode === "sulfur") drawSulfurCycle(ctx, w, h, c, simTime, rain, forest, emission);
    else if (mode === "fosfor") drawPhosphorusCycle(ctx, w, h, c, simTime, rain, forest, emission);
    else drawWaterCycle(ctx, w, h, c, simTime, rain, forest, emission);

    const infil = Math.round(clamp(forest * 0.72 + (rain - 50) * 0.12, 8, 86));
    const runoff = Math.max(5, Math.min(92, Math.round(100 - infil - 12 + (rain - 50) * 0.2)));
    const risk = emission > 65 ? "Tinggi" : emission > 35 ? "Sedang" : "Rendah";
    if (metricsEl) {
      metricsEl.innerHTML = `
        <div><span class="summary-metric-label">Siklus Aktif</span><span class="summary-metric-val">Daur ${mode.charAt(0).toUpperCase() + mode.slice(1)}</span></div>
        <div><span class="summary-metric-label">Infiltrasi Tanah</span><span class="summary-metric-val">${infil}%</span></div>
        <div><span class="summary-metric-label">Limpasan (Run Off)</span><span class="summary-metric-val">${runoff}%</span></div>
        <div><span class="summary-metric-label">${mode === "sulfur" ? "Risiko Hujan Asam" : mode === "fosfor" ? "Risiko Eutrofikasi" : "Risiko Polusi"}</span><span class="summary-metric-val">${risk}</span></div>
      `;
    }
  }

  root.BIOGEOCHEM_SIM = { draw };
  if (typeof module !== "undefined" && module.exports) module.exports = { draw };
})(typeof window !== "undefined" ? window : globalThis);
