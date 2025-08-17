// Quran data with all 114 surahs
const quranData = [
  {
    number: 1,
    name: "الفاتحة",
    englishName: "Al-Fatiha",
    type: "مكية",
    verses: 7,
  },
  {
    number: 2,
    name: "البقرة",
    englishName: "Al-Baqarah",
    type: "مدنية",
    verses: 286,
  },
  {
    number: 3,
    name: "آل عمران",
    englishName: "Al-Imran",
    type: "مدنية",
    verses: 200,
  },
  {
    number: 4,
    name: "النساء",
    englishName: "An-Nisa",
    type: "مدنية",
    verses: 176,
  },
  {
    number: 5,
    name: "المائدة",
    englishName: "Al-Maidah",
    type: "مدنية",
    verses: 120,
  },
  {
    number: 6,
    name: "الأنعام",
    englishName: "Al-Anam",
    type: "مكية",
    verses: 165,
  },
  {
    number: 7,
    name: "الأعراف",
    englishName: "Al-Araf",
    type: "مكية",
    verses: 206,
  },
  {
    number: 8,
    name: "الأنفال",
    englishName: "Al-Anfal",
    type: "مدنية",
    verses: 75,
  },
  {
    number: 9,
    name: "التوبة",
    englishName: "At-Taubah",
    type: "مدنية",
    verses: 129,
  },
  { number: 10, name: "يونس", englishName: "Yunus", type: "مكية", verses: 109 },
  { number: 11, name: "هود", englishName: "Hud", type: "مكية", verses: 123 },
  { number: 12, name: "يوسف", englishName: "Yusuf", type: "مكية", verses: 111 },
  {
    number: 13,
    name: "الرعد",
    englishName: "Ar-Rad",
    type: "مدنية",
    verses: 43,
  },
  {
    number: 14,
    name: "إبراهيم",
    englishName: "Ibrahim",
    type: "مكية",
    verses: 52,
  },
  {
    number: 15,
    name: "الحجر",
    englishName: "Al-Hijr",
    type: "مكية",
    verses: 99,
  },
  {
    number: 16,
    name: "النحل",
    englishName: "An-Nahl",
    type: "مكية",
    verses: 128,
  },
  {
    number: 17,
    name: "الإسراء",
    englishName: "Al-Isra",
    type: "مكية",
    verses: 111,
  },
  {
    number: 18,
    name: "الكهف",
    englishName: "Al-Kahf",
    type: "مكية",
    verses: 110,
  },
  { number: 19, name: "مريم", englishName: "Maryam", type: "مكية", verses: 98 },
  { number: 20, name: "طه", englishName: "Ta-Ha", type: "مكية", verses: 135 },
  {
    number: 21,
    name: "الأنبياء",
    englishName: "Al-Anbiya",
    type: "مكية",
    verses: 112,
  },
  {
    number: 22,
    name: "الحج",
    englishName: "Al-Hajj",
    type: "مدنية",
    verses: 78,
  },
  {
    number: 23,
    name: "المؤمنون",
    englishName: "Al-Muminun",
    type: "مكية",
    verses: 118,
  },
  {
    number: 24,
    name: "النور",
    englishName: "An-Nur",
    type: "مدنية",
    verses: 64,
  },
  {
    number: 25,
    name: "الفرقان",
    englishName: "Al-Furqan",
    type: "مكية",
    verses: 77,
  },
  {
    number: 26,
    name: "الشعراء",
    englishName: "Ash-Shuara",
    type: "مكية",
    verses: 227,
  },
  {
    number: 27,
    name: "النمل",
    englishName: "An-Naml",
    type: "مكية",
    verses: 93,
  },
  {
    number: 28,
    name: "القصص",
    englishName: "Al-Qasas",
    type: "مكية",
    verses: 88,
  },
  {
    number: 29,
    name: "العنكبوت",
    englishName: "Al-Ankabut",
    type: "مكية",
    verses: 69,
  },
  {
    number: 30,
    name: "الروم",
    englishName: "Ar-Rum",
    type: "مكية",
    verses: 60,
  },
  {
    number: 31,
    name: "لقمان",
    englishName: "Luqman",
    type: "مكية",
    verses: 34,
  },
  {
    number: 32,
    name: "السجدة",
    englishName: "As-Sajdah",
    type: "مكية",
    verses: 30,
  },
  {
    number: 33,
    name: "الأحزاب",
    englishName: "Al-Ahzab",
    type: "مدنية",
    verses: 73,
  },
  { number: 34, name: "سبأ", englishName: "Saba", type: "مكية", verses: 54 },
  { number: 35, name: "فاطر", englishName: "Fatir", type: "مكية", verses: 45 },
  { number: 36, name: "يس", englishName: "Ya-Sin", type: "مكية", verses: 83 },
  {
    number: 37,
    name: "الصافات",
    englishName: "As-Saffat",
    type: "مكية",
    verses: 182,
  },
  { number: 38, name: "ص", englishName: "Sad", type: "مكية", verses: 88 },
  {
    number: 39,
    name: "الزمر",
    englishName: "Az-Zumar",
    type: "مكية",
    verses: 75,
  },
  { number: 40, name: "غافر", englishName: "Ghafir", type: "مكية", verses: 85 },
  {
    number: 41,
    name: "فصلت",
    englishName: "Fussilat",
    type: "مكية",
    verses: 54,
  },
  {
    number: 42,
    name: "الشورى",
    englishName: "Ash-Shura",
    type: "مكية",
    verses: 53,
  },
  {
    number: 43,
    name: "الزخرف",
    englishName: "Az-Zukhruf",
    type: "مكية",
    verses: 89,
  },
  {
    number: 44,
    name: "الدخان",
    englishName: "Ad-Dukhan",
    type: "مكية",
    verses: 59,
  },
  {
    number: 45,
    name: "الجاثية",
    englishName: "Al-Jathiyah",
    type: "مكية",
    verses: 37,
  },
  {
    number: 46,
    name: "الأحقاف",
    englishName: "Al-Ahqaf",
    type: "مكية",
    verses: 35,
  },
  {
    number: 47,
    name: "محمد",
    englishName: "Muhammad",
    type: "مدنية",
    verses: 38,
  },
  {
    number: 48,
    name: "الفتح",
    englishName: "Al-Fath",
    type: "مدنية",
    verses: 29,
  },
  {
    number: 49,
    name: "الحجرات",
    englishName: "Al-Hujurat",
    type: "مدنية",
    verses: 18,
  },
  { number: 50, name: "ق", englishName: "Qaf", type: "مكية", verses: 45 },
  {
    number: 51,
    name: "الذاريات",
    englishName: "Adh-Dhariyat",
    type: "مكية",
    verses: 60,
  },
  {
    number: 52,
    name: "الطور",
    englishName: "At-Tur",
    type: "مكية",
    verses: 49,
  },
  {
    number: 53,
    name: "النجم",
    englishName: "An-Najm",
    type: "مكية",
    verses: 62,
  },
  {
    number: 54,
    name: "القمر",
    englishName: "Al-Qamar",
    type: "مكية",
    verses: 55,
  },
  {
    number: 55,
    name: "الرحمن",
    englishName: "Ar-Rahman",
    type: "مكية",
    verses: 78,
  },
  {
    number: 56,
    name: "الواقعة",
    englishName: "Al-Waqiah",
    type: "مكية",
    verses: 96,
  },
  {
    number: 57,
    name: "الحديد",
    englishName: "Al-Hadid",
    type: "مدنية",
    verses: 29,
  },
  {
    number: 58,
    name: "المجادلة",
    englishName: "Al-Mujadila",
    type: "مدنية",
    verses: 22,
  },
  {
    number: 59,
    name: "الحشر",
    englishName: "Al-Hashr",
    type: "مدنية",
    verses: 24,
  },
  {
    number: 60,
    name: "الممتحنة",
    englishName: "Al-Mumtahanah",
    type: "مدنية",
    verses: 13,
  },
  {
    number: 61,
    name: "الصف",
    englishName: "As-Saff",
    type: "مدنية",
    verses: 14,
  },
  {
    number: 62,
    name: "الجمعة",
    englishName: "Al-Jumuah",
    type: "مدنية",
    verses: 11,
  },
  {
    number: 63,
    name: "المنافقون",
    englishName: "Al-Munafiqun",
    type: "مدنية",
    verses: 11,
  },
  {
    number: 64,
    name: "التغابن",
    englishName: "At-Taghabun",
    type: "مدنية",
    verses: 18,
  },
  {
    number: 65,
    name: "الطلاق",
    englishName: "At-Talaq",
    type: "مدنية",
    verses: 12,
  },
  {
    number: 66,
    name: "التحريم",
    englishName: "At-Tahrim",
    type: "مدنية",
    verses: 12,
  },
  {
    number: 67,
    name: "الملك",
    englishName: "Al-Mulk",
    type: "مكية",
    verses: 30,
  },
  {
    number: 68,
    name: "القلم",
    englishName: "Al-Qalam",
    type: "مكية",
    verses: 52,
  },
  {
    number: 69,
    name: "الحاقة",
    englishName: "Al-Haqqah",
    type: "مكية",
    verses: 52,
  },
  {
    number: 70,
    name: "المعارج",
    englishName: "Al-Maarij",
    type: "مكية",
    verses: 44,
  },
  { number: 71, name: "نوح", englishName: "Nuh", type: "مكية", verses: 28 },
  {
    number: 72,
    name: "الجن",
    englishName: "Al-Jinn",
    type: "مكية",
    verses: 28,
  },
  {
    number: 73,
    name: "المزمل",
    englishName: "Al-Muzzammil",
    type: "مكية",
    verses: 20,
  },
  {
    number: 74,
    name: "المدثر",
    englishName: "Al-Muddaththir",
    type: "مكية",
    verses: 56,
  },
  {
    number: 75,
    name: "القيامة",
    englishName: "Al-Qiyamah",
    type: "مكية",
    verses: 40,
  },
  {
    number: 76,
    name: "الإنسان",
    englishName: "Al-Insan",
    type: "مدنية",
    verses: 31,
  },
  {
    number: 77,
    name: "المرسلات",
    englishName: "Al-Mursalat",
    type: "مكية",
    verses: 50,
  },
  {
    number: 78,
    name: "النبأ",
    englishName: "An-Naba",
    type: "مكية",
    verses: 40,
  },
  {
    number: 79,
    name: "النازعات",
    englishName: "An-Naziat",
    type: "مكية",
    verses: 46,
  },
  { number: 80, name: "عبس", englishName: "Abasa", type: "مكية", verses: 42 },
  {
    number: 81,
    name: "التكوير",
    englishName: "At-Takwir",
    type: "مكية",
    verses: 29,
  },
  {
    number: 82,
    name: "الانفطار",
    englishName: "Al-Infitar",
    type: "مكية",
    verses: 19,
  },
  {
    number: 83,
    name: "المطففين",
    englishName: "Al-Mutaffifin",
    type: "مكية",
    verses: 36,
  },
  {
    number: 84,
    name: "الانشقاق",
    englishName: "Al-Inshiqaq",
    type: "مكية",
    verses: 25,
  },
  {
    number: 85,
    name: "البروج",
    englishName: "Al-Buruj",
    type: "مكية",
    verses: 22,
  },
  {
    number: 86,
    name: "الطارق",
    englishName: "At-Tariq",
    type: "مكية",
    verses: 17,
  },
  {
    number: 87,
    name: "الأعلى",
    englishName: "Al-Ala",
    type: "مكية",
    verses: 19,
  },
  {
    number: 88,
    name: "الغاشية",
    englishName: "Al-Ghashiyah",
    type: "مكية",
    verses: 26,
  },
  {
    number: 89,
    name: "الفجر",
    englishName: "Al-Fajr",
    type: "مكية",
    verses: 30,
  },
  {
    number: 90,
    name: "البلد",
    englishName: "Al-Balad",
    type: "مكية",
    verses: 20,
  },
  {
    number: 91,
    name: "الشمس",
    englishName: "Ash-Shams",
    type: "مكية",
    verses: 15,
  },
  {
    number: 92,
    name: "الليل",
    englishName: "Al-Layl",
    type: "مكية",
    verses: 21,
  },
  {
    number: 93,
    name: "الضحى",
    englishName: "Ad-Duha",
    type: "مكية",
    verses: 11,
  },
  {
    number: 94,
    name: "الشرح",
    englishName: "Ash-Sharh",
    type: "مكية",
    verses: 8,
  },
  { number: 95, name: "التين", englishName: "At-Tin", type: "مكية", verses: 8 },
  {
    number: 96,
    name: "العلق",
    englishName: "Al-Alaq",
    type: "مكية",
    verses: 19,
  },
  {
    number: 97,
    name: "القدر",
    englishName: "Al-Qadr",
    type: "مكية",
    verses: 5,
  },
  {
    number: 98,
    name: "البينة",
    englishName: "Al-Bayyinah",
    type: "مدنية",
    verses: 8,
  },
  {
    number: 99,
    name: "الزلزلة",
    englishName: "Az-Zalzalah",
    type: "مدنية",
    verses: 8,
  },
  {
    number: 100,
    name: "العاديات",
    englishName: "Al-Adiyat",
    type: "مكية",
    verses: 11,
  },
  {
    number: 101,
    name: "القارعة",
    englishName: "Al-Qariah",
    type: "مكية",
    verses: 11,
  },
  {
    number: 102,
    name: "التكاثر",
    englishName: "At-Takathur",
    type: "مكية",
    verses: 8,
  },
  {
    number: 103,
    name: "العصر",
    englishName: "Al-Asr",
    type: "مكية",
    verses: 3,
  },
  {
    number: 104,
    name: "الهمزة",
    englishName: "Al-Humazah",
    type: "مكية",
    verses: 9,
  },
  {
    number: 105,
    name: "الفيل",
    englishName: "Al-Fil",
    type: "مكية",
    verses: 5,
  },
  {
    number: 106,
    name: "قريش",
    englishName: "Quraysh",
    type: "مكية",
    verses: 4,
  },
  {
    number: 107,
    name: "الماعون",
    englishName: "Al-Maun",
    type: "مكية",
    verses: 7,
  },
  {
    number: 108,
    name: "الكوثر",
    englishName: "Al-Kawthar",
    type: "مكية",
    verses: 3,
  },
  {
    number: 109,
    name: "الكافرون",
    englishName: "Al-Kafirun",
    type: "مكية",
    verses: 6,
  },
  {
    number: 110,
    name: "النصر",
    englishName: "An-Nasr",
    type: "مدنية",
    verses: 3,
  },
  {
    number: 111,
    name: "المسد",
    englishName: "Al-Masad",
    type: "مكية",
    verses: 5,
  },
  {
    number: 112,
    name: "الإخلاص",
    englishName: "Al-Ikhlas",
    type: "مكية",
    verses: 4,
  },
  {
    number: 113,
    name: "الفلق",
    englishName: "Al-Falaq",
    type: "مكية",
    verses: 5,
  },
  {
    number: 114,
    name: "الناس",
    englishName: "An-Nas",
    type: "مكية",
    verses: 6,
  },
];

document.addEventListener("DOMContentLoaded", function () {
  initializeApp();
});

function initializeApp() {
  generateSurahList();
  setupEventListeners();
  setupSearch();
}

function generateSurahList() {
  // Try multiple possible containers for the surah list
  const surahListContainer =
    document.querySelector("#surah-container") ||
    document.querySelector(".surah-grid") ||
    document.querySelector(".surah-list");

  if (!surahListContainer) {
    console.warn("Surah list container not found");
    return;
  }

  // Clear existing content
  surahListContainer.innerHTML = "";

  // Generate all 114 surahs
  for (let i = 0; i < quranData.length; i++) {
    const surah = quranData[i];
    const surahLink = createSurahLink(surah);
    surahListContainer.appendChild(surahLink);
  }
}

function createSurahLink(surah) {
  const link = document.createElement("a");
  link.href = `sowar/${String(surah.number).padStart(
    3,
    "0"
  )}-${surah.englishName.toLowerCase().replace(/[^a-z]/g, "-")}.html`;
  link.className = "surah-link";
  link.setAttribute("data-number", surah.number);
  link.setAttribute("data-name", surah.name);
  link.setAttribute("data-english", surah.englishName);

  link.innerHTML = `
        <span class="surah-number">${surah.number}</span>
        <div class="surah-info">
            <span class="surah-name">${surah.name}</span>
            <span class="surah-details">${surah.type} • ${surah.verses} ${
    surah.verses === 1 ? "آية" : "آيات"
  }</span>
        </div>
    `;

  return link;
}

function setupEventListeners() {
  // Use event delegation for dynamically generated elements
  const surahListContainer =
    document.querySelector("#surah-container") ||
    document.querySelector(".surah-grid") ||
    document.querySelector(".surah-list");

  if (surahListContainer) {
    surahListContainer.addEventListener("click", function (event) {
      const surahLink = event.target.closest(".surah-link");
      if (surahLink) {
        event.preventDefault();

        // Remove active class from all links
        document
          .querySelectorAll(".surah-link")
          .forEach((l) => l.classList.remove("active"));

        // Add active class to clicked link
        surahLink.classList.add("active");

        const surahUrl = surahLink.getAttribute("href");
        loadSurah(surahUrl, surahLink.getAttribute("data-number"));
      }
    });
  }

  // Setup search button
  const searchBtn =
    document.getElementById("search-btn") ||
    document.querySelector(".search-box button");
  if (searchBtn) {
    searchBtn.addEventListener("click", function (event) {
      event.preventDefault();
      performSearch();
    });
  }
}

function setupSearch() {
  // Try multiple possible search inputs
  const searchInput =
    document.getElementById("search-input") ||
    document.querySelector(".search-box input") ||
    document.querySelector("input[placeholder*='بحث']");

  if (!searchInput) {
    console.warn("Search input not found");
    return;
  }

  // Real-time search as user types
  searchInput.addEventListener("input", function () {
    const searchTerm = this.value.trim();
    filterSurahs(searchTerm);
    updateSearchResults(searchTerm);
  });

  // Search on Enter key
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      event.preventDefault();
      performSearch();
    } else if (event.key === "Escape") {
      this.value = "";
      filterSurahs("");
      clearSearchResults();
    }
  });
}

function performSearch() {
  const searchInput =
    document.getElementById("search-input") ||
    document.querySelector(".search-box input");

  if (!searchInput) return;

  const searchTerm = searchInput.value.trim();
  filterSurahs(searchTerm);
  updateSearchResults(searchTerm);

  // Scroll to results
  const resultsSection =
    document.getElementById("search-results") ||
    document.querySelector(".search-results");
  if (resultsSection) {
    resultsSection.scrollIntoView({ behavior: "smooth" });
  }
}

function filterSurahs(searchTerm) {
  const surahLinks = document.querySelectorAll(".surah-link");
  let visibleCount = 0;

  surahLinks.forEach((link) => {
    const surahName = link.getAttribute("data-name").toLowerCase();
    const surahNumber = link.getAttribute("data-number");
    const englishName = link.getAttribute("data-english").toLowerCase();

    const isMatch =
      searchTerm === "" ||
      surahName.includes(searchTerm.toLowerCase()) ||
      surahNumber.includes(searchTerm) ||
      englishName.includes(searchTerm.toLowerCase());

    if (isMatch) {
      link.style.display = "block";
      link.classList.remove("hidden");
      visibleCount++;
    } else {
      link.style.display = "none";
      link.classList.add("hidden");
    }
  });

  // Handle no results message
  handleNoResults(visibleCount, searchTerm);
}

function handleNoResults(visibleCount, searchTerm) {
  const surahListContainer =
    document.querySelector("#surah-container") ||
    document.querySelector(".surah-grid") ||
    document.querySelector(".surah-list");

  if (!surahListContainer) return;

  let noResultsMsg = surahListContainer.querySelector(".no-results");

  if (visibleCount === 0 && searchTerm.trim() !== "") {
    if (!noResultsMsg) {
      noResultsMsg = document.createElement("div");
      noResultsMsg.className = "no-results";
      noResultsMsg.innerHTML = `
        <p>لم يتم العثور على نتائج للبحث: "${searchTerm}"</p>
        <p>جرب البحث باسم السورة أو رقمها</p>
      `;
      surahListContainer.appendChild(noResultsMsg);
    }
    noResultsMsg.style.display = "block";
  } else if (noResultsMsg) {
    noResultsMsg.style.display = "none";
  }
}

function updateSearchResults(searchTerm) {
  const searchResultsContainer =
    document.getElementById("search-results") ||
    document.querySelector(".search-results");

  if (!searchResultsContainer) return;

  if (!searchTerm.trim()) {
    searchResultsContainer.innerHTML = "";
    return;
  }

  const matchingSurahs = quranData.filter(
    (surah) =>
      surah.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      surah.number.toString().includes(searchTerm)
  );

  if (matchingSurahs.length === 0) {
    searchResultsContainer.innerHTML = `
      <div class="no-results">
        <p>لم يتم العثور على نتائج للبحث: "${searchTerm}"</p>
        <p>جرب البحث باسم السورة أو رقمها</p>
      </div>
    `;
    return;
  }

  let resultsHTML = `<h3>نتائج البحث (${matchingSurahs.length} نتيجة):</h3><div class="search-results-list">`;

  matchingSurahs.forEach((surah) => {
    resultsHTML += `
      <div class="search-result-item">
        <a href="sowar/${String(surah.number).padStart(
          3,
          "0"
        )}-${surah.englishName.toLowerCase().replace(/[^a-z]/g, "-")}.html" 
           class="surah-link" 
           data-number="${surah.number}" 
           data-name="${surah.name}">
          <span class="surah-number">${surah.number}</span>
          <div class="surah-info">
            <span class="surah-name">${surah.name}</span>
            <span class="surah-details">${surah.type} • ${surah.verses} ${
      surah.verses === 1 ? "آية" : "آيات"
    }</span>
          </div>
        </a>
      </div>
    `;
  });

  resultsHTML += "</div>";
  searchResultsContainer.innerHTML = resultsHTML;
}

function clearSearchResults() {
  const searchResultsContainer =
    document.getElementById("search-results") ||
    document.querySelector(".search-results");

  if (searchResultsContainer) {
    searchResultsContainer.innerHTML = "";
  }

  // Show all surahs
  filterSurahs("");
}

function loadSurah(url, surahNumber) {
  const contentArea = document.getElementById("surah-content");
  const welcomeSection = document.querySelector(".welcome-section");

  if (!contentArea) return;

  // Hide welcome section
  if (welcomeSection) {
    welcomeSection.style.display = "none";
  }

  // Show loading
  contentArea.innerHTML = '<div class="loading"></div>';

  // Scroll to content
  contentArea.scrollIntoView({ behavior: "smooth" });

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then((data) => {
      contentArea.innerHTML = data;

      // Update page title
      const surahData = quranData.find((s) => s.number == surahNumber);
      if (surahData) {
        document.title = `${surahData.name} - القرآن الكريم`;
      }
    })
    .catch((error) => {
      console.error("There was a problem with the fetch operation:", error);
      contentArea.innerHTML = `
                <div class="error-message">
                    <h3>عذراً، حدث خطأ في تحميل السورة</h3>
                    <p>يرجى المحاولة مرة أخرى لاحقاً</p>
                    <button onclick="location.reload()" class="retry-button">إعادة المحاولة</button>
                </div>
            `;
    });
}

// Utility function to format surah filename
function formatSurahFilename(number, englishName) {
  const paddedNumber = String(number).padStart(3, "0");
  const formattedName = englishName
    .toLowerCase()
    .replace(/[^a-z\s]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

  return `${paddedNumber}-${formattedName}.html`;
}

// Add CSS for error message and retry button
const additionalStyles = `
.error-message {
    text-align: center;
    padding: 3rem;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 15px;
    border: 2px solid var(--border);
}

.error-message h3 {
    color: var(--primary-green);
    margin-bottom: 1rem;
    font-size: 1.5rem;
}

.error-message p {
    color: var(--text-light);
    margin-bottom: 2rem;
    font-size: 1.1rem;
}

.retry-button {
    background: linear-gradient(135deg, var(--primary-green) 0%, var(--secondary-green) 100%);
    color: white;
    border: none;
    padding: 12px 24px;
    border-radius: 25px;
    font-size: 1rem;
    cursor: pointer;
    transition: all 0.3s ease;
    font-family: 'Amiri', serif;
}

.retry-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px var(--shadow);
}
`;

// Inject additional styles
const styleSheet = document.createElement("style");
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);
