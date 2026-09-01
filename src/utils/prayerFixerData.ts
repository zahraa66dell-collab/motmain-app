import { MazhabType } from '../types/prayer';

export interface PrayerIssueRuling {
  id: string;
  title: string;
  category: 'doubt_rakahs' | 'forgot_element' | 'extra_element' | 'general';
  description: string;
  jafariRuling: {
    solution: string;
    details: string;
    requiresSahwSujud: boolean;
    requiresIhtiyatPrayer: boolean;
    ihtiyatType?: string;
  };
  sunniRuling: {
    solution: string;
    details: string;
    requiresSahwSujud: boolean;
    sahwSujudTiming: 'before_salam' | 'after_salam';
  };
}

export const PRAYER_ISSUES: PrayerIssueRuling[] = [
  {
    id: 'doubt_3_4',
    title: 'الشك بين الركعة الثالثة والرابعة في الصلاة الرباعية',
    category: 'doubt_rakahs',
    description: 'إذا شك المصلي وهو في الصلاة الرباعية (الظهر، العصر، العشاء) هل هو في الركعة الثالثة أم الرابعة.',
    jafariRuling: {
      solution: 'يبني على الرابعة ويتم صلاته، ثم يصلي صلاة الاحتياط ركعة واحدة قائمًا أو ركعتين جالسًا.',
      details: 'بعد التسليم فوراً وبدون استدبار القبلة أو التكلم، يكبر بنية صلاة الاحتياط ويقرأ الفاتحة إخفاتا ويسجد سجدتين ويتشهد ويسلم.',
      requiresSahwSujud: false,
      requiresIhtiyatPrayer: true,
      ihtiyatType: 'ركعة واحدة قائماً أو ركعتان جالساً'
    },
    sunniRuling: {
      solution: 'يبني على اليقين وهو الأقل (الثالثة) ويأتي برابعة، أو يبني على غلبة الظن ثم يسجد للسهو.',
      details: 'عند الشافعية والحنابلة يبني على الأقل ويتم ثم يسجد للسهو قبل السلام. وعند الحنفية والمالكية إذا غلب على ظنه شيء بنى عليه وسجد بعد السلام أو قبله.',
      requiresSahwSujud: true,
      sahwSujudTiming: 'before_salam'
    }
  },
  {
    id: 'doubt_2_3',
    title: 'الشك بين الركعة الثانية والثالثة بعد الدخول في السجدة الثانية',
    category: 'doubt_rakahs',
    description: 'إذا شك المصلي بعد إكمال السجدتين هل هذه الركعة هي الثانية أم الثالثة.',
    jafariRuling: {
      solution: 'يبني على الثالثة ويأتي برابعة ويكمل صلاته، ثم يصلي صلاة الاحتياط ركعة واحدة قائمًا بعد التسليم.',
      details: 'يشترط لصحة هذا الشك أن يكون بعد إكمال السجدة الثانية من الركعة الحالية.',
      requiresSahwSujud: false,
      requiresIhtiyatPrayer: true,
      ihtiyatType: 'ركعة واحدة قائماً'
    },
    sunniRuling: {
      solution: 'يبني على الأقل (الثانية) ويجلس للتشهد الأوسط ثم يكمل الثالثة والرابعة ويسجد للسهو.',
      details: 'يسجد سجدتي السهو قبل السلام أو بعده حسب المذهب المتبع.',
      requiresSahwSujud: true,
      sahwSujudTiming: 'before_salam'
    }
  },
  {
    id: 'forgot_one_sujud',
    title: 'نسيان سجدة واحدة وتذكرها بعد الدخول في الركعة التالية',
    category: 'forgot_element',
    description: 'إذا نسي سجدة واحدة من ركعة ولم يتذكر حتى ركع في الركعة التي تليها.',
    jafariRuling: {
      solution: 'يستمر في صلاته ولا يرجع، وبعد الفراغ من الصلاة يقضي السجدة المنسية ويسجد سجدتي السهو.',
      details: 'بعد التسليم ينوي قضاء السجدة المنسية ويسجدها، ثم يستحب/يجب الإتيان بسجدتي السهو.',
      requiresSahwSujud: true,
      requiresIhtiyatPrayer: false
    },
    sunniRuling: {
      solution: 'تُلغى الركعة التي نسي منها السجدة وتقوم الركعة التالية مقامها، ثم يأتي بركعة إضافية ويسجد للسهو.',
      details: 'لأن السجود ركن لا يسقط بالسهو ويجب تداركه أو جبر الركعة بركعة كاملة.',
      requiresSahwSujud: true,
      sahwSujudTiming: 'after_salam'
    }
  },
  {
    id: 'forgot_tashahhud_first',
    title: 'نسيان التشهد الأول والقيام للركعة الثالثة',
    category: 'forgot_element',
    description: 'إذا نسي التشهد الأوسط ونهض قائماً للركعة الثالثة.',
    jafariRuling: {
      solution: 'إذا تذكر قبل الركوع جلس وتشهد وقام. وإن تذكر بعد الدخول في الركوع مضى في صلاته وقضى التشهد بعد الصلاة وسجد سجدتي السهو.',
      details: 'قضاء التشهد يكون بعد التسليم مباشرة بقول صيغة التشهد، ثم يسجد سجدتي السهو لترك التشهد سهواً.',
      requiresSahwSujud: true,
      requiresIhtiyatPrayer: false
    },
    sunniRuling: {
      solution: 'إذا استتم قائماً لا يرجع، ويمضي في صلاته ويسجد للسهو سجدتين قبل السلام.',
      details: 'كما في حديث عبد الله بن بحينة أن النبي ﷺ قام في الركعتين فسبحوا فمضى وسجد سجدتين قبل أن يسلم.',
      requiresSahwSujud: true,
      sahwSujudTiming: 'before_salam'
    }
  },
  {
    id: 'doubt_fatiha_in_ruku',
    title: 'الشك في قراءة الفاتحة بعد الهويّ إلى الركوع',
    category: 'doubt_rakahs',
    description: 'إذا ركع المصلي ثم شك: هل قرأت سورة الفاتحة أم لا؟',
    jafariRuling: {
      solution: 'قاعدة التجاوز: لا يعتني بشكه ويمضي في صلاته وصلاته صحيحة تامة.',
      details: 'لأنه تجاوز محل القراءة ودخل في ركن الركوع، والشك بعد تجاوز المحل ملغى شرعاً.',
      requiresSahwSujud: false,
      requiresIhtiyatPrayer: false
    },
    sunniRuling: {
      solution: 'إذا كان مجرد وسواس لا يلتفت إليه. وإن كان شكاً حقيقياً غير مستنكح، يعود للقيام ليقرأ الفاتحة ثم يركع ما لم يطل، ويسجد للسهو.',
      details: 'لأن الفاتحة ركن عند جمهور العلماء لا تسقط بحال، ما لم يكن مأموماً.',
      requiresSahwSujud: true,
      sahwSujudTiming: 'after_salam'
    }
  },
  {
    id: 'extra_rakah_standing',
    title: 'القيام لركعة زائدة (مثلاً القيام لخامسة في الظهر)',
    category: 'extra_element',
    description: 'إذا قام المصلي لركعة زائدة عن العدد المفروض سهواً.',
    jafariRuling: {
      solution: 'متى ما تذكر قبل أن يركع جلس فوراً وتشهد وسلم، وسجد سجدتي السهو للقيام الزائد.',
      details: 'إن ركع فيها بطلت الصلاة إذا كانت فريضة، أما قبل الركوع فيهدم القيام ويجلس ويسلم ويسجد للسهو.',
      requiresSahwSujud: true,
      requiresIhtiyatPrayer: false
    },
    sunniRuling: {
      solution: 'يجلس فور تذكره ولو في الركوع أو بعده، ويتشهد ويسجد للسهو ثم يسلم.',
      details: 'يسجد للسهو بعد السلام عند الحنفية والمالكية أو قبله عند الشافعية والحنابلة.',
      requiresSahwSujud: true,
      sahwSujudTiming: 'after_salam'
    }
  }
];

export const SAHW_SUJUD_HOWTO = {
  jafari: {
    title: 'كيفية سجدتي السهو (المذهب الجعفري)',
    steps: [
      'تكونان بعد التسليم من الصلاة مباشرة دون استدبار القبلة أو الكلام.',
      'ينوي: أسجد سجدتي السهو قربة إلى الله تعالى.',
      'يسجد على ما يصح السجود عليه ويقول: «بِسْمِ اللَّهِ وَبِاللَّهِ، السَّلَامُ عَلَيْكَ أَيُّهَا النَّبِيُّ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ» (أو: بِسْمِ اللَّهِ وَبِاللَّهِ وَصَلَّى اللَّهُ عَلَى مُحَمَّدٍ وَآلِ مُحَمَّدٍ).',
      'يرفع رأسه ويجلس مطمئناً.',
      'يسجد السجدة الثانية ويقول نفس الذكر.',
      'يرفع رأسه ويجلس ويتشهد ويسلم: «السلام عليكم ورحمة الله وبركاته».'
    ]
  },
  sunni: {
    title: 'كيفية سجود السهو (المذهب السني)',
    steps: [
      'سجدتان كسجدات الصلاة يكبر فيهما عند الخفض والرفع.',
      'يسبح فيهما بما يسبح في صلب الصلاة: «سُبْحَانَ رَبِّيَ الْأَعْلَىٰ» (3 مرات).',
      'يجلس بينهما مطمئناً ويقول: «رَبِّ اغْفِرْ لِي».',
      'إذا كان قبل السلام: يسجد السجدتين بعد الفراغ من التشهد والدعاء ثم يسلم.',
      'إذا كان بعد السلام: يسجد السجدتين بعد أن يسلم ثم يسلم تسليمتين بعدها.'
    ]
  }
};
