import { SurahItem, RecitationPace } from '../types/prayer';

export const QURAN_SURAHS: SurahItem[] = [
  {
    id: 1,
    nameAr: 'الفاتحة',
    englishName: 'Al-Fatihah',
    versesCount: 7,
    revelationType: 'مكية',
    estimatedWords: 29,
    durationSeconds: 15,
    recommendedFor: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'nafilah'],
    verses: [
      { number: 1, text: 'بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ' },
      { number: 2, text: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ' },
      { number: 3, text: 'الرَّحْمَٰنِ الرَّحِيمِ' },
      { number: 4, text: 'مَالِكِ يَوْمِ الدِّينِ' },
      { number: 5, text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ' },
      { number: 6, text: 'اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ' },
      { number: 7, text: 'صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ' }
    ]
  },
  {
    id: 112,
    nameAr: 'الإخلاص',
    englishName: 'Al-Ikhlas',
    versesCount: 4,
    revelationType: 'مكية',
    estimatedWords: 15,
    durationSeconds: 10,
    recommendedFor: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha', 'nafilah'],
    verses: [
      { number: 1, text: 'قُلْ هُوَ اللَّهُ أَحَدٌ' },
      { number: 2, text: 'اللَّهُ الصَّمَدُ' },
      { number: 3, text: 'لَمْ يَلِدْ وَلَمْ يُولَدْ' },
      { number: 4, text: 'وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ' }
    ]
  },
  {
    id: 108,
    nameAr: 'الكوثر',
    englishName: 'Al-Kawthar',
    versesCount: 3,
    revelationType: 'مكية',
    estimatedWords: 10,
    durationSeconds: 8,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ' },
      { number: 2, text: 'فَصَلِّ لِرَبِّكَ وَانْحَرْ' },
      { number: 3, text: 'إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ' }
    ]
  },
  {
    id: 97,
    nameAr: 'القدر',
    englishName: 'Al-Qadr',
    versesCount: 5,
    revelationType: 'مكية',
    estimatedWords: 30,
    durationSeconds: 15,
    recommendedFor: ['fajr', 'dhuhr', 'maghrib', 'isha', 'nafilah'],
    verses: [
      { number: 1, text: 'إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ' },
      { number: 2, text: 'وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ' },
      { number: 3, text: 'لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ' },
      { number: 4, text: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ' },
      { number: 5, text: 'سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ' }
    ]
  },
  {
    id: 113,
    nameAr: 'الفلق',
    englishName: 'Al-Falaq',
    versesCount: 5,
    revelationType: 'مكية',
    estimatedWords: 23,
    durationSeconds: 13,
    recommendedFor: ['fajr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ' },
      { number: 2, text: 'مِن شَرِّ مَا خَلَقَ' },
      { number: 3, text: 'وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ' },
      { number: 4, text: 'وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ' },
      { number: 5, text: 'وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ' }
    ]
  },
  {
    id: 114,
    nameAr: 'الناس',
    englishName: 'An-Nas',
    versesCount: 6,
    revelationType: 'مكية',
    estimatedWords: 20,
    durationSeconds: 15,
    recommendedFor: ['fajr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'قُلْ أَعُوذُ بِرَبِّ النَّاسِ' },
      { number: 2, text: 'مَلِكِ النَّاسِ' },
      { number: 3, text: 'إِلَٰهِ النَّاسِ' },
      { number: 4, text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ' },
      { number: 5, text: 'الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ' },
      { number: 6, text: 'مِنَ الْجِنَّةِ وَالنَّاسِ' }
    ]
  },
  {
    id: 111,
    nameAr: 'المسد',
    englishName: 'Al-Masad',
    versesCount: 5,
    revelationType: 'مكية',
    estimatedWords: 23,
    durationSeconds: 12,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'تَبَّتْ يَدَا أَبِي لَهَبٍ وَتَبَّ' },
      { number: 2, text: 'مَا أَغْنَىٰ عَنْهُ مَالُهُ وَمَا كَسَبَ' },
      { number: 3, text: 'سَيَصْلَىٰ نَارًا ذَاتَ لَهَبٍ' },
      { number: 4, text: 'وَامْرَأَتُهُ حَمَّالَةَ الْحَطَبِ' },
      { number: 5, text: 'فِي جِيدِهَا حَبْلٌ مِّن مَّسَدٍ' }
    ]
  },
  {
    id: 110,
    nameAr: 'النصر',
    englishName: 'An-Nasr',
    versesCount: 3,
    revelationType: 'مدنية',
    estimatedWords: 19,
    durationSeconds: 10,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'إِذَا جَاءَ نَصْرُ اللَّهِ وَالْفَتْحُ' },
      { number: 2, text: 'وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللَّهِ أَفْوَاجًا' },
      { number: 3, text: 'فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا' }
    ]
  },
  {
    id: 109,
    nameAr: 'الكافرون',
    englishName: 'Al-Kafirun',
    versesCount: 6,
    revelationType: 'مكية',
    estimatedWords: 26,
    durationSeconds: 11,
    recommendedFor: ['fajr', 'maghrib', 'nafilah'],
    verses: [
      { number: 1, text: 'قُلْ يَا أَيُّهَا الْكَافِرُونَ' },
      { number: 2, text: 'لَا أَعْبُدُ مَا تَعْبُدُونَ' },
      { number: 3, text: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ' },
      { number: 4, text: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ' },
      { number: 5, text: 'وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ' },
      { number: 6, text: 'لَكُمْ دِينُكُمْ وَلِيَ دِينِ' }
    ]
  },
  {
    id: 107,
    nameAr: 'الماعون',
    englishName: 'Al-Maun',
    versesCount: 7,
    revelationType: 'مكية',
    estimatedWords: 25,
    durationSeconds: 16,
    recommendedFor: ['dhuhr', 'asr', 'maghrib'],
    verses: [
      { number: 1, text: 'أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ' },
      { number: 2, text: 'فَذَٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ' },
      { number: 3, text: 'وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ' },
      { number: 4, text: 'فَوَيْلٌ لِّلْمُصَلِّينَ' },
      { number: 5, text: 'الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ' },
      { number: 6, text: 'الَّذِينَ هُمْ يُرَاءُونَ' },
      { number: 7, text: 'وَيَمْنَعُونَ الْمَاعُونَ' }
    ]
  },
  {
    id: 106,
    nameAr: 'قريش',
    englishName: 'Quraysh',
    versesCount: 4,
    revelationType: 'مكية',
    estimatedWords: 17,
    durationSeconds: 11,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'لِإِيلَافِ قُرَيْشٍ' },
      { number: 2, text: 'إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ' },
      { number: 3, text: 'فَلْيَعْبُدُوا رَبَّ هَٰذَا الْبَيْتِ' },
      { number: 4, text: 'الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ' }
    ]
  },
  {
    id: 105,
    nameAr: 'الفيل',
    englishName: 'Al-Fil',
    versesCount: 5,
    revelationType: 'مكية',
    estimatedWords: 23,
    durationSeconds: 13,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ' },
      { number: 2, text: 'أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ' },
      { number: 3, text: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ' },
      { number: 4, text: 'تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ' },
      { number: 5, text: 'فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ' }
    ]
  },
  {
    id: 104,
    nameAr: 'الهمزة',
    englishName: 'Al-Humazah',
    versesCount: 9,
    revelationType: 'مكية',
    estimatedWords: 33,
    durationSeconds: 20,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'وَيْلٌ لِّكُلِّ هُمَزَةٍ لُّمَزَةٍ' },
      { number: 2, text: 'الَّذِي جَمَعَ مَالًا وَعَدَّدَهُ' },
      { number: 3, text: 'يَحْسَبُ أَنَّ مَالَهُ أَخْلَدَهُ' },
      { number: 4, text: 'كَلَّا ۖ لَيُنبَذَنَّ فِي الْحُطَمَةِ' },
      { number: 5, text: 'وَمَا أَدْرَاكَ مَا الْحُطَمَةُ' },
      { number: 6, text: 'نَارُ اللَّهِ الْمُوقَدَةُ' },
      { number: 7, text: 'الَّتِي تَطَّلِعُ عَلَى الْأَفْئِدَةِ' },
      { number: 8, text: 'إِنَّهَا عَلَيْهِم مُّؤْصَدَةٌ' },
      { number: 9, text: 'فِي عَمَدٍ مُّمَدَّدَةٍ' }
    ]
  },
  {
    id: 103,
    nameAr: 'العصر',
    englishName: 'Al-Asr',
    versesCount: 3,
    revelationType: 'مكية',
    estimatedWords: 14,
    durationSeconds: 11,
    recommendedFor: ['asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'وَالْعَصْرِ' },
      { number: 2, text: 'إِنَّ الْإِنسَانَ لَفِي خُسْرٍ' },
      { number: 3, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ' }
    ]
  },
  {
    id: 102,
    nameAr: 'التكاثر',
    englishName: 'At-Takathur',
    versesCount: 8,
    revelationType: 'مكية',
    estimatedWords: 28,
    durationSeconds: 17,
    recommendedFor: ['dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'أَلْهَاكُمُ التَّكَاثُرُ' },
      { number: 2, text: 'حَتَّىٰ زُرْتُمُ الْمَقَابِرَ' },
      { number: 3, text: 'كَلَّا سَوْفَ تَعْلَمُونَ' },
      { number: 4, text: 'ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ' },
      { number: 5, text: 'كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ' },
      { number: 6, text: 'لَتَرَوُنَّ الْجَحِيمَ' },
      { number: 7, text: 'ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ' },
      { number: 8, text: 'ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ' }
    ]
  },
  {
    id: 101,
    nameAr: 'القارعة',
    englishName: 'Al-Qariah',
    versesCount: 11,
    revelationType: 'مكية',
    estimatedWords: 36,
    durationSeconds: 23,
    recommendedFor: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'الْقَارِعَةُ' },
      { number: 2, text: 'مَا الْقَارِعَةُ' },
      { number: 3, text: 'وَمَا أَدْرَاكَ مَا الْقَارِعَةُ' },
      { number: 4, text: 'يَوْمَ يَكُونُ النَّاسُ كَالْفَرَاشِ الْمَبْثُوثِ' },
      { number: 5, text: 'وَتَكُونُ الْجِبَالُ كَالْعِهْنِ الْمَنفُوشِ' },
      { number: 6, text: 'فَأَمَّا مَن ثَقُلَتْ مَوَازِينُهُ' },
      { number: 7, text: 'فَهُوَ فِي عِيشَةٍ رَّاضِيَةٍ' },
      { number: 8, text: 'وَأَمَّا مَنْ خَفَّتْ مَوَازِينُهُ' },
      { number: 9, text: 'فَأُمُّهُ هَاوِيَةٌ' },
      { number: 10, text: 'وَمَا أَدْرَاكَ مَا هِيَهْ' },
      { number: 11, text: 'نَارٌ حَامِيَةٌ' }
    ]
  },
  {
    id: 99,
    nameAr: 'الزلزلة',
    englishName: 'Az-Zalzalah',
    versesCount: 8,
    revelationType: 'مدنية',
    estimatedWords: 36,
    durationSeconds: 22,
    recommendedFor: ['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'],
    verses: [
      { number: 1, text: 'إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا' },
      { number: 2, text: 'وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا' },
      { number: 3, text: 'وَقَالَ الْإِنسَانُ مَا لَهَا' },
      { number: 4, text: 'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا' },
      { number: 5, text: 'بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا' },
      { number: 6, text: 'يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ' },
      { number: 7, text: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ' },
      { number: 8, text: 'وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ' }
    ]
  },
  {
    id: 95,
    nameAr: 'التين',
    englishName: 'At-Tin',
    versesCount: 8,
    revelationType: 'مكية',
    estimatedWords: 34,
    durationSeconds: 21,
    recommendedFor: ['fajr', 'isha'],
    verses: [
      { number: 1, text: 'وَالتِّينِ وَالزَّيْتُونِ' },
      { number: 2, text: 'وَطُورِ سِينِينَ' },
      { number: 3, text: 'وَهَٰذَا الْبَلَدِ الْأَمِينِ' },
      { number: 4, text: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ' },
      { number: 5, text: 'ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ' },
      { number: 6, text: 'إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ' },
      { number: 7, text: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ' },
      { number: 8, text: 'أَلَيْسَ اللَّهُ بِأَحْكَمِ الْحَاكِمِينَ' }
    ]
  },
  {
    id: 94,
    nameAr: 'الشرح',
    englishName: 'Ash-Sharh',
    versesCount: 8,
    revelationType: 'مكية',
    estimatedWords: 27,
    durationSeconds: 14,
    recommendedFor: ['dhuhr', 'asr', 'maghrib'],
    verses: [
      { number: 1, text: 'أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ' },
      { number: 2, text: 'وَوَضَعْنَا عَنكَ وِزْرَكَ' },
      { number: 3, text: 'الَّذِي أَنقَضَ ظَهْرَكَ' },
      { number: 4, text: 'وَرَفَعْنَا لَكَ ذِكْرَكَ' },
      { number: 5, text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا' },
      { number: 6, text: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا' },
      { number: 7, text: 'فَإِذَا فَرَغْتَ فَانصَبْ' },
      { number: 8, text: 'وَإِلَىٰ رَبِّكَ فَارْغَب' }
    ]
  },
  {
    id: 93,
    nameAr: 'الضحى',
    englishName: 'Ad-Duha',
    versesCount: 11,
    revelationType: 'مكية',
    estimatedWords: 40,
    durationSeconds: 22,
    recommendedFor: ['fajr', 'dhuhr'],
    verses: [
      { number: 1, text: 'وَالضُّحَىٰ' },
      { number: 2, text: 'وَاللَّيْلِ إِذَا سَجَىٰ' },
      { number: 3, text: 'مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ' },
      { number: 4, text: 'وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ' },
      { number: 5, text: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ' },
      { number: 6, text: 'أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ' },
      { number: 7, text: 'وَوَجَدَكَ ضَالًّا فَهَدَىٰ' },
      { number: 8, text: 'وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ' },
      { number: 9, text: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ' },
      { number: 10, text: 'وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ' },
      { number: 11, text: 'وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ' }
    ]
  },
  {
    id: 91,
    nameAr: 'الشمس',
    englishName: 'Ash-Shams',
    versesCount: 15,
    revelationType: 'مكية',
    estimatedWords: 54,
    durationSeconds: 34,
    recommendedFor: ['fajr', 'isha'],
    verses: [
      { number: 1, text: 'وَالشَّمْسِ وَضُحَاهَا' },
      { number: 2, text: 'وَالْقَمَرِ إِذَا تَلَاهَا' },
      { number: 3, text: 'وَالنَّهَارِ إِذَا جَلَّاهَا' },
      { number: 4, text: 'وَاللَّيْلِ إِذَا يَغْشَاهَا' },
      { number: 5, text: 'وَالسَّمَاءِ وَمَا بَنَاهَا' },
      { number: 6, text: 'وَالْأَرْضِ وَمَا طَحَاهَا' },
      { number: 7, text: 'وَنَفْسٍ وَمَا سَوَّاهَا' },
      { number: 8, text: 'فَأَلْهَمَهَا فُجُورَهَا وَتَقْوَاهَا' },
      { number: 9, text: 'قَدْ أَفْلَحَ مَن زَكَّاهَا' },
      { number: 10, text: 'وَقَدْ خَابَ مَن دَسَّاهَا' },
      { number: 11, text: 'كَذَّبَتْ ثَمُودُ بِطَغْوَاهَا' },
      { number: 12, text: 'إِذِ انبَعَثَ أَشْقَاهَا' },
      { number: 13, text: 'فَقَالَ لَهُمْ رَسُولُ اللَّهِ نَاقَةَ اللَّهِ وَسُقْيَاهَا' },
      { number: 14, text: 'فَكَذَّبُوهُ فَعَقَرُوهَا فَدَمْدَمَ عَلَيْهِمْ رَبُّهُم بِذَنبِهِمْ فَسَوَّاهَا' },
      { number: 15, text: 'وَلَا يَخَافُ عُقْبَاهَا' }
    ]
  },
  {
    id: 87,
    nameAr: 'الأعلى',
    englishName: 'Al-Ala',
    versesCount: 19,
    revelationType: 'مكية',
    estimatedWords: 72,
    recommendedFor: ['fajr', 'isha', 'nafilah'],
    verses: [
      { number: 1, text: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى' },
      { number: 2, text: 'الَّذِي خَلَقَ فَسَوَّىٰ' },
      { number: 3, text: 'وَالَّذِي قَدَّرَ فَهَدَىٰ' },
      { number: 4, text: 'وَالَّذِي أَخْرَجَ الْمَرْعَىٰ' },
      { number: 5, text: 'فَجَعَلَهُ غُثَاءً أَحْوَىٰ' },
      { number: 6, text: 'سَنُقْرِئُكَ فَلَا تَنسَىٰ' },
      { number: 7, text: 'إِلَّا مَا شَاءَ اللَّهُ ۚ إِنَّهُ يَعْلَمُ الْجَهْرَ وَمَا يَخْفَىٰ' },
      { number: 8, text: 'وَنُيَسِّرُكَ لِلْيُسْرَىٰ' },
      { number: 9, text: 'فَذَكِّرْ إِن نَّفَعَتِ الذِّكْرَىٰ' },
      { number: 10, text: 'سَيَذَّكَّرُ مَن يَخْشَىٰ' },
      { number: 11, text: 'وَيَتَجَنَّبُهَا الْأَشْقَى' },
      { number: 12, text: 'الَّذِي يَصْلَى النَّارَ الْكُبْرَىٰ' },
      { number: 13, text: 'ثُمَّ لَا يَمُوتُ فِيهَا وَلَا يَحْيَىٰ' },
      { number: 14, text: 'قَدْ أَفْلَحَ مَن تَزَكَّىٰ' },
      { number: 15, text: 'وَذَكَرَ اسْمَ رَبِّهِ فَصَلَّىٰ' },
      { number: 16, text: 'بَلْ تُؤْثِرُونَ الْحَيَاةَ الدُّنْيَا' },
      { number: 17, text: 'وَالْآخِرَةُ خَيْرٌ وَأَبْقَىٰ' },
      { number: 18, text: 'إِنَّ هَٰذَا لَفِي الصُّحُفِ الْأُولَىٰ' },
      { number: 19, text: 'صُحُفِ إِبْرَاهِيمَ وَمُوسَىٰ' }
    ]
  }
];

/**
 * Calculates estimated recitation duration in seconds.
 * Uses exact configured durationSeconds when defined for a Surah.
 */
export function calculateSurahDuration(surah: SurahItem, pace: RecitationPace): number {
  if (typeof surah.durationSeconds === 'number') {
    return surah.durationSeconds;
  }
  const words = surah.estimatedWords || surah.versesCount * 4;
  let secondsPerWord = 0.85;
  if (pace === 'slow') secondsPerWord = 1.35;

  const pauseBetweenVerses = surah.versesCount * 0.4;
  const calculated = Math.round(words * secondsPerWord + pauseBetweenVerses);
  return Math.max(5, calculated);
}

export function calculateAyahDuration(ayahText: string, pace: RecitationPace): number {
  const words = ayahText.trim().split(/\s+/).length;
  let secondsPerWord = 0.85;
  if (pace === 'slow') secondsPerWord = 1.35;
  return Math.max(3, Math.round(words * secondsPerWord + 0.5));
}
