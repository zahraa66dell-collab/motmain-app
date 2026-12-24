import { MazhabType, PrayerStep, PrayerStructure, RecitationPace } from '../types/prayer';
import { calculateSurahDuration, QURAN_SURAHS } from './quranData';
import { getMazhabInfo } from './mazhabData';

export const PRAYERS_CONFIG: PrayerStructure[] = [
  {
    id: 'fajr',
    nameAr: 'صلاة الفجر (الصبح)',
    rakahsCount: 2,
    recommendedSurahs: [112, 113, 114, 109, 97, 94],
    descriptionAr: 'ركعتان جهرًا بالقراءة مع القنوت حسب المذهب الفقهي',
    steps: (mazhab, surah1Id, surah2Id, pace) => generatePrayerSteps('fajr', 2, mazhab, surah1Id, surah2Id, pace)
  },
  {
    id: 'dhuhr',
    nameAr: 'صلاة الظهر',
    rakahsCount: 4,
    recommendedSurahs: [112, 108, 97, 103, 110, 106],
    descriptionAr: 'أربع ركعات سرًا، وفي الركعتين الأخيرتين تقرأ الفاتحة أو التسبيحات',
    steps: (mazhab, surah1Id, surah2Id, pace) => generatePrayerSteps('dhuhr', 4, mazhab, surah1Id, surah2Id, pace)
  },
  {
    id: 'asr',
    nameAr: 'صلاة العصر',
    rakahsCount: 4,
    recommendedSurahs: [112, 103, 108, 105, 110],
    descriptionAr: 'أربع ركعات سرية، الصلاة الوسطى',
    steps: (mazhab, surah1Id, surah2Id, pace) => generatePrayerSteps('asr', 4, mazhab, surah1Id, surah2Id, pace)
  },
  {
    id: 'maghrib',
    nameAr: 'صلاة المغرب',
    rakahsCount: 3,
    recommendedSurahs: [112, 108, 97, 113, 114, 109],
    descriptionAr: 'ثلاث ركعات (الأولى والثانية جهرًا، والثالثة سرًا أو تسبيح)',
    steps: (mazhab, surah1Id, surah2Id, pace) => generatePrayerSteps('maghrib', 3, mazhab, surah1Id, surah2Id, pace)
  },
  {
    id: 'isha',
    nameAr: 'صلاة العشاء',
    rakahsCount: 4,
    recommendedSurahs: [112, 97, 95, 94, 108, 113],
    descriptionAr: 'أربع ركعات (الأولى والثانية جهرًا، والأخيرتان سرًا أو تسبيح)',
    steps: (mazhab, surah1Id, surah2Id, pace) => generatePrayerSteps('isha', 4, mazhab, surah1Id, surah2Id, pace)
  },
  {
    id: 'shaf_witr',
    nameAr: 'صلاة الشفع والوتر',
    rakahsCount: 3,
    recommendedSurahs: [112, 113, 114, 109, 97, 87],
    descriptionAr: 'نافلة مؤكدة: الشفع والوتر مع القنوت والدعاء والتسبيح',
    steps: (mazhab, surah1Id, surah2Id, pace) => generatePrayerSteps('shaf_witr', 3, mazhab, surah1Id, surah2Id, pace)
  }
];

export function generatePrayerSteps(
  prayerId: string,
  totalRakahs: number,
  mazhab: MazhabType,
  surah1Id: number,
  surah2Id: number,
  pace: RecitationPace
): PrayerStep[] {
  const steps: PrayerStep[] = [];
  const fatiha = QURAN_SURAHS.find(s => s.id === 1)!;
  const surah1 = QURAN_SURAHS.find(s => s.id === surah1Id) || QURAN_SURAHS.find(s => s.id === 112)!;
  const surah2 = QURAN_SURAHS.find(s => s.id === surah2Id) || QURAN_SURAHS.find(s => s.id === 108)!;
  const mazhabInfo = getMazhabInfo(mazhab);

  // Speed-adjusted base durations
  let paceMultiplier = 1.0;
  if (pace === 'slow') paceMultiplier = 1.35;

  const fatihaDuration = Math.max(5, Math.round(calculateSurahDuration(fatiha, pace)));
  const surah1Duration = Math.max(5, Math.round(calculateSurahDuration(surah1, pace)));
  const surah2Duration = Math.max(5, Math.round(calculateSurahDuration(surah2, pace)));
  const takbirDuration = Math.max(3, Math.round(4 * paceMultiplier));
  const rukuDuration = Math.max(4, Math.round(6 * paceMultiplier)) + 1;
  const qiyamDuration = Math.max(2, Math.round(3 * paceMultiplier));
  const sujoodDuration = Math.max(4, Math.round(6 * paceMultiplier)) + 1;
  const julusDuration = Math.max(2, Math.round(3 * paceMultiplier));
  const qunootDuration = Math.max(4, Math.round(8 * paceMultiplier));
  const tashahhudDuration = Math.max(5, Math.round(8 * paceMultiplier));
  const tasbihatDuration = Math.max(4, Math.round(7 * paceMultiplier));
  const salamDuration = Math.max(3, Math.round(4 * paceMultiplier));

  // Determine Qunoot rules per Mazhab:
  const hasFajrQunootBeforeRuku = mazhab === 'maliki' || mazhab === 'jafari' || mazhab === 'zaydi' || mazhab === 'ismaili';
  const hasFajrQunootAfterRuku = mazhab === 'shafii';
  const isGeneralQunoot = mazhab === 'jafari' || mazhab === 'ismaili';

  for (let rakah = 1; rakah <= totalRakahs; rakah++) {
    // 1. Takbirat Al-Ihram / Qiyam
    if (rakah === 1) {
      let takbirTitle = 'تكبيرة الإحرام والنية';
      let takbirDesc = `استقبال القبلة وتكبيرة الإحرام. ${mazhabInfo.handPostureAr}`;
      let takbirText = 'اللَّهُ أَكْبَرُ';
      
      if (mazhab === 'jafari') {
        takbirDesc = 'يستحب الإتيان بالتكبيرات الافتتاحية السبع مع دعاء التوجه، والنية ثم تكبيرة الإحرام مع إرسال اليدين (السدل).';
        takbirText = 'اللَّهُ أَكْبَرُ (تكبيرة الإحرام مع إرسال اليدين طمأنينة)';
      } else if (mazhab === 'hanafi' || mazhab === 'hanbali') {
        takbirDesc = `رفع اليدين للتكبير ثم ${mazhabInfo.handPostureAr}، وقراءة دعاء الاستفتاح: «سبحانك اللهم وبحمدك وتبارك اسمك...».`;
      } else if (mazhab === 'shafii') {
        takbirDesc = 'رفع اليدين حذو المنكبين للتكبير ثم وضعهما على الصدر مائلاً لليسار وقراءة الاستفتاح «وجهت وجهي...».';
      } else if (mazhab === 'maliki' || mazhab === 'ibadi' || mazhab === 'zaydi') {
        takbirDesc = `تكبيرة الإحرام مع ${mazhabInfo.handPostureAr}.`;
      }

      steps.push({
        id: `r${rakah}_takbir`,
        nameAr: takbirTitle,
        descriptionAr: takbirDesc,
        type: 'takbir',
        rakahNumber: rakah,
        suggestedDurationSeconds: takbirDuration,
        arabicText: takbirText,
        audioCueType: 'bell',
        mazhabNote: `${mazhabInfo.shortName}: ${mazhabInfo.handPostureAr}`
      });
    } else {
      steps.push({
        id: `r${rakah}_qiyam_start`,
        nameAr: `القيام للركعة ${rakah}`,
        descriptionAr: `النهوض والقيام للركعة ${rakah} مع ${mazhabInfo.handPostureAr}.`,
        type: 'qiyam',
        rakahNumber: rakah,
        suggestedDurationSeconds: 3,
        arabicText: 'بِحَوْلِ اللَّهِ وَقُوَّتِهِ أَقُومُ وَأَقْعُدُ / اللَّهُ أَكْبَرُ',
        audioCueType: 'wood',
        mazhabNote: mazhabInfo.handPostureAr
      });
    }

    // 2. Recitation: Fatiha or Tasbihat
    if (rakah <= 2) {
      // Rakah 1 and 2: Al-Fatiha
      let fatihaDesc = `قراءة سورة الفاتحة كاملة بتأنٍ وخشوع. ${mazhabInfo.basmalahRuleAr}`;
      if (mazhab === 'maliki') {
        fatihaDesc = 'قراءة الفاتحة مباشرة (المشهور عدم البسملة جهراً ولا سراً بالفريضة).';
      }

      steps.push({
        id: `r${rakah}_fatiha`,
        nameAr: `سورة الفاتحة (الركعة ${rakah})`,
        descriptionAr: fatihaDesc,
        type: 'fatiha',
        rakahNumber: rakah,
        suggestedDurationSeconds: fatihaDuration,
        arabicText: fatiha.verses.map(v => v.text).join(' • '),
        audioCueType: 'wood',
        mazhabNote: `${mazhabInfo.basmalahRuleAr} | ${mazhabInfo.ameenRuleAr}`
      });

      // Second Surah (in Rakah 1 and 2)
      const currentSurah = rakah === 1 ? surah1 : surah2;
      const currentSurahDur = rakah === 1 ? surah1Duration : surah2Duration;
      
      let surahDesc = `قراءة سورة ${currentSurah.nameAr} كاملة.`;
      if (mazhab === 'jafari') {
        surahDesc = `قراءة سورة ${currentSurah.nameAr} كاملة بعد البسملة وجوباً.`;
      }

      steps.push({
        id: `r${rakah}_surah`,
        nameAr: `سورة ${currentSurah.nameAr} (الركعة ${rakah})`,
        descriptionAr: surahDesc,
        type: 'surah',
        rakahNumber: rakah,
        suggestedDurationSeconds: currentSurahDur,
        arabicText: currentSurah.verses.map(v => v.text).join(' • '),
        audioCueType: 'chime'
      });

      // Qunoot in Rakah 2 (Before Ruku')
      if (rakah === 2) {
        if (isGeneralQunoot || (prayerId === 'fajr' && hasFajrQunootBeforeRuku)) {
          let qunootText = 'لَا إِلَٰهَ إِلَّا اللَّهُ الْحَلِيمُ الْكَرِيمُ، لَا إِلَٰهَ إِلَّا اللَّهُ الْعَلِيُّ الْعَظِيمُ، سُبْحَانَ اللَّهِ رَبِّ السَّمَاوَاتِ السَّبْعِ وَرَبِّ الْأَرَضِينَ السَّبْعِ وَمَا فِيهِنَّ وَمَا بَيْنَهُنَّ وَرَبِّ الْعَرْشِ الْعَظِيمِ، وَالْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ.';
          if (mazhab === 'maliki') {
            qunootText = 'اللَّهُمَّ إِنَّا نَسْتَعِينُكَ وَنَسْتَغْفِرُكَ وَنُؤْمِنُ بِكَ وَنَتَوَكَّلُ عَلَيْكَ وَنَخْنَعُ لَكَ وَنَخْلَعُ وَنَتْرُكُ مَنْ يَكْفُرُكَ...';
          }
          steps.push({
            id: `r2_qunoot`,
            nameAr: 'القنوت والدعاء (قبل الركوع)',
            descriptionAr: `رفع اليدين قبالة الوجه والتضرع بالدعاء (${mazhabInfo.qunootRuleAr}).`,
            type: 'qunoot',
            rakahNumber: 2,
            suggestedDurationSeconds: qunootDuration,
            arabicText: qunootText,
            audioCueType: 'bell',
            mazhabNote: mazhabInfo.qunootRuleAr
          });
        }
      }
    } else {
      // Rakah 3 and 4: Fatiha or Tasbihat
      if (mazhab === 'jafari' || mazhab === 'ismaili') {
        steps.push({
          id: `r${rakah}_tasbihat`,
          nameAr: `التسبيحات الأربع (الركعة ${rakah})`,
          descriptionAr: 'يستحب في الركعتين الأخيرتين التسبيحات الأربع (مرة أو 3 مرات) أو قراءة الفاتحة سرًا.',
          type: 'tasbihat',
          rakahNumber: rakah,
          suggestedDurationSeconds: tasbihatDuration,
          arabicText: 'سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَٰهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ (تكرر 3 مرات)',
          audioCueType: 'wood',
          mazhabNote: mazhabInfo.thirdFourthRakahAr
        });
      } else {
        steps.push({
          id: `r${rakah}_fatiha`,
          nameAr: `سورة الفاتحة سرًا (الركعة ${rakah})`,
          descriptionAr: `قراءة سورة الفاتحة سرًا في الركعة ${rakah}.`,
          type: 'fatiha',
          rakahNumber: rakah,
          suggestedDurationSeconds: fatihaDuration,
          arabicText: fatiha.verses.map(v => v.text).join(' • '),
          audioCueType: 'wood',
          mazhabNote: mazhabInfo.thirdFourthRakahAr
        });
      }
    }

    // 3. Ruku'
    let rukuText = 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ (3 مرات)';
    if (mazhab === 'hanafi' || mazhab === 'hanbali' || mazhab === 'shafii' || mazhab === 'maliki') {
      rukuText = 'سُبْحَانَ رَبِّيَ الْعَظِيمِ (3 مرات) أو سُبْحَانَكَ اللَّهُمَّ رَبَّنَا وَبِحَمْدِكَ اللَّهُمَّ اغْفِرْ لِي';
    }

    steps.push({
      id: `r${rakah}_ruku`,
      nameAr: `الركوع والتسبيح (الركعة ${rakah})`,
      descriptionAr: 'الانحناء للركوع مع وضع الكفين على الركبتين واستواء الظهر والطمأنينة في الذكر.',
      type: 'ruku',
      rakahNumber: rakah,
      suggestedDurationSeconds: rukuDuration,
      arabicText: rukuText,
      audioCueType: 'chime'
    });

    // 4. Qiyam / I'tidal from Ruku'
    let itidalText = 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ • رَبَّنَا وَلَكَ الْحَمْدُ';
    if (mazhab === 'jafari') {
      itidalText = 'سَمِعَ اللَّهُ لِمَنْ حَمِدَهُ • الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ';
    }

    steps.push({
      id: `r${rakah}_qiyam`,
      nameAr: `الرفع من الركوع والاعتدال (الركعة ${rakah})`,
      descriptionAr: 'الانتصاب قائمًا والطمأنينة الكاملة.',
      type: 'qiyam',
      rakahNumber: rakah,
      suggestedDurationSeconds: qiyamDuration,
      arabicText: itidalText,
      audioCueType: 'wood'
    });

    // Shafi'i Qunoot (After Ruku' in Fajr Rakah 2)
    if (rakah === 2 && prayerId === 'fajr' && hasFajrQunootAfterRuku) {
      steps.push({
        id: `r2_qunoot_shafii`,
        nameAr: 'دعاء القنوت (بعد الركوع)',
        descriptionAr: 'سنة مؤكدة في صلاة الصبح عند الشافعية بعد الرفع من الركوع مع رفع اليدين.',
        type: 'qunoot',
        rakahNumber: 2,
        suggestedDurationSeconds: qunootDuration,
        arabicText: 'اللَّهُمَّ اهْدِنِي فِيمَنْ هَدَيْتَ، وَعَافِنِي فِيمَنْ عَافَيْتَ، وَتَوَلَّنِي فِيمَنْ تَوَلَّيْتَ، وَبَارِكْ لِي فِيمَا أَعْطَيْتَ، وَقِنِي شَرَّ مَا قَضَيْتَ، فَإِنَّكَ تَقْضِي وَلَا يُقْضَىٰ عَلَيْكَ...',
        audioCueType: 'bell',
        mazhabNote: 'الشافعي: سنة مؤكدة بعد الركوع'
      });
    }

    // 5. Sujood 1
    let sujoodText = 'سُبْحَانَ رَبِّيَ الْأَعْلَىٰ وَبِحَمْدِهِ (3 مرات)';
    if (mazhab === 'hanafi' || mazhab === 'hanbali' || mazhab === 'shafii' || mazhab === 'maliki') {
      sujoodText = 'سُبْحَانَ رَبِّيَ الْأَعْلَى (3 مرات)';
    }

    steps.push({
      id: `r${rakah}_sujood1`,
      nameAr: `السجدة الأولى (الركعة ${rakah})`,
      descriptionAr: mazhab === 'jafari' ? 'السجود على الأرض أو ما أنبتت (كالتربة الحسينية) وذكر التسبيح.' : 'السجود على الأعضاء السبعة والتسبيح بطمأنينة.',
      type: 'sujood1',
      rakahNumber: rakah,
      suggestedDurationSeconds: sujoodDuration,
      arabicText: sujoodText,
      audioCueType: 'chime'
    });

    // 6. Julus between Sajdahs
    let julusText = 'رَبِّ اغْفِرْ لِي وَارْحَمْنِي / أَسْتَغْفِرُ اللَّهَ رَبِّي وَأَتُوبُ إِلَيْهِ';

    steps.push({
      id: `r${rakah}_julus`,
      nameAr: `الجلوس بين السجدتين (الركعة ${rakah})`,
      descriptionAr: 'الاستواء جالسًا باطمئنان بين السجدتين والاستغفار.',
      type: 'julus',
      rakahNumber: rakah,
      suggestedDurationSeconds: julusDuration,
      arabicText: julusText,
      audioCueType: 'wood'
    });

    // 7. Sujood 2
    steps.push({
      id: `r${rakah}_sujood2`,
      nameAr: `السجدة الثانية (الركعة ${rakah})`,
      descriptionAr: 'السجود الثاني والتسبيح بخشوع.',
      type: 'sujood2',
      rakahNumber: rakah,
      suggestedDurationSeconds: sujoodDuration,
      arabicText: sujoodText,
      audioCueType: 'chime'
    });

    // Middle Tashahhud (after Rakah 2 in 3/4 Rakah prayers)
    if (rakah === 2 && totalRakahs > 2) {
      steps.push({
        id: `r2_mid_tashahhud`,
        nameAr: 'التشهد الأول (الأوسط)',
        descriptionAr: `الجلوس للتشهد الأول: صيغة ${mazhabInfo.shortName}.`,
        type: 'tashahhud',
        rakahNumber: 2,
        suggestedDurationSeconds: tashahhudDuration,
        arabicText: mazhabInfo.tashahhudFormulaAr,
        audioCueType: 'wood',
        mazhabNote: `${mazhabInfo.shortName}: التشهد الأوسط`
      });
    }

    // Final Tashahhud and Salam (at the last Rakah)
    if (rakah === totalRakahs) {
      steps.push({
        id: `final_tashahhud`,
        nameAr: 'التشهد الأخير والصلاة على النبي وآله',
        descriptionAr: `الجلوس للتشهد الأخير حسب صيغة ${mazhabInfo.nameAr}.`,
        type: 'tashahhud',
        rakahNumber: rakah,
        suggestedDurationSeconds: tashahhudDuration + 3,
        arabicText: mazhabInfo.tashahhudFormulaAr,
        audioCueType: 'wood',
        mazhabNote: mazhabInfo.tashahhudFormulaAr
      });

      steps.push({
        id: `final_salam`,
        nameAr: 'التسليم وإنهاء الصلاة',
        descriptionAr: `التسليم: ${mazhabInfo.salamFormulaAr}`,
        type: 'salam',
        rakahNumber: rakah,
        suggestedDurationSeconds: salamDuration,
        arabicText: mazhabInfo.salamFormulaAr,
        audioCueType: 'bell',
        mazhabNote: `${mazhabInfo.shortName}: ${mazhabInfo.salamFormulaAr}`
      });
    }
  }

  return steps;
}
