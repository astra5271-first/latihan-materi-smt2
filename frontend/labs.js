/* Interactive 3-Tab Virtual Labs for all 8 sub-chapters of Biologi Kelas X Semester 2.
   Upgraded fluid 60fps engine: real delta-time (dt), exponential lerp smoothing on every slider,
   auto-pause when tab hidden, theme-aware Kertas Atelier Alam palette, DPR crisp Canvas HTML5. */

const VIRTUAL_LABS = (() => {
  let rafId = null;
  let simRunning = false;
  let lastTs = 0;
  let simTime = 0;
  let currentBab = null;
  let state = {};
  let smooth = {};
  let activeCanvas = null;
  let activeMetricsEl = null;

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && simRunning && rafId === null && activeCanvas) {
      lastTs = performance.now();
      rafId = requestAnimationFrame(stepLoop);
    }
  });

  function stopLoop() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    simRunning = false;
    activeCanvas = null;
    activeMetricsEl = null;
  }

  function isDark() {
    return document.documentElement.getAttribute("data-theme") === "dark";
  }

  function getPalette() {
    if (isDark()) {
      return {
        bg: "#161E1B", skyTop: "#1A2C2E", skyBot: "#243734", skyWarm: "#332B20",
        ground: "#2F4E3E", groundLit: "#3D664E", soil: "#4B3A2C", soilDeep: "#30241A",
        waterTop: "#2B6678", waterBot: "#1B4150", waterMurky: "#4F4D37",
        ink: "#EDF2EF", muted: "#A7B5AF", grid: "#2E3B36",
        primary: "#6ECAB4", primaryDark: "#246B5C", accent: "#E3926D",
        gold: "#F2C86E", danger: "#F2958D", blue: "#7CC7DC", white: "#FFFFFF",
        card: "#202A26", cloud: "rgba(237, 242, 239, 0.16)"
      };
    }
    return {
      bg: "#FFFFFF", skyTop: "#D9ECE7", skyBot: "#F4F6EE", skyWarm: "#F2E2CC",
      ground: "#6E9A75", groundLit: "#88B287", soil: "#8C6847", soilDeep: "#5E432C",
      waterTop: "#64A8BE", waterBot: "#3B7A91", waterMurky: "#8D8463",
      ink: "#1B2420", muted: "#4C5852", grid: "#E2DDD2",
      primary: "#1B6354", primaryDark: "#12463B", accent: "#CE7353",
      gold: "#DF9C3B", danger: "#A83334", blue: "#3E89A6", white: "#FFFFFF",
      card: "#FAF8F3", cloud: "rgba(255, 255, 255, 0.85)"
    };
  }

  function prepCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.round(rect.width || 680));
    const h = Math.max(220, Math.round(rect.height || 300));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, w, h };
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function fmt(num, dec = 1) {
    if (!Number.isFinite(num)) return "0";
    return Number(num).toLocaleString("id-ID", { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }

  function lerpVal(key, target, dt, rate = 7.5) {
    if (smooth[key] === undefined) smooth[key] = target;
    const k = 1 - Math.exp(-rate * dt);
    smooth[key] += (target - smooth[key]) * k;
    return smooth[key];
  }

  function drawSkyGradient(ctx, w, hSplit, cTop, cBot) {
    const g = ctx.createLinearGradient(0, 0, 0, hSplit);
    g.addColorStop(0, cTop);
    g.addColorStop(1, cBot);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, hSplit + 4);
  }

  function drawSoftCloud(ctx, x, y, s, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, 36 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x - 18 * s, y - 6 * s, 18 * s, 12 * s, 0, 0, Math.PI * 2);
    ctx.ellipse(x + 12 * s, y - 9 * s, 22 * s, 14 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawFish(ctx, x, y, size, color, t, phase) {
    const wag = Math.sin(t * 7.5 + phase) * 4.5 * size;
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-9 * size, 0);
    ctx.quadraticCurveTo(-15 * size, -5 * size + wag, -19 * size, -6 * size + wag);
    ctx.lineTo(-19 * size, 6 * size + wag);
    ctx.quadraticCurveTo(-15 * size, 5 * size + wag, -9 * size, 0);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(0, 0, 11 * size, 6.2 * size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.4)";
    ctx.beginPath();
    ctx.ellipse(2 * size, -2.2 * size, 5 * size, 2 * size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#1B2420";
    ctx.beginPath();
    ctx.arc(6.5 * size, -1.2 * size, 1.3 * size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  /* ===================== SIMULATOR CONFIGS ===================== */
  const SIM_SPECS = {
    bab1: {
      modes: [],
      controls: [
        { id: "light", label: "Intensitas Cahaya", unit: "%", min: 20, max: 100, step: 5, val: 80 },
        { id: "water", label: "Kelembapan / Air", unit: "%", min: 15, max: 100, step: 5, val: 70 },
        { id: "ph", label: "pH Tanah", unit: "", min: 3.5, max: 8.5, step: 0.1, val: 6.5 },
        { id: "birth", label: "Laju Kelahiran (B+I)", unit: "ekor/thn", min: 5, max: 45, step: 1, val: 26 },
        { id: "death", label: "Kematian & Keluar (D+E)", unit: "ekor/thn", min: 5, max: 45, step: 1, val: 16 }
      ],
      aria: "Simulasi kanvas halus dinamika populasi herbivora, pohon produsen yang bergoyang, awan hujan, dan indikator pH tanah."
    },
    bab2: {
      modes: [
        { id: "energi", label: "Piramida Energi" },
        { id: "biomassa_darat", label: "Biomassa Darat" },
        { id: "biomassa_air", label: "Biomassa Akuatik" },
        { id: "jumlah", label: "Piramida Jumlah" }
      ],
      controls: [
        { id: "prodEnergy", label: "Energi Produsen (E1)", unit: "kkal", min: 1000, max: 50000, step: 1000, val: 10000 },
        { id: "eff", label: "Efisiensi Transfer Trofik", unit: "%", min: 5, max: 25, step: 1, val: 10 }
      ],
      aria: "Simulasi kanvas aliran energi searah dan pelepasan panas pada piramida ekologi dengan transisi halus."
    },
    bab3: {
      modes: [
        { id: "air", label: "Daur Air" },
        { id: "nitrogen", label: "Daur Nitrogen" },
        { id: "sulfur", label: "Daur Sulfur" },
        { id: "fosfor", label: "Daur Fosfor" }
      ],
      controls: [
        { id: "rain", label: "Curah Hujan / Air", unit: "%", min: 20, max: 100, step: 5, val: 65 },
        { id: "forest", label: "Tutupan Hutan & Pori", unit: "%", min: 10, max: 100, step: 5, val: 70 },
        { id: "emission", label: "Emisi Industri / Pupuk", unit: "%", min: 0, max: 100, step: 5, val: 30 }
      ],
      aria: "Simulasi diorama kanvas siklus biogeokimia air, nitrogen, sulfur, dan fosfor dengan awan bergerak, hujan, gunung berapi, hutan, akar Rhizobium, pabrik, dan laut."
    },
    bab4: {
      modes: [],
      controls: [
        { id: "temp", label: "Suhu Rata-rata", unit: "°C", min: -10, max: 32, step: 1, val: 26 },
        { id: "precip", label: "Curah Hujan Tahunan", unit: "cm/thn", min: 10, max: 380, step: 10, val: 260 },
        { id: "disturb", label: "Gangguan Manusia", unit: "%", min: 0, max: 100, step: 5, val: 15 }
      ],
      aria: "Simulasi diagram iklim Whittaker bersumbu akurat dengan pratinjau lanskap bioma hidup yang merespons suhu, curah hujan, dan gangguan manusia."
    },
    bab5: {
      modes: [
        { id: "eutro", label: "Eutrofikasi Sungai" },
        { id: "biomagn", label: "Biomagnifikasi Trofik" }
      ],
      controls: [
        { id: "load", label: "Beban Limbah / Polutan", unit: "%", min: 0, max: 100, step: 5, val: 45 },
        { id: "filter", label: "Efektivitas Biofilter", unit: "%", min: 0, max: 95, step: 5, val: 30 },
        { id: "factor", label: "Faktor Pemekatan (f)", unit: "x/trofik", min: 2, max: 20, step: 1, val: 10 }
      ],
      aria: "Simulasi kanvas eutrofikasi sungai dengan ikan berenang lembut dan grafik biomagnifikasi trofik."
    },
    bab6: {
      modes: [
        { id: "primer", label: "Suksesi Primer" },
        { id: "sekunder", label: "Suksesi Sekunder" }
      ],
      controls: [
        { id: "year", label: "Waktu Berjalan", unit: "tahun", min: 0, max: 140, step: 5, val: 25 },
        { id: "rain", label: "Curah Hujan Lokal", unit: "%", min: 20, max: 100, step: 5, val: 70 },
        { id: "disturb", label: "Gangguan Manusia", unit: "%", min: 0, max: 100, step: 5, val: 10 }
      ],
      aria: "Simulasi kanvas tahapan suksesi ekologi primer dan sekunder dari batuan kosong hingga hutan klimaks rindang."
    },
    bab7: {
      modes: [
        { id: "biogas", label: "Biogas Anaerob" },
        { id: "tempe", label: "Tempe Rhizopus" },
        { id: "etanol", label: "Bioetanol Ragi" }
      ],
      controls: [
        { id: "mass", label: "Massa Bahan Baku", unit: "kg", min: 10, max: 200, step: 10, val: 100 },
        { id: "temp", label: "Suhu Fermentasi", unit: "°C", min: 15, max: 65, step: 1, val: 35 },
        { id: "ph", label: "pH Media", unit: "", min: 3.5, max: 9.0, step: 0.1, val: 6.8 }
      ],
      aria: "Simulasi kanvas fermentasi mikroorganisme untuk biogas, tempe, dan bioetanol dengan gelembung fluida."
    },
    bab8: {
      modes: [
        { id: "plasmid", label: "Rekayasa Plasmid" },
        { id: "growth", label: "Bioreaktor E. coli" }
      ],
      controls: [
        { id: "stage", label: "Tahap Rekayasa (1-4)", unit: "", min: 1, max: 4, step: 1, val: 2 },
        { id: "hours", label: "Durasi Kultur", unit: "jam", min: 1, max: 5, step: 0.5, val: 3 },
        { id: "genMin", label: "Waktu Generasi", unit: "menit", min: 15, max: 45, step: 5, val: 20 }
      ],
      aria: "Simulasi kanvas rekayasa plasmid DNA insulin dan kurva pertumbuhan eksponensial E. coli di bioreaktor."
    }
  };

  /* ===================== CALCULATOR CONFIGS (all 8 chapters) ===================== */
  const CALC_SPECS = {
    bab1: [
      {
        id: "density", label: "Kepadatan Populasi (D = N / A)",
        fields: [
          { id: "n", label: "Jumlah Individu (N)", val: 120, min: 0, step: 1 },
          { id: "a", label: "Luas Area (A, hektare)", val: 400, min: 0.1, step: 1 }
        ],
        solve: (v) => {
          const d = v.n / Math.max(0.0001, v.a);
          return {
            result: `${fmt(d, 3)} individu/hektare`,
            steps: [
              `Rumus kepadatan populasi: D = N / A`,
              `Masukkan data: D = ${fmt(v.n, 0)} / ${fmt(v.a, 2)} ha`,
              `Hasil per hektare: ${fmt(d, 3)} individu/ha`,
              `Konversi per km2 (dikali 100): ${fmt(d * 100, 1)} individu/km2`
            ]
          };
        }
      },
      {
        id: "growth", label: "Perubahan Populasi (ΔN = (B + I) - (D + E))",
        fields: [
          { id: "n0", label: "Populasi Awal (N0)", val: 120, min: 0, step: 1 },
          { id: "b", label: "Kelahiran (B)", val: 28, min: 0, step: 1 },
          { id: "i", label: "Imigrasi (I)", val: 10, min: 0, step: 1 },
          { id: "d", label: "Kematian (D)", val: 14, min: 0, step: 1 },
          { id: "e", label: "Emigrasi (E)", val: 6, min: 0, step: 1 }
        ],
        solve: (v) => {
          const inc = v.b + v.i, dec = v.d + v.e, dn = inc - dec, nf = v.n0 + dn;
          const status = dn > 0 ? "Bertambah (tumbuh)" : dn < 0 ? "Menurun (menyusut)" : "Stabil (tetap)";
          return {
            result: `N akhir = ${fmt(nf, 0)} individu (ΔN = ${dn >= 0 ? "+" : ""}${fmt(dn, 0)})`,
            steps: [
              `Hitung faktor penambah: B + I = ${v.b} + ${v.i} = ${inc}`,
              `Hitung faktor pengurang: D + E = ${v.d} + ${v.e} = ${dec}`,
              `Selisih perubahan: ΔN = ${inc} - ${dec} = ${dn >= 0 ? "+" : ""}${dn}`,
              `Populasi akhir: N akhir = ${v.n0} + (${dn}) = ${nf} individu. Status: ${status}.`
            ]
          };
        }
      },
      {
        id: "ph", label: "Evaluasi Derajat Keasaman Tanah (pH)",
        fields: [{ id: "ph", label: "Nilai pH Tanah (0 sampai 14)", val: 4.2, min: 0, max: 14, step: 0.1 }],
        solve: (v) => {
          let kat = "Netral (optimal bagi sebagian besar tanaman)", tip = "Pertahankan kadar humus dan kelembapan tanah.";
          if (v.ph < 5.5) { kat = "Asam kuat (seperti lahan gambut Kalimantan)"; tip = "Gunakan tanaman adaptif tahan asam atau perbaikan pengapuran terkontrol."; }
          else if (v.ph < 6.5) { kat = "Agak asam"; tip = "Tambahkan bahan organik kompos agar unsur hara lebih tersedia."; }
          else if (v.ph > 7.5 && v.ph <= 8.5) { kat = "Agak basa"; tip = "Pantau ketersediaan zat besi dan fosfor untuk akar tanaman."; }
          else if (v.ph > 8.5) { kat = "Basa kuat"; tip = "Kurangi penggunaan air berkapur tinggi dan perbaiki drainase tanah."; }
          return {
            result: `pH ${fmt(v.ph, 1)}: ${kat}`,
            steps: [
              `Bandingkan nilai pH ${fmt(v.ph, 1)} terhadap titik netral pH = 7,0.`,
              `Selisih dari netral: ${fmt(v.ph - 7, 1)} satuan pH.`,
              `Klasifikasi: ${kat}.`,
              `Saran pengelolaan: ${tip}`
            ]
          };
        }
      }
    ],
    bab2: [
      {
        id: "lindeman", label: "Transfer Energi Trofik (Hukum Efisiensi)",
        fields: [
          { id: "e1", label: "Energi Produsen E1 (kkal)", val: 100000, min: 100, step: 100 },
          { id: "eff", label: "Efisiensi Transfer (%)", val: 10, min: 1, max: 50, step: 1 },
          { id: "tier", label: "Tingkat Trofik Tujuan (1-5)", val: 4, min: 1, max: 5, step: 1 }
        ],
        solve: (v) => {
          const eta = v.eff / 100;
          const n = Math.max(1, Math.min(5, Math.round(v.tier)));
          const names = ["Produsen", "Konsumen I", "Konsumen II", "Konsumen III", "Konsumen IV"];
          const steps = [`Energi awal ${names[0]} (Trofik 1): ${fmt(v.e1, 0)} kkal.`];
          let cur = v.e1;
          for (let i = 2; i <= n; i++) {
            const lost = cur * (1 - eta);
            cur = cur * eta;
            steps.push(`Naik ke ${names[i - 1]} (Trofik ${i}): ${fmt(cur, 2)} kkal (hilang ${fmt(lost, 2)} kkal sebagai panas dan sisa).`);
          }
          return { result: `${names[n - 1]}: ${fmt(cur, 2)} kkal`, steps };
        }
      },
      {
        id: "biomass", label: "Estimasi Total Biomassa Sampel",
        fields: [
          { id: "avg", label: "Rata-rata Berat Kering (gram/individu)", val: 42, min: 0.1, step: 1 },
          { id: "count", label: "Jumlah Individu per m2", val: 18, min: 1, step: 1 },
          { id: "area", label: "Luas Habitat (m2)", val: 500, min: 1, step: 10 }
        ],
        solve: (v) => {
          const perM2 = v.avg * v.count, totalKg = (perM2 * v.area) / 1000;
          return {
            result: `${fmt(perM2, 1)} g/m2 (${fmt(totalKg, 2)} kg total)`,
            steps: [
              `Biomassa per m2 = berat kering rata-rata x jumlah individu/m2 = ${v.avg} x ${v.count} = ${fmt(perM2, 1)} g/m2.`,
              `Total biomassa pada ${v.area} m2 = ${fmt(perM2, 1)} x ${v.area} = ${fmt(perM2 * v.area, 0)} gram.`,
              `Konversi ke kilogram (dibagi 1.000) = ${fmt(totalKg, 2)} kg.`
            ]
          };
        }
      }
    ],
    bab3: [
      {
        id: "runoff", label: "Neraca Air & Limpasan Permukaan (Run Off)",
        fields: [
          { id: "area", label: "Luas Kawasan (m2)", val: 10000, min: 100, step: 100 },
          { id: "rainMm", label: "Curah Hujan (mm)", val: 50, min: 1, step: 5 },
          { id: "infPct", label: "Persentase Infiltrasi (%)", val: 60, min: 0, max: 100, step: 5 },
          { id: "evPct", label: "Persentase Evapotranspirasi (%)", val: 15, min: 0, max: 100, step: 5 }
        ],
        solve: (v) => {
          const totalM3 = v.area * (v.rainMm / 1000);
          const keptPct = Math.min(100, v.infPct + v.evPct);
          const roPct = Math.max(0, 100 - keptPct);
          const infM3 = totalM3 * (Math.min(100, v.infPct) / 100);
          const evM3 = totalM3 * (Math.max(0, keptPct - Math.min(100, v.infPct)) / 100);
          const roM3 = totalM3 * (roPct / 100);
          return {
            result: `Run off = ${fmt(roM3, 1)} m3 (${fmt(roPct, 0)}%)`,
            steps: [
              `Volume presipitasi total: ${fmt(v.area, 0)} m2 x ${fmt(v.rainMm / 1000, 3)} m = ${fmt(totalM3, 1)} m3.`,
              `Infiltrasi ke tanah: ${fmt(infM3, 1)} m3.`,
              `Evapotranspirasi ke udara: ${fmt(evM3, 1)} m3.`,
              `Run off (aliran permukaan): ${fmt(totalM3, 1)} - (${fmt(infM3, 1)} + ${fmt(evM3, 1)}) = ${fmt(roM3, 1)} m3.`
            ]
          };
        }
      },
      {
        id: "nitrogen", label: "Penelusur Jalur Transformasi Nitrogen",
        fields: [
          {
            id: "stage", label: "Pilih Tahap Awal Reaksi", type: "select", val: "fiksasi",
            options: [
              { value: "fiksasi", label: "Fiksasi: N2 -> NH3 / NH4+" },
              { value: "amonifikasi", label: "Amonifikasi: Protein/Urine -> NH4+" },
              { value: "nitritasi", label: "Nitritasi: NH4+ -> NO2-" },
              { value: "nitratasi", label: "Nitratasi: NO2- -> NO3-" },
              { value: "denitrifikasi", label: "Denitrifikasi: NO3- -> N2" }
            ]
          }
        ],
        solve: (v) => {
          const map = {
            fiksasi: ["N2 (udara) -> NH3 / NH4+ (tanah)", "Agen: Rhizobium (bintil akar legum), Azotobacter (aerob), Clostridium (anaerob), Nostoc/Anabaena, dan petir.", "Fungsi: mengubah ikatan stabil N2 menjadi bentuk siap olah."],
            amonifikasi: ["Protein bangkai / urine -> NH3 / NH4+", "Agen: bakteri dan jamur dekomposer.", "Fungsi: mengembalikan nitrogen organik menjadi senyawa anorganik."],
            nitritasi: ["NH3 / NH4+ -> NO2- (nitrit)", "Agen: Nitrosomonas atau Nitrosococcus (butuh oksigen/aerob).", "Catatan: tahap pertama dari proses nitrifikasi."],
            nitratasi: ["NO2- -> NO3- (nitrat)", "Agen: Nitrobacter (aerob).", "Hasil akhir: ion nitrat paling siap diserap akar tumbuhan (asimilasi)."],
            denitrifikasi: ["NO3- -> N2 (gas atmosfer)", "Agen: Pseudomonas (kondisi anaerob / miskin oksigen).", "Efek: mengembalikan gas nitrogen ke udara sehingga kesuburan nitrat tanah berkurang."]
          };
          const info = map[v.stage] || map.fiksasi;
          return { result: info[0], steps: [info[0], info[1], info[2]] };
        }
      }
    ],
    bab4: [
      {
        id: "biome", label: "Klasifikasi Bioma Berdasarkan Iklim",
        fields: [
          { id: "temp", label: "Suhu Rata-rata Tahunan (°C)", val: 26, min: -15, max: 35, step: 1 },
          { id: "precip", label: "Curah Hujan Tahunan (cm)", val: 260, min: 0, max: 420, step: 10 }
        ],
        solve: (v) => {
          const b = classifyBiome(v.temp, v.precip);
          return {
            result: `Bioma ${b.name}`,
            steps: [
              `Evaluasi suhu (${v.temp}°C) dan curah hujan (${v.precip} cm/tahun).`,
              `Vegetasi dominan: ${b.flora}.`,
              `Adaptasi fauna khas: ${b.fauna}.`,
              `Contoh lokasi dunia: ${b.loc}.`
            ]
          };
        }
      },
      {
        id: "stability", label: "Indeks Ketahanan Sederhana (Hutan vs Monokultur)",
        fields: [
          { id: "species", label: "Jumlah Spesies Tumbuhan", val: 80, min: 1, step: 1 },
          { id: "links", label: "Jumlah Jalur Jaring Makanan", val: 120, min: 1, step: 1 },
          { id: "domPct", label: "Dominasi Spesies Terbesar (%)", val: 15, min: 1, max: 100, step: 1 }
        ],
        solve: (v) => {
          const score = Math.min(100, Math.round(((v.links / Math.max(1, v.species)) * 18) + (100 - v.domPct) * 0.65));
          const kat = score >= 70 ? "Stabil (Homeostasis kuat)" : score >= 40 ? "Sedang (Perlu pemantauan)" : "Rentan (Mirip ekosistem monokultur/buatan)";
          return {
            result: `Skor Ketahanan ${score}/100: ${kat}`,
            steps: [
              `Rasio konektivitas jaring = ${v.links} jalur / ${v.species} spesies = ${fmt(v.links / v.species, 2)}.`,
              `Tingkat keragaman non-dominan = 100% - ${v.domPct}% = ${100 - v.domPct}%.`,
              `Indeks gabungan ketahanan = ${score} dari 100.`,
              `Interpretasi: ${kat}.`
            ]
          };
        }
      }
    ],
    bab5: [
      {
        id: "biomagn", label: "Kalkulator Biomagnifikasi Trofik (Cn = C0 × f^n)",
        fields: [
          { id: "c0", label: "Konsentrasi Awal di Air (ppm)", val: 0.002, min: 0.0001, step: 0.001 },
          { id: "f", label: "Faktor Pemekatan per Trofik (f)", val: 15, min: 2, max: 50, step: 1 },
          { id: "n", label: "Jumlah Kenaikan Trofik (n)", val: 4, min: 1, max: 5, step: 1 }
        ],
        solve: (v) => {
          const names = ["Air", "Fitoplankton", "Zooplankton", "Ikan kecil", "Burung/Predator puncak", "Konsumen puncak lanjutan"];
          const n = Math.max(1, Math.min(5, Math.round(v.n)));
          const steps = [`Konsentrasi awal di ${names[0]} (n=0): ${fmt(v.c0, 4)} ppm.`];
          let cur = v.c0;
          for (let i = 1; i <= n; i++) {
            cur = cur * v.f;
            steps.push(`Tingkat ${i} (${names[i]}): ${fmt(cur, 4)} ppm (${fmt(cur / v.c0, 0)}x dari air).`);
          }
          return { result: `Puncak: ${fmt(cur, 3)} ppm`, steps };
        }
      },
      {
        id: "water", label: "Evaluasi Kualitas Air (DO, BOD, COD)",
        fields: [
          { id: "do", label: "DO Oksigen Terlarut (mg/L)", val: 3.5, min: 0, max: 14, step: 0.5 },
          { id: "bod", label: "BOD (mg/L)", val: 14, min: 0, max: 100, step: 1 },
          { id: "cod", label: "COD (mg/L)", val: 32, min: 0, max: 250, step: 1 }
        ],
        solve: (v) => {
          let kat = "Air baik / tercemar ringan", act = "Pertahankan vegetasi bantaran sungai dan hindari limbah domestik langsung.";
          if (v.do < 3 || v.bod > 12 || v.cod > 50) {
            kat = "Tercemar sedang hingga berat";
            act = "Diperlukan pengolahan fisik (saring/endap), kimia (koagulasi/netralisasi), dan biologi (biofilter/lumpur aktif).";
          } else if (v.do < 5 || v.bod > 6 || v.cod > 25) {
            kat = "Tercemar ringan hingga sedang";
            act = "Kurangi limpasan pupuk dan deterjen; terapkan tangki septik biofilter.";
          }
          const ratio = v.cod > 0 ? v.bod / v.cod : 0;
          return {
            result: kat,
            steps: [
              `DO = ${fmt(v.do, 1)} mg/L (${v.do >= 5 ? "aman bagi ikan" : v.do >= 3 ? "mulai menekan ikan" : "berbahaya bagi ikan"}).`,
              `BOD = ${fmt(v.bod, 1)} mg/L (kebutuhan oksigen penguraian organik mikroba).`,
              `Rasio BOD/COD = ${fmt(ratio, 2)} (${ratio >= 0.5 ? "mayoritas polutan mudah diurai biologi" : "mengindikasikan polutan kimia sulit urai"}).`,
              `Rekomendasi: ${act}`
            ]
          };
        }
      },
      {
        id: "noise", label: "Evaluator Kebisingan Suara (dB)",
        fields: [
          { id: "db", label: "Tingkat Kebisingan (dB)", val: 88, min: 10, max: 140, step: 1 },
          {
            id: "kind", label: "Pola Bunyi", type: "select", val: "kontinu",
            options: [
              { value: "impulsif", label: "Impulsif (singkat mengagetkan)" },
              { value: "impulsif_kontinu", label: "Impulsif kontinu (mengagetkan berulang)" },
              { value: "kontinu", label: "Kontinu (terus-menerus dan lama)" },
              { value: "semikontinu", label: "Semikontinu (hilang timbul)" }
            ]
          }
        ],
        solve: (v) => {
          const over = v.db > 80;
          return {
            result: `${v.db} dB: ${over ? "Melebihi ambang pencemaran suara (> 80 dB)" : "Masih di bawah ambang pencemaran suara (<= 80 dB)"}`,
            steps: [
              `Bandingkan ${v.db} dB terhadap ambang catatan Bio.pdf yaitu 80 dB.`,
              `Selisih terhadap ambang: ${v.db - 80 >= 0 ? "+" : ""}${v.db - 80} dB.`,
              `Pola suara: ${v.kind.replace("_", " ")}.`,
              `Mitigasi: ${over ? "Pasang peredam suara, kurangi durasi paparan, dan tanam sabuk pohon hijau di sekitar sumber bising." : "Tingkat suara masih relatif nyaman untuk aktivitas harian."}`
            ]
          };
        }
      }
    ],
    bab6: [
      {
        id: "succSpeed", label: "Rasio Kecepatan Suksesi Primer vs Sekunder",
        fields: [
          { id: "tPrimer", label: "Estimasi Waktu Primer (tahun)", val: 120, min: 10, step: 5 },
          { id: "tSekunder", label: "Estimasi Waktu Sekunder (tahun)", val: 24, min: 2, step: 2 }
        ],
        solve: (v) => {
          const ratio = v.tPrimer / Math.max(1, v.tSekunder);
          return {
            result: `Suksesi sekunder ${fmt(ratio, 1)}x lebih cepat`,
            steps: [
              `Suksesi primer dimulai dari batuan tanpa tanah sehingga memerlukan ${v.tPrimer} tahun.`,
              `Suksesi sekunder masih memiliki humus dan biji tersisa sehingga pulih dalam ${v.tSekunder} tahun.`,
              `Rasio kecepatan = ${v.tPrimer} / ${v.tSekunder} = ${fmt(ratio, 1)} kali lipat.`
            ]
          };
        }
      },
      {
        id: "b3Check", label: "Identifikasi Sifat & Penanganan Limbah B3 / Gas",
        fields: [
          {
            id: "waste", label: "Pilih Jenis Limbah", type: "select", val: "jarum",
            options: [
              { value: "jarum", label: "Jarum suntik & perban bekas (RS)" },
              { value: "baterai", label: "Baterai bekas & lampu neon (rumah)" },
              { value: "asam", label: "Limbah cair pabrik pH 1,5" },
              { value: "debu", label: "Asap debu halus cerobong semen" }
            ]
          }
        ],
        solve: (v) => {
          const map = {
            jarum: ["Limbah B3 Infeksius", "Sumber: fasilitas kesehatan/rumah sakit.", "Penanganan: wadah kuning khusus tertutup, terpisah dari sampah organik, dimusnahkan sesuai standar medis."],
            baterai: ["Limbah B3 Beracun (Logam Berat)", "Sumber: rumah tangga.", "Penanganan: kumpulkan terpisah di titik drop-box e-waste agar tidak merembes mencemari tanah dan air."],
            asam: ["Limbah B3 Korosif", "Sumber: industri kimia.", "Penanganan: wajib dinetralisasi secara kimia sebelum masuk unit biologi IPAL agar tidak merusak pipa dan mikroba."],
            debu: ["Limbah Gas / Partikulat", "Sumber: pembakaran atau industri semen.", "Penanganan: pasang pengendap elektrostatik, pengendap siklon, atau filter basah (scrubber)."]
          };
          const d = map[v.waste] || map.jarum;
          return { result: d[0], steps: d };
        }
      }
    ],
    bab7: [
      {
        id: "biogasCalc", label: "Kalkulator Potensi Biogas & Energi Ternak",
        fields: [
          { id: "cows", label: "Jumlah Ternak (ekor)", val: 6, min: 1, step: 1 },
          { id: "kgPerDay", label: "Kotoran Segar / ekor (kg/hari)", val: 20, min: 1, step: 1 },
          { id: "conv", label: "Faktor Konversi (m3/kg)", val: 0.04, min: 0.01, max: 0.1, step: 0.01 }
        ],
        solve: (v) => {
          const totalKg = v.cows * v.kgPerDay, vol = totalKg * v.conv, kwh = vol * 6;
          return {
            result: `${fmt(vol, 2)} m3 biogas/hari (${fmt(kwh, 1)} kWh)`,
            steps: [
              `Total kotoran segar = ${v.cows} x ${v.kgPerDay} kg = ${fmt(totalKg, 0)} kg/hari.`,
              `Volume biogas (Methanobacterium sp. anaerob) = ${fmt(totalKg, 0)} x ${v.conv} = ${fmt(vol, 2)} m3/hari.`,
              `Potensi energi panas setara (6 kWh/m3) = ${fmt(kwh, 1)} kWh/hari.`,
              `Sisa lumpur fermentasi (bioslurry) dapat dimanfaatkan kembali sebagai pupuk organik.`
            ]
          };
        }
      },
      {
        id: "microbeFinder", label: "Pencari Mikroorganisme Bioteknologi Konvensional",
        fields: [
          {
            id: "prod", label: "Pilih Produk / Aplikasi", type: "select", val: "penisilin",
            options: [
              { value: "tempe", label: "Tempe kedelai" },
              { value: "penisilin", label: "Antibiotik Penisilin" },
              { value: "strepto", label: "Antibiotik Streptomisin" },
              { value: "msg", label: "Asam Glutamat (MSG)" },
              { value: "bioplastik", label: "Bioplastik PHB" },
              { value: "bioleach", label: "Bioleaching Tembaga" },
              { value: "minyak", label: "Bioremediasi Tumpahan Minyak" }
            ]
          }
        ],
        solve: (v) => {
          const map = {
            tempe: ["Rhizopus oligosporus / R. oryzae", "Mengeluarkan enzim protease & amilase agar kedelai lebih mudah dicerna."],
            penisilin: ["Penicillium chrysogenum / P. notatum", "Jamur penghasil antibiotik penisilin untuk melawan infeksi bakteri."],
            strepto: ["Streptomyces griseus", "Bakteri penghasil antibiotik streptomisin."],
            msg: ["Corynebacterium glutamicum", "Memfermentasi gula menjadi asam glutamat (penyedap MSG). Lisin: Brevibacterium flavum."],
            bioplastik: ["Alcaligenes eutrophus", "Menghasilkan polihidroksibutirat (PHB) ramah lingkungan. Pullulan: Aureobasidium pullulans."],
            bioleach: ["Thiobacillus ferrooxidans", "Mengoksidasi bijih sulfida berkadar rendah untuk mengekstrak logam (sejak 1957)."],
            minyak: ["Pseudomonas putida & Cladosporium resinae", "Menguraikan senyawa hidrokarbon pada tumpahan minyak laut."]
          };
          const d = map[v.prod] || map.penisilin;
          return { result: d[0], steps: [`Produk terpilih: ${v.prod}`, `Agen utama: ${d[0]}`, `Cara kerja: ${d[1]}`] };
        }
      }
    ],
    bab8: [
      {
        id: "bioreactor", label: "Pertumbuhan Bakteri Rekombinan (Nt = N0 × 2^n)",
        fields: [
          { id: "n0", label: "Jumlah Sel Awal (N0)", val: 1000, min: 10, step: 100 },
          { id: "minutes", label: "Durasi Kultur (menit)", val: 180, min: 20, step: 20 },
          { id: "gen", label: "Waktu Generasi (menit)", val: 20, min: 10, step: 5 }
        ],
        solve: (v) => {
          const n = v.minutes / Math.max(1, v.gen), mult = Math.pow(2, n), nt = v.n0 * mult;
          return {
            result: `${fmt(nt, 0)} sel bakteri`,
            steps: [
              `Hitung jumlah generasi (n) = ${v.minutes} / ${v.gen} = ${fmt(n, 2)} kali pembelahan.`,
              `Faktor kelipatan = 2^(${fmt(n, 2)}) = ${fmt(mult, 1)} kali.`,
              `Total sel akhir Nt = ${fmt(v.n0, 0)} x ${fmt(mult, 1)} = ${fmt(nt, 0)} sel rekombinan.`
            ]
          };
        }
      },
      {
        id: "techPick", label: "Penentu Teknik Bioteknologi Modern",
        fields: [
          {
            id: "goal", label: "Tujuan Aplikasi", type: "select", val: "insulin",
            options: [
              { value: "insulin", label: "Produksi hormon insulin manusia massal" },
              { value: "anggrek", label: "Perbanyakan ribuan bibit anggrek seragam bebas penyakit" },
              { value: "antibodi", label: "Produksi antibodi monoklonal spesifik untuk diagnosis" },
              { value: "klon", label: "Menghasilkan hewan identik dengan donor sel somatik" }
            ]
          }
        ],
        solve: (v) => {
          const map = {
            insulin: ["Teknologi Plasmid (DNA Rekombinan)", "Alat kunci: enzim restriksi (pemotong), enzim ligase (penyambung), plasmid E. coli (vektor).", "Tahap akhir: transformasi ke bakteri lalu kultur di bioreaktor."],
            anggrek: ["Kultur Jaringan Tumbuhan (Totipotensi)", "Urutan: eksplan -> kalus -> PLB/tunas -> planlet -> aklimatisasi.", "Syarat mutlak: media agar dan alat dalam kondisi steril."],
            antibodi: ["Teknologi Hibridoma (Fusi Sel)", "Gabungan: sel limfosit B (penghasil antibodi) + sel mieloma (membelah abadi).", "Aplikasi: tes diagnostik cepat dan terapi target kanker."],
            klon: ["Kloning Transfer Inti (Somatic Cell Nuclear Transfer)", "Langkah: inti sel somatik dimasukkan ke ovum tanpa inti (enukleasi).", "Contoh terkenal: Domba Dolly (1996); sifat genetik inti mengikuti pendonor nukleus."]
          };
          const d = map[v.goal] || map.insulin;
          return { result: d[0], steps: d };
        }
      }
    ]
  };

  function classifyBiome(temp, precip) {
    if (typeof BIOME_SIM !== "undefined" && typeof BIOME_SIM.classifyBiome === "function") {
      return BIOME_SIM.classifyBiome(temp, precip);
    }
    if (temp < 2) return { name: "Tundra", flora: "Lumut dan liken pendek", fauna: "Hewan berlapis lemak tebal", loc: "Kutub Utara" };
    if (temp < 10 && precip >= 50) return { name: "Taiga", flora: "Pohon jarum konifer (pinus, cemara)", fauna: "Satwa berbulu tebal", loc: "Kanada & Rusia" };
    if (precip < 50) return { name: "Gurun", flora: "Kaktus dan semak berduri", fauna: "Hewan nokturnal tahan panas", loc: "Sahara" };
    if (precip < 110) return { name: "Padang Rumput", flora: "Rumput dan pohon akasia", fauna: "Hewan pengerat & penggembala", loc: "Afrika" };
    if (temp >= 20 && precip >= 180) return { name: "Hutan Hujan Tropis", flora: "Pohon tinggi berkanopi rapat", fauna: "Keanekaragaman sangat tinggi", loc: "Indonesia" };
    return { name: "Hutan Gugur", flora: "Pohon berdaun lebar (4 musim)", fauna: "Hewan beradaptasi hibernasi", loc: "Eropa" };
  }

  /* ===================== FLUID 60FPS DRAW ROUTINES ===================== */
  function drawCurrent(canvas, metricsEl, dt = 0.016) {
    if (!canvas || !currentBab) return;
    const { ctx, w, h } = prepCanvas(canvas);
    const p = getPalette();
    ctx.clearRect(0, 0, w, h);

    if (currentBab === "bab1") drawBab1(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab2") drawBab2(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab3") drawBab3(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab4") drawBab4(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab5") drawBab5(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab6") drawBab6(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab7") drawBab7(ctx, w, h, p, metricsEl, dt);
    else if (currentBab === "bab8") drawBab8(ctx, w, h, p, metricsEl, dt);
  }

  function drawBab1(ctx, w, h, p, metricsEl, dt) {
    const light = lerpVal("light", state.light, dt);
    const water = lerpVal("water", state.water, dt);
    const ph = lerpVal("ph", state.ph, dt);
    const birth = lerpVal("birth", state.birth, dt);
    const death = lerpVal("death", state.death, dt);

    const phFactor = Math.max(0.25, 1 - Math.abs(ph - 6.8) * 0.22);
    const prodHealth = Math.max(0.18, (light / 100) * 0.45 + (water / 100) * 0.35 + phFactor * 0.2);
    const carryingCap = Math.round(prodHealth * 240);
    const netDelta = Math.round(birth - death);
    const dynPop = Math.max(8, Math.min(carryingCap + 20, Math.round(carryingCap * 0.65 + netDelta * 1.4 + Math.sin(simTime * 1.1) * 4)));

    // Subtle sky warmth shifts with light slider so user immediately sees intensity change
    drawSkyGradient(ctx, w, h * 0.64, light < 35 ? (isDark() ? "#151F24" : "#BCCCD0") : p.skyTop, p.skyBot);

    // Sun with soft breathing halo
    const sunR = 14 + (light / 100) * 16;
    const haloR = sunR + 12 + Math.sin(simTime * 1.6) * 3.5;
    ctx.fillStyle = "rgba(223, 156, 59, 0.2)";
    ctx.beginPath();
    ctx.arc(w - 64, 54, haloR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = p.gold;
    ctx.beginPath();
    ctx.arc(w - 64, 54, sunR, 0, Math.PI * 2);
    ctx.fill();

    // Gently drifting clouds
    drawSoftCloud(ctx, ((simTime * 12 + 80) % (w + 140)) - 70, 56, 1.0, p.cloud);
    drawSoftCloud(ctx, ((simTime * 8 + w * 0.55) % (w + 140)) - 70, 82, 0.78, p.cloud);

    // Distant curved hills
    ctx.fillStyle = isDark() ? "#243D33" : "#BBD6C3";
    ctx.beginPath();
    ctx.moveTo(0, h * 0.64);
    ctx.quadraticCurveTo(w * 0.28, h * 0.46, w * 0.58, h * 0.59);
    ctx.quadraticCurveTo(w * 0.82, h * 0.68, w, h * 0.52);
    ctx.lineTo(w, h * 0.68);
    ctx.lineTo(0, h * 0.68);
    ctx.fill();

    // Organic rain streaks scaled smoothly by water slider
    if (water > 32) {
      const drops = Math.round((water - 28) / 4.5);
      ctx.strokeStyle = p.blue;
      ctx.globalAlpha = Math.min(0.65, (water - 30) / 90);
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      for (let i = 0; i < drops; i++) {
        const x = (i * 67 + simTime * 42) % w;
        const y = (i * 43 + simTime * 210) % (h * 0.62);
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 3, y + 11);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    }

    // Swaying lush trees (count & size respond smoothly!)
    const trees = Math.max(2, Math.round(prodHealth * 7));
    for (let i = 0; i < trees; i++) {
      const tx = 48 + (i * (w - 110)) / Math.max(1, trees - 0.8);
      const sway = Math.sin(simTime * 1.5 + i * 0.9) * 3.5;
      const trunkH = 28 + prodHealth * 30;
      const r = 16 + prodHealth * 16;
      ctx.fillStyle = p.soilDeep;
      ctx.beginPath();
      ctx.moveTo(tx - 4, h * 0.63);
      ctx.quadraticCurveTo(tx + sway * 0.4, h * 0.63 - trunkH * 0.5, tx + sway, h * 0.63 - trunkH);
      ctx.lineTo(tx + sway + 5, h * 0.63 - trunkH);
      ctx.quadraticCurveTo(tx + 5 + sway * 0.4, h * 0.63 - trunkH * 0.5, tx + 4, h * 0.63);
      ctx.fill();

      ctx.fillStyle = i % 2 === 0 ? p.primary : p.ground;
      ctx.beginPath();
      ctx.arc(tx + sway, h * 0.63 - trunkH - 4, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.groundLit;
      ctx.beginPath();
      ctx.arc(tx + sway - r * 0.35, h * 0.63 - trunkH + 2, r * 0.68, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ground & pH-responsive soil strata
    ctx.fillStyle = p.ground;
    ctx.fillRect(0, h * 0.62, w, h * 0.13);
    ctx.fillStyle = ph < 5.5 ? "#7C4D32" : ph > 7.6 ? "#8A8272" : p.soil;
    ctx.fillRect(0, h * 0.75, w, h * 0.25);

    // Gentle hopping herbivores
    const animals = Math.min(14, Math.max(2, Math.round(dynPop / 15)));
    for (let i = 0; i < animals; i++) {
      const speed = 18 + (i % 3) * 8;
      const ax = ((i * 71 + simTime * speed) % (w + 40)) - 20;
      const hop = Math.abs(Math.sin(simTime * 3.4 + i * 1.4)) * 5;
      const ay = h * 0.695 - hop;
      ctx.fillStyle = "rgba(0,0,0,0.12)";
      ctx.beginPath();
      ctx.ellipse(ax, h * 0.706, 9, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.ellipse(ax, ay, 8.5, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ax + 7.5, ay - 4.5, 3.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = p.white;
    ctx.font = "600 12px monospace";
    const phStatus = ph < 5.5 ? "Asam (gambut)" : ph > 7.5 ? "Basa" : "Netral (optimal)";
    ctx.fillText(`pH tanah: ${fmt(ph, 1)} | ${phStatus}`, 16, h * 0.89);

    if (metricsEl) {
      metricsEl.innerHTML = `
        <div><span class="summary-metric-label">Kesehatan Produsen</span><span class="summary-metric-val">${Math.round(prodHealth * 100)}%</span></div>
        <div><span class="summary-metric-label">Daya Dukung (K)</span><span class="summary-metric-val">${carryingCap} ekor</span></div>
        <div><span class="summary-metric-label">Populasi Aktif</span><span class="summary-metric-val">${dynPop} ekor</span></div>
        <div><span class="summary-metric-label">Laju Bersih (ΔN)</span><span class="summary-metric-val">${netDelta >= 0 ? "+" : ""}${netDelta}/thn</span></div>
      `;
    }
  }

  function drawBab2(ctx, w, h, p, metricsEl, dt) {
    const mode = state.mode || "energi";
    const prodE = lerpVal("prodEnergy", state.prodEnergy, dt, 6);
    const eff = lerpVal("eff", state.eff, dt, 6);
    const eta = eff / 100;

    let labels, vals, unit, colors;
    if (mode === "energi") {
      labels = ["Produsen (T1)", "Konsumen I (T2)", "Konsumen II (T3)", "Konsumen III (T4)"];
      vals = [prodE, prodE * eta, prodE * eta * eta, prodE * Math.pow(eta, 3)];
      unit = "kkal";
      colors = [p.primary, "#4E946C", p.gold, p.accent];
    } else if (mode === "biomassa_darat") {
      labels = ["Produsen", "Herbivora", "Karnivora I", "Karnivora II"];
      vals = [809, 37, 11, 1.5];
      unit = "g/m2";
      colors = [p.primary, "#4E946C", p.gold, p.accent];
    } else if (mode === "biomassa_air") {
      labels = ["Fitoplankton", "Zooplankton", "Ikan kecil", "Ikan besar"];
      vals = [18, 64, 28, 8];
      unit = "g/m2";
      colors = [p.blue, "#4E946C", p.gold, p.accent];
    } else {
      labels = ["Tumbuhan", "Kelinci", "Ular", "Elang"];
      vals = [1000000, 9, 3, 1];
      unit = "ind/m2";
      colors = [p.primary, "#4E946C", p.gold, p.accent];
    }

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    const maxVisual = w * 0.48;
    const startY = 30;
    const layerH = (h - 60) / 4;
    const cx = w * 0.34;

    for (let i = 0; i < 4; i++) {
      const y = startY + (3 - i) * layerH;
      let targetRatio;
      if (mode === "biomassa_air") targetRatio = Math.max(0.18, vals[i] / 64);
      else if (mode === "jumlah") targetRatio = [1.0, 0.56, 0.36, 0.2][i];
      else targetRatio = Math.max(0.16, Math.pow(vals[i] / vals[0], 0.34));

      const r = lerpVal(`pyr_${mode}_${i}`, targetRatio, dt, 7);
      const bw = Math.max(46, maxVisual * r);
      const nextR = i < 3 ? lerpVal(`pyr_${mode}_${i + 1}`, mode === "biomassa_air" ? Math.max(0.18, vals[i + 1] / 64) : mode === "jumlah" ? [1, 0.56, 0.36, 0.2][i + 1] : Math.max(0.16, Math.pow(vals[i + 1] / vals[0], 0.34)), dt, 7) : r * 0.65;
      const topW = Math.max(24, maxVisual * nextR);

      ctx.fillStyle = colors[i];
      ctx.beginPath();
      ctx.moveTo(cx - bw / 2, y + layerH - 8);
      ctx.lineTo(cx + bw / 2, y + layerH - 8);
      ctx.lineTo(cx + topW / 2, y + 4);
      ctx.lineTo(cx - topW / 2, y + 4);
      ctx.closePath();
      ctx.fill();

      // Label with subtle leader line
      const lx = cx + maxVisual * 0.5 + 22;
      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(cx + (bw + topW) / 4 + 4, y + layerH / 2 - 2);
      ctx.lineTo(lx - 8, y + layerH / 2 - 2);
      ctx.stroke();

      ctx.fillStyle = p.ink;
      ctx.font = "600 12px system-ui, sans-serif";
      const valStr = vals[i] >= 1000 ? fmt(vals[i], 0) : fmt(vals[i], vals[i] < 10 ? 2 : 1);
      ctx.fillText(`${labels[i]}`, lx, y + layerH / 2 - 4);
      ctx.fillStyle = p.muted;
      ctx.font = "600 11px monospace";
      ctx.fillText(`${valStr} ${unit}`, lx, y + layerH / 2 + 12);
    }

    // Flowing organic energy sparks rising upward
    for (let k = 0; k < 14; k++) {
      const t = (simTime * 0.28 + k * 0.072) % 1;
      const px = cx + Math.sin(k * 2.4 + simTime * 2.6) * 22 * (1 - t * 0.65);
      const py = h - 32 - t * (h - 68);
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      ctx.globalAlpha = Math.sin(t * Math.PI) * 0.9;
      ctx.beginPath();
      ctx.arc(px, py, 2.8 + Math.sin(simTime * 4 + k) * 0.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Smooth escaping heat particles on left
    if (mode === "energi") {
      for (let i = 0; i < 6; i++) {
        const t = (simTime * 0.35 + i * 0.17) % 1;
        const hx = cx - maxVisual * 0.24 - t * 72;
        const hy = h * 0.72 - (i % 3) * 58 - Math.sin(t * Math.PI) * 22;
        ctx.fillStyle = p.accent;
        ctx.globalAlpha = (1 - t) * 0.78;
        ctx.beginPath();
        ctx.arc(hx, hy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = p.accent;
      ctx.font = "600 11px monospace";
      ctx.fillText(`Panas lepas ~${Math.round(100 - eff)}%`, 14, 24);
    }

    if (metricsEl) {
      metricsEl.innerHTML = labels.map((l, i) => `
        <div><span class="summary-metric-label">${l}</span><span class="summary-metric-val">${vals[i] >= 1000 ? fmt(vals[i], 0) : fmt(vals[i], vals[i] < 10 ? 2 : 1)} ${unit}</span></div>
      `).join("");
    }
  }

  function drawBab3(ctx, w, h, p, metricsEl, dt) {
    const mode = state.mode || "air";
    const rain = lerpVal("rain", state.rain, dt);
    const forest = lerpVal("forest", state.forest, dt);
    const emission = lerpVal("emission", state.emission, dt);

    if (typeof BIOGEOCHEM_SIM !== "undefined" && typeof BIOGEOCHEM_SIM.draw === "function") {
      BIOGEOCHEM_SIM.draw(ctx, w, h, p, { mode, rain, forest, emission }, simTime, isDark(), metricsEl);
      return;
    }

    drawSkyGradient(ctx, w, h * 0.6, p.skyTop, p.skyBot);
    ctx.fillStyle = p.ground;
    ctx.fillRect(0, h * 0.6, w, h * 0.4);
  }

  function drawBab4(ctx, w, h, p, metricsEl, dt) {
    const temp = lerpVal("temp", state.temp, dt);
    const precip = lerpVal("precip", state.precip, dt);
    const disturb = lerpVal("disturb", state.disturb, dt);
    const biome = classifyBiome(temp, precip);
    const baseStab = biome.name === "Hutan Hujan Tropis" ? 96 : biome.name === "Hutan Gugur" ? 82 : biome.name === "Padang Rumput" ? 72 : biome.name === "Taiga" ? 65 : 52;
    const stabTarget = Math.max(12, Math.min(98, baseStab - disturb * 0.65));
    const stability = lerpVal("stab", stabTarget, dt, 8);

    if (typeof BIOME_SIM !== "undefined" && typeof BIOME_SIM.draw === "function") {
      BIOME_SIM.draw(ctx, w, h, p, { temp, precip, disturb, stability }, simTime, isDark(), metricsEl);
      return;
    }

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);
  }

  function drawBab5(ctx, w, h, p, metricsEl, dt) {
    const mode = state.mode || "eutro";
    const load = lerpVal("load", state.load, dt);
    const filter = lerpVal("filter", state.filter, dt);
    const factor = lerpVal("factor", state.factor, dt);

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    if (mode === "eutro") {
      const effectiveLoad = Math.max(0, load * (1 - filter / 115));
      const doVal = Math.max(0.8, 8.6 - effectiveLoad * 0.082);
      const bodVal = Math.max(1.5, 2 + effectiveLoad * 0.34);

      drawSkyGradient(ctx, w, h * 0.36, effectiveLoad > 55 ? p.skyWarm : p.skyTop, p.skyBot);

      // Undulating river gradient
      const rg = ctx.createLinearGradient(0, h * 0.36, 0, h);
      rg.addColorStop(0, effectiveLoad > 60 ? p.waterMurky : effectiveLoad > 35 ? "#6E9178" : p.waterTop);
      rg.addColorStop(1, effectiveLoad > 60 ? "#3A3A2C" : p.waterBot);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.38);
      for (let x = 0; x <= w + 12; x += 12) {
        ctx.lineTo(x, h * 0.38 + Math.sin(x * 0.04 + simTime * 2.2) * 3.5);
      }
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Algae bloom mat gliding gently
      const matW = (w * effectiveLoad) / 105;
      ctx.fillStyle = "#487A3A";
      ctx.globalAlpha = 0.85;
      ctx.beginPath();
      ctx.roundRect(-8, h * 0.36, matW + 8, 12 + effectiveLoad * 0.14, 8);
      ctx.fill();
      ctx.globalAlpha = 1;

      // Oxygen bubbles rising smoothly
      const bubbles = Math.max(2, Math.round(doVal * 2.2));
      ctx.strokeStyle = "rgba(255,255,255,0.68)";
      ctx.lineWidth = 1.4;
      for (let i = 0; i < bubbles; i++) {
        const bx = 28 + ((i * 61 + Math.sin(simTime * 2 + i) * 8) % (w - 56));
        const by = h - 18 - ((simTime * 42 + i * 33) % (h * 0.54));
        ctx.beginPath();
        ctx.arc(bx, by, 2.5 + (i % 2), 0, Math.PI * 2);
        ctx.stroke();
      }

      // Articulated swimming fish
      const fishCount = doVal >= 5.5 ? 6 : doVal >= 3.2 ? 3 : 1;
      for (let i = 0; i < fishCount; i++) {
        const fx = ((simTime * (34 + (i % 3) * 14) + i * 110) % (w + 60)) - 30;
        const fy = h * 0.58 + (i % 3) * 28 + Math.sin(simTime * 2.4 + i) * 5;
        drawFish(ctx, fx, fy, 0.95 + (i % 2) * 0.2, doVal >= 3.2 ? p.gold : p.danger, simTime, i * 1.3);
      }

      ctx.fillStyle = "#FFFFFF";
      ctx.font = "600 12px monospace";
      ctx.fillText(`Alga: ${Math.round(effectiveLoad)}% | DO: ${fmt(doVal, 1)} mg/L | BOD: ${fmt(bodVal, 1)} mg/L`, 16, h - 14);

      if (metricsEl) {
        metricsEl.innerHTML = `
          <div><span class="summary-metric-label">Beban Bersih</span><span class="summary-metric-val">${Math.round(effectiveLoad)}%</span></div>
          <div><span class="summary-metric-label">Oksigen (DO)</span><span class="summary-metric-val">${fmt(doVal, 1)} mg/L</span></div>
          <div><span class="summary-metric-label">BOD Limbah</span><span class="summary-metric-val">${fmt(bodVal, 1)} mg/L</span></div>
          <div><span class="summary-metric-label">Status Air</span><span class="summary-metric-val">${doVal >= 5 ? "Sehat" : doVal >= 3 ? "Waspada" : "Tercemar Berat"}</span></div>
        `;
      }
    } else {
      const c0 = 0.001 + (load / 100) * 0.004;
      const tiers = ["Air", "Fitoplankton", "Zooplankton", "Ikan kecil", "Burung"];
      const vals = tiers.map((_, i) => c0 * Math.pow(factor, i));
      const bw = (w - 84) / 5;
      tiers.forEach((t, i) => {
        const x = 42 + i * bw;
        const loadScale = 0.55 + (load / 100) * 0.45;
        const factorScale = 0.72 + (factor / 20) * 0.28;
        const targetH = 26 + Math.pow(i / 4, 1.15) * (h - 118) * loadScale * (i === 0 ? 0.85 : factorScale);
        const barH = lerpVal(`bio_bar_${i}`, targetH, dt, 10);
        ctx.fillStyle = i < 2 ? p.blue : i === 2 ? p.gold : p.danger;
        ctx.beginPath();
        ctx.roundRect(x + 8, h - 46 - barH, bw - 16, barH, 10);
        ctx.fill();

        const dots = Math.min(18, 2 + i * 4);
        ctx.fillStyle = "rgba(255,255,255,0.85)";
        for (let d = 0; d < dots; d++) {
          const dx = x + 16 + ((d * 19 + Math.sin(simTime * 1.8 + d) * 4) % Math.max(10, bw - 32));
          const dy = h - 54 - ((d * 15 + simTime * 16) % Math.max(10, barH - 12));
          ctx.beginPath();
          ctx.arc(dx, dy, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = p.ink;
        ctx.font = "600 11px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(t, x + bw / 2, h - 24);
        ctx.font = "600 10.5px monospace";
        ctx.fillText(`${fmt(vals[i], vals[i] < 1 ? 3 : 1)} ppm`, x + bw / 2, h - 54 - barH);
      });
      ctx.textAlign = "left";
      if (metricsEl) {
        metricsEl.innerHTML = `
          <div><span class="summary-metric-label">Air (C0)</span><span class="summary-metric-val">${fmt(vals[0], 4)} ppm</span></div>
          <div><span class="summary-metric-label">Ikan Kecil (n=3)</span><span class="summary-metric-val">${fmt(vals[3], 2)} ppm</span></div>
          <div><span class="summary-metric-label">Burung (n=4)</span><span class="summary-metric-val">${fmt(vals[4], 2)} ppm</span></div>
          <div><span class="summary-metric-label">Faktor Lipatan</span><span class="summary-metric-val">${fmt(Math.pow(factor, 4), 0)}x</span></div>
        `;
      }
    }
  }

  function drawBab6(ctx, w, h, p, metricsEl, dt) {
    const isPrimary = (state.mode || "primer") === "primer";
    const year = lerpVal("year", state.year, dt, 6);
    const rain = lerpVal("rain", state.rain, dt);
    const disturb = lerpVal("disturb", state.disturb, dt);
    const speedFactor = (isPrimary ? 1.0 : 3.1) * (rain / 65) * Math.max(0.2, 1 - disturb / 125);
    const progress = Math.max(0, Math.min(1, (year * speedFactor) / 120));

    drawSkyGradient(ctx, w, h * 0.66, p.skyTop, p.skyBot);
    drawSoftCloud(ctx, ((simTime * 10 + 120) % (w + 150)) - 75, 58, 0.9, p.cloud);

    ctx.fillStyle = isPrimary && progress < 0.25 ? "#6E6862" : progress < 0.5 ? "#7C6447" : p.ground;
    ctx.fillRect(0, h * 0.66, w, h * 0.14);
    ctx.fillStyle = p.soil;
    ctx.fillRect(0, h * 0.80, w, h * 0.20);

    let stageName = "Batuan Kosong";
    if (progress >= 0.8) stageName = "Komunitas Klimaks";
    else if (progress >= 0.55) stageName = "Semak & Pohon Muda";
    else if (progress >= 0.28) stageName = "Rumput & Herba";
    else if (progress >= 0.08) stageName = isPrimary ? "Lumut Kerak Perintis" : "Tunas Biji Tersisa";

    if (progress > 0.05) {
      const tufts = Math.round(progress * 26);
      ctx.fillStyle = progress < 0.28 ? "#8FA16D" : "#4E8F5B";
      for (let i = 0; i < tufts; i++) {
        const gx = 24 + (i * (w - 48)) / Math.max(1, tufts);
        const gh = 8 + progress * 16 + Math.sin(simTime * 2 + i) * 1.5;
        ctx.beginPath();
        ctx.ellipse(gx, h * 0.66, 9, gh * 0.48, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (progress > 0.36) {
      const count = Math.max(1, Math.round((progress - 0.3) * 14));
      for (let i = 0; i < count; i++) {
        const tx = 48 + ((i * 79) % (w - 96));
        const sway = Math.sin(simTime * 1.6 + i) * 3;
        const th = 22 + progress * 68 + (i % 3) * 10;
        const r = 12 + progress * 20;
        ctx.fillStyle = p.soilDeep;
        ctx.fillRect(tx - 4, h * 0.66 - th, 8, th + 2);
        ctx.fillStyle = i % 2 === 0 ? p.primary : p.groundLit;
        ctx.beginPath();
        ctx.arc(tx + sway, h * 0.66 - th, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    if (progress > 0.72) {
      // Gliding birds in restored climax forest
      for (let b = 0; b < 3; b++) {
        const bx = ((simTime * 28 + b * 180) % (w + 40)) - 20;
        const by = 84 + Math.sin(simTime * 3 + b * 2) * 8 + b * 16;
        const wing = Math.sin(simTime * 6 + b) * 4;
        ctx.strokeStyle = p.ink;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 8, by + wing);
        ctx.quadraticCurveTo(bx - 3, by - 5, bx, by);
        ctx.quadraticCurveTo(bx + 3, by - 5, bx + 8, by + wing);
        ctx.stroke();
      }
    }

    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 12px monospace";
    ctx.fillText(`Tahap: ${stageName} (${Math.round(progress * 100)}%)`, 16, h * 0.91);

    if (metricsEl) {
      metricsEl.innerHTML = `
        <div><span class="summary-metric-label">Tipe Suksesi</span><span class="summary-metric-val">${isPrimary ? "Primer" : "Sekunder"}</span></div>
        <div><span class="summary-metric-label">Waktu Simulasi</span><span class="summary-metric-val">${Math.round(year)} thn</span></div>
        <div><span class="summary-metric-label">Tahap</span><span class="summary-metric-val">${stageName}</span></div>
        <div><span class="summary-metric-label">Kematangan</span><span class="summary-metric-val">${Math.round(progress * 100)}%</span></div>
      `;
    }
  }

  function drawBab7(ctx, w, h, p, metricsEl, dt) {
    const mode = state.mode || "biogas";
    const mass = lerpVal("mass", state.mass, dt);
    const temp = lerpVal("temp", state.temp, dt);
    const ph = lerpVal("ph", state.ph, dt);
    const optTemp = mode === "tempe" ? 32 : mode === "etanol" ? 30 : 38;
    const optPh = mode === "tempe" ? 5.2 : mode === "etanol" ? 4.8 : 7.0;
    const activity = lerpVal("act7", Math.max(0.1, 1 - Math.abs(temp - optTemp) * 0.038) * Math.max(0.15, 1 - Math.abs(ph - optPh) * 0.25) * 100, dt, 6);

    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    // Rounded glass bioreactor vessel
    const vx = w * 0.12, vy = 32, vw = w * 0.36, vh = h - 64;
    ctx.fillStyle = p.card;
    ctx.strokeStyle = p.muted;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(vx, vy, vw, vh, 18);
    ctx.fill();
    ctx.stroke();

    const fillColor = temp > 52 ? "#A85648" : mode === "biogas" ? "#5A7250" : mode === "tempe" ? "#E8CE96" : "#DF9C3B";
    const fillH = vh * (0.34 + (mass / 200) * 0.48);
    ctx.fillStyle = fillColor;
    ctx.beginPath();
    ctx.roundRect(vx + 7, vy + vh - fillH - 4, vw - 14, fillH, 12);
    ctx.fill();

    // Smooth rising fermentation bubbles
    const bubbleCount = Math.max(3, Math.round(activity / 5));
    ctx.fillStyle = "rgba(255,255,255,0.75)";
    for (let i = 0; i < bubbleCount; i++) {
      const t = (simTime * (0.35 + activity * 0.008) + i * 0.13) % 1;
      const bx = vx + 22 + ((i * 37) % Math.max(20, vw - 44)) + Math.sin(simTime * 3 + i) * 5;
      const by = vy + vh - 12 - t * Math.max(24, fillH - 16);
      ctx.globalAlpha = Math.sin(t * Math.PI) * 0.9;
      ctx.beginPath();
      ctx.arc(bx, by, 3 + (i % 3) * 1.1, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    const rx = w * 0.56;
    const outputVal = mode === "biogas" ? mass * 0.04 * (activity / 100) : mode === "tempe" ? mass * 1.45 * (activity / 100) : mass * 0.35 * (activity / 100);
    const unit = mode === "biogas" ? "m3 CH4" : mode === "tempe" ? "kg tempe" : "L etanol";
    const microbe = mode === "biogas" ? "Methanobacterium sp." : mode === "tempe" ? "Rhizopus oligosporus" : "Saccharomyces cerevisiae";

    ctx.fillStyle = p.ink;
    ctx.font = "700 15px system-ui, sans-serif";
    ctx.fillText(`Produk: ${mode.toUpperCase()}`, rx, 66);
    ctx.font = "500 12px system-ui, sans-serif";
    ctx.fillStyle = p.muted;
    ctx.fillText(`Agen: ${microbe}`, rx, 88);
    ctx.fillStyle = p.ink;
    ctx.font = "600 12px monospace";
    ctx.fillText(`Aktivitas Mikroba: ${Math.round(activity)}%`, rx, 130);
    ctx.fillStyle = p.grid;
    ctx.beginPath();
    ctx.roundRect(rx, 140, w * 0.34, 13, 7);
    ctx.fill();
    ctx.fillStyle = activity >= 70 ? p.primary : activity >= 40 ? p.gold : p.danger;
    ctx.beginPath();
    ctx.roundRect(rx, 140, Math.max(8, (w * 0.34 * activity) / 100), 13, 7);
    ctx.fill();

    ctx.fillStyle = p.ink;
    ctx.font = "700 20px monospace";
    ctx.fillText(`${fmt(outputVal, 2)} ${unit}`, rx, 196);
    ctx.font = "500 11.5px system-ui, sans-serif";
    ctx.fillStyle = p.muted;
    ctx.fillText(`Optimal: ${optTemp}°C | pH ${fmt(optPh, 1)}`, rx, 220);

    if (metricsEl) {
      metricsEl.innerHTML = `
        <div><span class="summary-metric-label">Agen</span><span class="summary-metric-val">${microbe.split(" ")[0]}</span></div>
        <div><span class="summary-metric-label">Aktivitas</span><span class="summary-metric-val">${Math.round(activity)}%</span></div>
        <div><span class="summary-metric-label">Estimasi Hasil</span><span class="summary-metric-val">${fmt(outputVal, 2)} ${unit}</span></div>
        <div><span class="summary-metric-label">Suhu</span><span class="summary-metric-val">${temp > 52 ? "Terlalu panas" : activity >= 70 ? "Optimal" : "Kurang optimal"}</span></div>
      `;
    }
  }

  function drawBab8(ctx, w, h, p, metricsEl, dt) {
    const mode = state.mode || "plasmid";
    const hours = lerpVal("hours", state.hours, dt);
    const genMin = lerpVal("genMin", state.genMin, dt);
    ctx.fillStyle = p.bg;
    ctx.fillRect(0, 0, w, h);

    if (mode === "plasmid") {
      const stage = Math.max(1, Math.min(4, Math.round(state.stage)));
      const labels = [
        "1. Pemotongan DNA (Restriksi)",
        "2. Penyambungan Plasmid (Ligase)",
        "3. Transformasi ke E. coli",
        "4. Ekspresi Insulin Massal"
      ];
      const cx = w * 0.30, cy = h * 0.50;
      const rot = simTime * 0.35;
      const targetGap = stage === 1 ? 0.38 : 0.02;
      const gap = lerpVal("pgap", targetGap, dt, 6);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = p.primary;
      ctx.lineWidth = 14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.arc(0, 0, 56, gap, Math.PI * 2 - gap);
      ctx.stroke();

      if (stage >= 2) {
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.arc(0, 0, 56, -0.44, 0.44);
        ctx.stroke();
      }
      ctx.restore();

      if (stage === 1) {
        const hoverX = cx + 92 + Math.sin(simTime * 2.5) * 6;
        ctx.strokeStyle = p.accent;
        ctx.lineWidth = 14;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hoverX, cy - 26);
        ctx.lineTo(hoverX, cy + 26);
        ctx.stroke();
      }

      if (stage >= 3) {
        ctx.strokeStyle = p.blue;
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.roundRect(cx - 104, cy - 82, 208, 164, 72);
        ctx.stroke();
      }

      if (stage === 4) {
        for (let i = 0; i < 9; i++) {
          const ang = simTime * 1.1 + (i * Math.PI * 2) / 9;
          const px = cx + Math.cos(ang) * (114 + Math.sin(simTime * 2 + i) * 5);
          const py = cy + Math.sin(ang) * 90;
          ctx.fillStyle = p.gold;
          ctx.beginPath();
          ctx.arc(px, py, 5.2, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.fillStyle = p.ink;
      ctx.font = "700 15px system-ui, sans-serif";
      ctx.fillText(labels[stage - 1], w * 0.54, 88);
      const desc = [
        "Enzim restriksi (endonuklease) memotong gen insulin dan plasmid pada urutan basa spesifik.",
        "Enzim ligase berperan sebagai lem molekuler menyambung gen insulin ke cincin plasmid.",
        "Plasmid rekombinan dimasukkan kembali ke dalam sel bakteri inang E. coli.",
        "E. coli berkembang biak dan memproduksi hormon insulin manusia murni secara massal."
      ][stage - 1];
      ctx.font = "500 12.5px system-ui, sans-serif";
      ctx.fillStyle = p.muted;
      wrapText(ctx, desc, w * 0.54, 118, w * 0.41, 19);

      if (metricsEl) {
        metricsEl.innerHTML = `
          <div><span class="summary-metric-label">Tahap</span><span class="summary-metric-val">Tahap ${stage} / 4</span></div>
          <div><span class="summary-metric-label">Enzim Kunci</span><span class="summary-metric-val">${stage === 1 ? "Restriksi" : stage === 2 ? "Ligase" : "RNA Polimerase"}</span></div>
          <div><span class="summary-metric-label">Vektor</span><span class="summary-metric-val">Plasmid E. coli</span></div>
          <div><span class="summary-metric-label">Produk</span><span class="summary-metric-val">Insulin</span></div>
        `;
      }
    } else {
      const n0 = 1000, totalMin = hours * 60, gens = totalMin / genMin, finalN = n0 * Math.pow(2, gens);
      const padL = 48, padR = 24, padT = 36, padB = 42, cw = w - padL - padR, ch = h - padT - padB;

      ctx.strokeStyle = p.grid;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + ch);
      ctx.lineTo(padL + cw, padT + ch);
      ctx.stroke();

      // Smooth gradient fill under curve
      const ag = ctx.createLinearGradient(0, padT, 0, padT + ch);
      ag.addColorStop(0, isDark() ? "rgba(110, 202, 180, 0.35)" : "rgba(27, 99, 84, 0.22)");
      ag.addColorStop(1, "rgba(27, 99, 84, 0.0)");
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const frac = i / 48;
        const val = n0 * Math.pow(2, (frac * totalMin) / genMin);
        const px = padL + frac * cw;
        const py = padT + ch - Math.min(1, val / finalN) * (ch - 8);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.lineTo(padL + cw, padT + ch);
      ctx.lineTo(padL, padT + ch);
      ctx.closePath();
      ctx.fillStyle = ag;
      ctx.fill();

      ctx.strokeStyle = p.primary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i <= 48; i++) {
        const frac = i / 48;
        const val = n0 * Math.pow(2, (frac * totalMin) / genMin);
        const px = padL + frac * cw;
        const py = padT + ch - Math.min(1, val / finalN) * (ch - 8);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // Moving dot riding the exponential curve
      const dotFrac = (simTime * 0.25) % 1;
      const dotVal = n0 * Math.pow(2, (dotFrac * totalMin) / genMin);
      ctx.fillStyle = p.accent;
      ctx.beginPath();
      ctx.arc(padL + dotFrac * cw, padT + ch - Math.min(1, dotVal / finalN) * (ch - 8), 5.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = p.ink;
      ctx.font = "600 12px monospace";
      ctx.fillText(`Populasi Akhir: ${fmt(finalN, 0)} sel (${fmt(gens, 1)} generasi)`, padL + 10, padT + 18);
      ctx.fillStyle = p.muted;
      ctx.font = "500 11px monospace";
      ctx.fillText("0 jam", padL, h - 14);
      ctx.fillText(`${fmt(hours, 1)} jam`, padL + cw - 42, h - 14);

      if (metricsEl) {
        metricsEl.innerHTML = `
          <div><span class="summary-metric-label">Sel Awal (N0)</span><span class="summary-metric-val">1.000 sel</span></div>
          <div><span class="summary-metric-label">Generasi (n)</span><span class="summary-metric-val">${fmt(gens, 1)}x</span></div>
          <div><span class="summary-metric-label">Sel Akhir (Nt)</span><span class="summary-metric-val">${fmt(finalN, 0)} sel</span></div>
          <div><span class="summary-metric-label">Laju</span><span class="summary-metric-val">Eksponensial</span></div>
        `;
      }
    }
  }

  function wrapText(ctx, text, x, y, maxW, lineH) {
    const words = text.split(" ");
    let line = "", yy = y;
    for (let i = 0; i < words.length; i++) {
      const test = line + words[i] + " ";
      if (ctx.measureText(test).width > maxW && i > 0) {
        ctx.fillText(line.trim(), x, yy);
        line = words[i] + " ";
        yy += lineH;
      } else {
        line = test;
      }
    }
    ctx.fillText(line.trim(), x, yy);
  }

  function stepLoop(now) {
    if (!simRunning || !activeCanvas) return;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastTs) / 1000));
    lastTs = now;
    simTime += dt;
    drawCurrent(activeCanvas, activeMetricsEl, dt);
    rafId = requestAnimationFrame(stepLoop);
  }

  function renderSimulator(babId, container) {
    stopLoop();
    currentBab = babId;
    const spec = SIM_SPECS[babId];
    state = { mode: spec.modes.length ? spec.modes[0].id : null };
    smooth = {};
    spec.controls.forEach((c) => { state[c.id] = c.val; smooth[c.id] = c.val; });

    const modeHtml = spec.modes.length ? `
      <div class="sim-mode-bar" role="group" aria-label="Pilih mode simulasi">
        ${spec.modes.map((m, i) => `
          <button type="button" class="mode-chip" data-sim-mode="${m.id}" aria-pressed="${i === 0 ? "true" : "false"}">${m.label}</button>
        `).join("")}
      </div>` : "";

    const controlsHtml = spec.controls.map((c) => `
      <div class="control-field">
        <label for="sim-${babId}-${c.id}">
          <span>${c.label}</span>
          <span class="mono" id="val-${babId}-${c.id}">${c.val}${c.unit ? " " + c.unit : ""}</span>
        </label>
        <input type="range" id="sim-${babId}-${c.id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.val}">
      </div>
    `).join("");

    container.innerHTML = `
      ${modeHtml}
      <div class="sim-canvas-wrap">
        <canvas class="sim-canvas" id="sim-canvas-${babId}" role="img" aria-label="${spec.aria}"></canvas>
      </div>
      <div class="sim-action-bar">
        <button type="button" class="btn btn-primary" id="sim-run-${babId}">Jalankan Simulasi</button>
        <button type="button" class="btn btn-secondary" id="sim-toggle-${babId}" aria-pressed="false">Jeda</button>
        <button type="button" class="btn btn-ghost" id="sim-reset-${babId}">Reset</button>
      </div>
      <div class="sim-controls-grid">${controlsHtml}</div>
      <div class="sim-summary" id="sim-metrics-${babId}" aria-live="polite"></div>
    `;

    const canvas = container.querySelector(`#sim-canvas-${babId}`);
    const metricsEl = container.querySelector(`#sim-metrics-${babId}`);
    const runBtn = container.querySelector(`#sim-run-${babId}`);
    const toggleBtn = container.querySelector(`#sim-toggle-${babId}`);
    const resetBtn = container.querySelector(`#sim-reset-${babId}`);
    activeCanvas = canvas;
    activeMetricsEl = metricsEl;

    function startSim() {
      if (prefersReducedMotion()) {
        simTime += 0.4;
        Object.keys(state).forEach((k) => { if (typeof state[k] === "number") smooth[k] = state[k]; });
        drawCurrent(canvas, metricsEl, 0.016);
        return;
      }
      if (!simRunning) {
        simRunning = true;
        toggleBtn.textContent = "Jeda";
        toggleBtn.setAttribute("aria-pressed", "false");
        lastTs = performance.now();
        rafId = requestAnimationFrame(stepLoop);
      }
    }

    function pauseSim() {
      simRunning = false;
      if (rafId !== null) { cancelAnimationFrame(rafId); rafId = null; }
      toggleBtn.textContent = "Putar";
      toggleBtn.setAttribute("aria-pressed", "true");
    }

    container.querySelectorAll("[data-sim-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.mode = btn.getAttribute("data-sim-mode");
        container.querySelectorAll("[data-sim-mode]").forEach((b) => b.setAttribute("aria-pressed", b === btn ? "true" : "false"));
        drawCurrent(canvas, metricsEl, 0.016);
      });
    });

    spec.controls.forEach((c) => {
      const inp = container.querySelector(`#sim-${babId}-${c.id}`);
      const lbl = container.querySelector(`#val-${babId}-${c.id}`);
      const applyVal = () => {
        const val = parseFloat(inp.value);
        state[c.id] = val;
        // Snap smooth state directly on drag so every slider has immediate unmistakable effect!
        smooth[c.id] = val;
        lbl.textContent = `${inp.value}${c.unit ? " " + c.unit : ""}`;
        drawCurrent(canvas, metricsEl, 0.016);
      };
      inp.addEventListener("input", applyVal);
      inp.addEventListener("change", applyVal);
    });

    runBtn.addEventListener("click", () => { simTime += 0.35; startSim(); });
    toggleBtn.addEventListener("click", () => { if (simRunning) pauseSim(); else startSim(); });
    resetBtn.addEventListener("click", () => {
      simTime = 0;
      spec.controls.forEach((c) => {
        state[c.id] = c.val;
        smooth[c.id] = c.val;
        const inp = container.querySelector(`#sim-${babId}-${c.id}`);
        const lbl = container.querySelector(`#val-${babId}-${c.id}`);
        inp.value = c.val;
        lbl.textContent = `${c.val}${c.unit ? " " + c.unit : ""}`;
      });
      drawCurrent(canvas, metricsEl, 0.016);
    });

    drawCurrent(canvas, metricsEl, 0.016);
    if (prefersReducedMotion()) {
      toggleBtn.textContent = "Putar";
      toggleBtn.setAttribute("aria-pressed", "true");
    } else {
      startSim();
    }
  }

  function renderCalculator(babId, container) {
    const models = CALC_SPECS[babId];
    let selectedIdx = 0;

    function drawForm() {
      const m = models[selectedIdx];
      const fieldsHtml = m.fields.map((f) => {
        if (f.type === "select") {
          return `
            <div class="control-field">
              <label for="calc-${babId}-${f.id}">${f.label}</label>
              <select id="calc-${babId}-${f.id}">
                ${f.options.map((o) => `<option value="${o.value}" ${o.value === f.val ? "selected" : ""}>${o.label}</option>`).join("")}
              </select>
            </div>`;
        }
        return `
          <div class="control-field">
            <label for="calc-${babId}-${f.id}">${f.label}</label>
            <input type="number" id="calc-${babId}-${f.id}" value="${f.val}" ${f.min !== undefined ? `min="${f.min}"` : ""} ${f.max !== undefined ? `max="${f.max}"` : ""} step="${f.step || "any"}">
          </div>`;
      }).join("");

      container.innerHTML = `
        <div class="control-field" style="margin-bottom:14px;">
          <label for="calc-model-${babId}">Pilih Model Kasus / Rumus</label>
          <select id="calc-model-${babId}">
            ${models.map((mod, idx) => `<option value="${idx}" ${idx === selectedIdx ? "selected" : ""}>${mod.label}</option>`).join("")}
          </select>
        </div>
        <div class="sim-controls-grid">${fieldsHtml}</div>
        <button type="button" class="btn btn-primary" id="calc-submit-${babId}">Hitung / Proses</button>
        <div class="calc-output" id="calc-out-${babId}" aria-live="polite"></div>
      `;

      const modelSel = container.querySelector(`#calc-model-${babId}`);
      const submitBtn = container.querySelector(`#calc-submit-${babId}`);
      const outEl = container.querySelector(`#calc-out-${babId}`);

      modelSel.addEventListener("change", () => {
        selectedIdx = parseInt(modelSel.value, 10) || 0;
        drawForm();
      });

      function compute() {
        const vals = {};
        m.fields.forEach((f) => {
          const el = container.querySelector(`#calc-${babId}-${f.id}`);
          vals[f.id] = f.type === "select" ? el.value : parseFloat(el.value);
          if (f.type !== "select" && !Number.isFinite(vals[f.id])) vals[f.id] = f.val;
        });
        const res = m.solve(vals);
        outEl.innerHTML = `
          <div class="calc-result-big">${res.result}</div>
          <p style="font-weight:600; font-size:0.86rem; color:var(--ink-muted); margin-bottom:6px;">Langkah Penurunan / Cara Kerja Bertahap:</p>
          <ol class="calc-steps">
            ${res.steps.map((st) => `<li>${st}</li>`).join("")}
          </ol>
        `;
      }

      submitBtn.addEventListener("click", compute);
      compute();
    }
    drawForm();
  }

  return {
    stopLoop,
    renderSimulator,
    renderCalculator,
    redrawIfActive: () => {
      if (!currentBab || !activeCanvas) return;
      drawCurrent(activeCanvas, activeMetricsEl, 0.016);
    }
  };
})();
