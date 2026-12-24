/* Registry mata pelajaran untuk Ruang Belajar Kelas X.
   Pisah dari UI agar penambahan mapel baru cukup menambah entri + berkas di data/.
   Format UMD: jalan langsung di browser (offline file:// / GitHub Pages) maupun Node backend. */
(function (root) {
  function buildSubjects(chapters, questionsMap) {
    const bioQuestions = questionsMap || {};
    let totalBank = 0;
    Object.values(bioQuestions).forEach((entry) => {
      if (entry && Array.isArray(entry.bank)) totalBank += entry.bank.length;
    });

    return [
      {
        id: "biologi-x-2",
        code: "BIO-X-S2",
        name: "Biologi Kelas X Smt 2",
        status: "active",
        description: "Bab 3 Bioteknologi, Bab 4 Ekosistem & Interaksinya, dan Bab 5 Perubahan Lingkungan beserta lab virtual dan 440 soal.",
        totalQuestions: totalBank,
        chapters: chapters || [],
        questions: bioQuestions
      },
      {
        id: "kimia-x",
        code: "KIM-X",
        name: "Kimia Kelas X",
        status: "coming_soon",
        description: "Struktur atom, sistem periodik unsur, ikatan kimia, stoikiometri, dan reaksi larutan.",
        chapters: [],
        questions: {}
      },
      {
        id: "fisika-x",
        code: "FIS-X",
        name: "Fisika Kelas X",
        status: "coming_soon",
        description: "Pengukuran, kinematika gerak, hukum Newton, usaha-energi, dan pemanasan global.",
        chapters: [],
        questions: {}
      },
      {
        id: "matematika-x",
        code: "MAT-X",
        name: "Matematika Kelas X",
        status: "coming_soon",
        description: "Eksponen, logaritma, barisan dan deret, trigonometri dasar, serta statistika.",
        chapters: [],
        questions: {}
      },
      {
        id: "informatika-x",
        code: "INF-X",
        name: "Informatika Kelas X",
        status: "coming_soon",
        description: "Berpikir komputasional, algoritma dasar, jaringan komputer, dan dampak sosial informatika.",
        chapters: [],
        questions: {}
      },
      {
        id: "kka-x",
        code: "KKA-X",
        name: "Koding & Kecerdasan Artifisial",
        status: "coming_soon",
        description: "Logika pemrograman, pengolahan data sederhana, serta etika kecerdasan artifisial.",
        chapters: [],
        questions: {}
      }
    ];
  }

  const subjects = buildSubjects(root.RBKX_CHAPTERS, root.RBKX_QUESTIONS);
  root.SUBJECTS_DATA = subjects;
  if (typeof module !== "undefined" && module.exports) {
    module.exports = { buildSubjects, subjects };
  }
})(typeof window !== "undefined" ? window : globalThis);
