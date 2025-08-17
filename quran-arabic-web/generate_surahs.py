import os

# Quran data with all 114 surahs
surahs = [
    {"number": 3, "name": "آل عمران", "english": "al-imran", "type": "مدنية", "verses": 200},
    {"number": 4, "name": "النساء", "english": "an-nisa", "type": "مدنية", "verses": 176},
    {"number": 5, "name": "المائدة", "english": "al-maidah", "type": "مدنية", "verses": 120},
    {"number": 6, "name": "الأنعام", "english": "al-anam", "type": "مكية", "verses": 165},
    {"number": 7, "name": "الأعراف", "english": "al-araf", "type": "مكية", "verses": 206},
    {"number": 8, "name": "الأنفال", "english": "al-anfal", "type": "مدنية", "verses": 75},
    {"number": 9, "name": "التوبة", "english": "at-taubah", "type": "مدنية", "verses": 129},
    {"number": 10, "name": "يونس", "english": "yunus", "type": "مكية", "verses": 109},
    {"number": 11, "name": "هود", "english": "hud", "type": "مكية", "verses": 123},
    {"number": 12, "name": "يوسف", "english": "yusuf", "type": "مكية", "verses": 111},
    {"number": 13, "name": "الرعد", "english": "ar-rad", "type": "مدنية", "verses": 43},
    {"number": 14, "name": "إبراهيم", "english": "ibrahim", "type": "مكية", "verses": 52},
    {"number": 15, "name": "الحجر", "english": "al-hijr", "type": "مكية", "verses": 99},
    {"number": 16, "name": "النحل", "english": "an-nahl", "type": "مكية", "verses": 128},
    {"number": 17, "name": "الإسراء", "english": "al-isra", "type": "مكية", "verses": 111},
    {"number": 18, "name": "الكهف", "english": "al-kahf", "type": "مكية", "verses": 110},
    {"number": 19, "name": "مريم", "english": "maryam", "type": "مكية", "verses": 98},
    {"number": 20, "name": "طه", "english": "ta-ha", "type": "مكية", "verses": 135},
    {"number": 21, "name": "الأنبياء", "english": "al-anbiya", "type": "مكية", "verses": 112},
    {"number": 22, "name": "الحج", "english": "al-hajj", "type": "مدنية", "verses": 78},
    {"number": 23, "name": "المؤمنون", "english": "al-muminun", "type": "مكية", "verses": 118},
    {"number": 24, "name": "النور", "english": "an-nur", "type": "مدنية", "verses": 64},
    {"number": 25, "name": "الفرقان", "english": "al-furqan", "type": "مكية", "verses": 77},
    {"number": 26, "name": "الشعراء", "english": "ash-shuara", "type": "مكية", "verses": 227},
    {"number": 27, "name": "النمل", "english": "an-naml", "type": "مكية", "verses": 93},
    {"number": 28, "name": "القصص", "english": "al-qasas", "type": "مكية", "verses": 88},
    {"number": 29, "name": "العنكبوت", "english": "al-ankabut", "type": "مكية", "verses": 69},
    {"number": 30, "name": "الروم", "english": "ar-rum", "type": "مكية", "verses": 60},
    {"number": 31, "name": "لقمان", "english": "luqman", "type": "مكية", "verses": 34},
    {"number": 32, "name": "السجدة", "english": "as-sajdah", "type": "مكية", "verses": 30},
    {"number": 33, "name": "الأحزاب", "english": "al-ahzab", "type": "مدنية", "verses": 73},
    {"number": 34, "name": "سبأ", "english": "saba", "type": "مكية", "verses": 54},
    {"number": 35, "name": "فاطر", "english": "fatir", "type": "مكية", "verses": 45},
    {"number": 36, "name": "يس", "english": "ya-sin", "type": "مكية", "verses": 83},
    {"number": 37, "name": "الصافات", "english": "as-saffat", "type": "مكية", "verses": 182},
    {"number": 38, "name": "ص", "english": "sad", "type": "مكية", "verses": 88},
    {"number": 39, "name": "الزمر", "english": "az-zumar", "type": "مكية", "verses": 75},
    {"number": 40, "name": "غافر", "english": "ghafir", "type": "مكية", "verses": 85},
    {"number": 41, "name": "فصلت", "english": "fussilat", "type": "مكية", "verses": 54},
    {"number": 42, "name": "الشورى", "english": "ash-shura", "type": "مكية", "verses": 53},
    {"number": 43, "name": "الزخرف", "english": "az-zukhruf", "type": "مكية", "verses": 89},
    {"number": 44, "name": "الدخان", "english": "ad-dukhan", "type": "مكية", "verses": 59},
    {"number": 45, "name": "الجاثية", "english": "al-jathiyah", "type": "مكية", "verses": 37},
    {"number": 46, "name": "الأحقاف", "english": "al-ahqaf", "type": "مكية", "verses": 35},
    {"number": 47, "name": "محمد", "english": "muhammad", "type": "مدنية", "verses": 38},
    {"number": 48, "name": "الفتح", "english": "al-fath", "type": "مدنية", "verses": 29},
    {"number": 49, "name": "الحجرات", "english": "al-hujurat", "type": "مدنية", "verses": 18},
    {"number": 50, "name": "ق", "english": "qaf", "type": "مكية", "verses": 45},
    {"number": 51, "name": "الذاريات", "english": "adh-dhariyat", "type": "مكية", "verses": 60},
    {"number": 52, "name": "الطور", "english": "at-tur", "type": "مكية", "verses": 49},
    {"number": 53, "name": "النجم", "english": "an-najm", "type": "مكية", "verses": 62},
    {"number": 54, "name": "القمر", "english": "al-qamar", "type": "مكية", "verses": 55},
    {"number": 55, "name": "الرحمن", "english": "ar-rahman", "type": "مكية", "verses": 78},
    {"number": 56, "name": "الواقعة", "english": "al-waqiah", "type": "مكية", "verses": 96},
    {"number": 57, "name": "الحديد", "english": "al-hadid", "type": "مدنية", "verses": 29},
    {"number": 58, "name": "المجادلة", "english": "al-mujadila", "type": "مدنية", "verses": 22},
    {"number": 59, "name": "الحشر", "english": "al-hashr", "type": "مدنية", "verses": 24},
    {"number": 60, "name": "الممتحنة", "english": "al-mumtahanah", "type": "مدنية", "verses": 13},
    {"number": 61, "name": "الصف", "english": "as-saff", "type": "مدنية", "verses": 14},
    {"number": 62, "name": "الجمعة", "english": "al-jumuah", "type": "مدنية", "verses": 11},
    {"number": 63, "name": "المنافقون", "english": "al-munafiqun", "type": "مدنية", "verses": 11},
    {"number": 64, "name": "التغابن", "english": "at-taghabun", "type": "مدنية", "verses": 18},
    {"number": 65, "name": "الطلاق", "english": "at-talaq", "type": "مدنية", "verses": 12},
    {"number": 66, "name": "التحريم", "english": "at-tahrim", "type": "مدنية", "verses": 12},
    {"number": 67, "name": "الملك", "english": "al-mulk", "type": "مكية", "verses": 30},
    {"number": 68, "name": "القلم", "english": "al-qalam", "type": "مكية", "verses": 52},
    {"number": 69, "name": "الحاقة", "english": "al-haqqah", "type": "مكية", "verses": 52},
    {"number": 70, "name": "المعارج", "english": "al-maarij", "type": "مكية", "verses": 44},
    {"number": 71, "name": "نوح", "english": "nuh", "type": "مكية", "verses": 28},
    {"number": 72, "name": "الجن", "english": "al-jinn", "type": "مكية", "verses": 28},
    {"number": 73, "name": "المزمل", "english": "al-muzzammil", "type": "مكية", "verses": 20},
    {"number": 74, "name": "المدثر", "english": "al-muddaththir", "type": "مكية", "verses": 56},
    {"number": 75, "name": "القيامة", "english": "al-qiyamah", "type": "مكية", "verses": 40},
    {"number": 76, "name": "الإنسان", "english": "al-insan", "type": "مدنية", "verses": 31},
    {"number": 77, "name": "المرسلات", "english": "al-mursalat", "type": "مكية", "verses": 50},
    {"number": 78, "name": "النبأ", "english": "an-naba", "type": "مكية", "verses": 40},
    {"number": 79, "name": "النازعات", "english": "an-naziat", "type": "مكية", "verses": 46},
    {"number": 80, "name": "عبس", "english": "abasa", "type": "مكية", "verses": 42},
    {"number": 81, "name": "التكوير", "english": "at-takwir", "type": "مكية", "verses": 29},
    {"number": 82, "name": "الانفطار", "english": "al-infitar", "type": "مكية", "verses": 19},
    {"number": 83, "name": "المطففين", "english": "al-mutaffifin", "type": "مكية", "verses": 36},
    {"number": 84, "name": "الانشقاق", "english": "al-inshiqaq", "type": "مكية", "verses": 25},
    {"number": 85, "name": "البروج", "english": "al-buruj", "type": "مكية", "verses": 22},
    {"number": 86, "name": "الطارق", "english": "at-tariq", "type": "مكية", "verses": 17},
    {"number": 87, "name": "الأعلى", "english": "al-ala", "type": "مكية", "verses": 19},
    {"number": 88, "name": "الغاشية", "english": "al-ghashiyah", "type": "مكية", "verses": 26},
    {"number": 89, "name": "الفجر", "english": "al-fajr", "type": "مكية", "verses": 30},
    {"number": 90, "name": "البلد", "english": "al-balad", "type": "مكية", "verses": 20},
    {"number": 91, "name": "الشمس", "english": "ash-shams", "type": "مكية", "verses": 15},
    {"number": 92, "name": "الليل", "english": "al-layl", "type": "مكية", "verses": 21},
    {"number": 93, "name": "الضحى", "english": "ad-duha", "type": "مكية", "verses": 11},
    {"number": 94, "name": "الشرح", "english": "ash-sharh", "type": "مكية", "verses": 8},
    {"number": 95, "name": "التين", "english": "at-tin", "type": "مكية", "verses": 8},
    {"number": 96, "name": "العلق", "english": "al-alaq", "type": "مكية", "verses": 19},
    {"number": 97, "name": "القدر", "english": "al-qadr", "type": "مكية", "verses": 5},
    {"number": 98, "name": "البينة", "english": "al-bayyinah", "type": "مدنية", "verses": 8},
    {"number": 99, "name": "الزلزلة", "english": "az-zalzalah", "type": "مدنية", "verses": 8},
    {"number": 100, "name": "العاديات", "english": "al-adiyat", "type": "مكية", "verses": 11},
    {"number": 101, "name": "القارعة", "english": "al-qariah", "type": "مكية", "verses": 11},
    {"number": 102, "name": "التكاثر", "english": "at-takathur", "type": "مكية", "verses": 8},
    {"number": 103, "name": "العصر", "english": "al-asr", "type": "مكية", "verses": 3},
    {"number": 104, "name": "الهمزة", "english": "al-humazah", "type": "مكية", "verses": 9},
    {"number": 105, "name": "الفيل", "english": "al-fil", "type": "مكية", "verses": 5},
    {"number": 106, "name": "قريش", "english": "quraysh", "type": "مكية", "verses": 4},
    {"number": 107, "name": "الماعون", "english": "al-maun", "type": "مكية", "verses": 7},
    {"number": 108, "name": "الكوثر", "english": "al-kawthar", "type": "مكية", "verses": 3},
    {"number": 109, "name": "الكافرون", "english": "al-kafirun", "type": "مكية", "verses": 6},
    {"number": 110, "name": "النصر", "english": "an-nasr", "type": "مدنية", "verses": 3},
    {"number": 111, "name": "المسد", "english": "al-masad", "type": "مكية", "verses": 5},
    {"number": 112, "name": "الإخلاص", "english": "al-ikhlas", "type": "مكية", "verses": 4},
    {"number": 113, "name": "الفلق", "english": "al-falaq", "type": "مكية", "verses": 5},
    {"number": 114, "name": "الناس", "english": "an-nas", "type": "مكية", "verses": 6}
]

def create_surah_html(surah):
    """Create HTML content for a surah"""
    verses_text = "آية" if surah["verses"] == 1 else "آيات"
    bismillah = "" if surah["number"] == 9 else """
<div class="surah-bismillah">
    بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
</div>"""
    
    html_content = f"""<div class="surah-header">
    <h2 class="surah-title">سورة {surah["name"]}</h2>
    <p class="surah-info-text">{surah["type"]} • {surah["verses"]} {verses_text}</p>
</div>{bismillah}

<div class="verse-container">
    <p class="verse-text">
        نص السورة الكامل سيتم إضافته هنا <span class="verse-number">1</span>
    </p>
</div>

<!-- ملاحظة: هذا ملف نموذجي. لعرض النص الكامل للقرآن الكريم، -->
<!-- يرجى الرجوع إلى مصحف رقمي كامل أو مصادر موثوقة -->

<div class="note-container">
    <p class="note-text">
        ملاحظة: هذا ملف نموذجي لسورة {surah["name"]}. 
        للحصول على النص الكامل للسورة، يرجى الرجوع إلى مصحف كامل.
        هذا الموقع يوفر الهيكل والتصميم المناسب لعرض القرآن الكريم.
    </p>
</div>"""
    
    return html_content

def main():
    """Generate all surah HTML files"""
    base_path = r"c:\Users\ASUS\Desktop\quran\quran-arabic-web\sowar"
    
    # Ensure directory exists
    os.makedirs(base_path, exist_ok=True)
    
    for surah in surahs:
        filename = f"{surah['number']:03d}-{surah['english']}.html"
        filepath = os.path.join(base_path, filename)
        
        html_content = create_surah_html(surah)
        
        with open(filepath, 'w', encoding='utf-8') as f:
            f.write(html_content)
        
        print(f"Created: {filename}")
    
    print(f"\nSuccessfully created {len(surahs)} surah files!")
    print("Note: These are template files. For complete Quran text, please refer to authentic sources.")

if __name__ == "__main__":
    main()
