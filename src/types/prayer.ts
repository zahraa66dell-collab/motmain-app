export type MazhabType = 
  | 'hanafi'    // المذهب الحنفي
  | 'maliki'    // المذهب المالكي
  | 'shafii'    // المذهب الشافعي
  | 'hanbali'   // المذهب الحنبلي
  | 'jafari'    // المذهب الجعفري
  | 'zaydi'     // المذهب الزيدي
  | 'ismaili'   // المذهب الإسماعيلي
  | 'ibadi';    // المذهب الإباضي

export interface MazhabDetails {
  id: MazhabType;
  nameAr: string;
  shortName: string;
  imamName: string;
  category: 'سنية' | 'شيعية' | 'إباضية';
  descriptionAr: string;
  handPosture: 'sadl' | 'qabd_chest' | 'qabd_navel';
  handPostureAr: string;
  basmalahRuleAr: string;
  ameenRuleAr: string;
  qunootRuleAr: string;
  tashahhudFormulaAr: string;
  salamFormulaAr: string;
  thirdFourthRakahAr: string;
  prayerTimesNoteAr: string;
  calculationMethod: string;
  asrMethod: 'standard' | 'hanafi';
}

export type SunniCalculationMethod = 
  | 'MWL' // Muslim World League
  | 'MAKKAH' // Umm Al-Qura University, Makkah
  | 'EGYPT' // Egyptian General Authority
  | 'ISNA' // Islamic Society of North America
  | 'KARACHI' // University of Islamic Sciences, Karachi
  | 'DUBAI' // Dubai Islamic Affairs
  | 'KUWAIT' // Kuwait Ministry of Awqaf
  | 'QATAR'; // Qatar Ministry of Awqaf

export type JafariCalculationMethod = 
  | 'TEHRAN' // Institute of Geophysics, University of Tehran
  | 'LEVA' // Qum Research Center
  | 'SISTANI'; // Shia Ithna-Ashari (Grand Ayatollah Sistani standard)

export type AsrJuristicMethod = 'standard' | 'hanafi';

export interface LocationData {
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  timezone: string;
  isCustom?: boolean;
}

export interface PrayerTimeItem {
  id: 'fajr' | 'sunrise' | 'dhuhr' | 'asr' | 'sunset' | 'maghrib' | 'isha' | 'midnight';
  nameAr: string;
  time: Date;
  formattedTime: string;
  isNext: boolean;
  isCurrent: boolean;
  iconName: string;
  descriptionAr?: string;
  isFadilah?: boolean;
}

export interface PrayerTimesResult {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  sunset?: Date;
  maghrib: Date;
  isha: Date;
  midnight?: Date;
  nextPrayer: {
    id: string;
    nameAr: string;
    time: Date;
    remainingSeconds: number;
  } | null;
  currentPrayer: {
    id: string;
    nameAr: string;
    time: Date;
  } | null;
  items: PrayerTimeItem[];
}

export interface QuranAyah {
  number: number;
  text: string;
  translation?: string;
}

export interface SurahItem {
  id: number;
  nameAr: string;
  englishName: string;
  versesCount: number;
  revelationType: 'مكية' | 'مدنية';
  verses: QuranAyah[];
  recommendedFor: ('fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' | 'nafilah')[];
  estimatedWords: number;
}

export type RecitationPace = 'slow' | 'medium';

export interface PrayerStep {
  id: string;
  nameAr: string;
  descriptionAr: string;
  type: 'takbir' | 'istiftah' | 'fatiha' | 'surah' | 'ruku' | 'qiyam' | 'qunoot' | 'sujood1' | 'julus' | 'sujood2' | 'tashahhud' | 'tasbihat' | 'salam';
  rakahNumber: number;
  suggestedDurationSeconds: number;
  arabicText?: string;
  transliteration?: string;
  meaningAr?: string;
  audioCueType?: 'bell' | 'wood' | 'chime';
  mazhabNote?: string;
}

export interface PrayerStructure {
  id: 'fajr' | 'dhuhr' | 'asr' | 'maghrib' | 'isha' | 'qiyam' | 'shaf_witr';
  nameAr: string;
  rakahsCount: number;
  recommendedSurahs: number[];
  descriptionAr: string;
  steps: (mazhab: MazhabType, surah1Id: number, surah2Id: number, pace: RecitationPace) => PrayerStep[];
}

export interface AthkarItem {
  id: string;
  title: string;
  text: string;
  repetition: number;
  reward?: string;
  category: 'post_prayer_hanafi' | 'post_prayer_maliki' | 'post_prayer_shafii' | 'post_prayer_hanbali' | 'post_prayer_jafari' | 'post_prayer_zaydi' | 'post_prayer_ismaili' | 'post_prayer_ibadi' | 'tasbih_zahra' | 'morning' | 'evening' | 'general';
  reference?: string;
  mazhab?: MazhabType;
}

export interface AppSettings {
  mazhab: MazhabType;
  sunniMethod: SunniCalculationMethod;
  jafariMethod: JafariCalculationMethod;
  asrMethod: AsrJuristicMethod;
  adhanAudio: 'makkah' | 'madinah' | 'quds' | 'abdulbasit' | 'gentle_chime' | 'silent';
  notificationsEnabled: boolean;
  prayerReminderMinutes: number;
  vibrateOnStep: boolean;
  soundOnStep: boolean;
  defaultPace: RecitationPace;
  autoAdvanceSteps: boolean;
}

export type DonationCategoryType = 
  | 'all'
  | 'sadaqah'
  | 'app_support'
  | 'orphan_care'
  | 'mosque_care'
  | 'zakat_khums'
  | 'general';

export interface BankAccount {
  id: string;
  bankName: string;
  accountHolder: string;
  iban: string;
  accountNumber?: string;
  swiftCode?: string;
  currency: string;
  country: string;
  category: DonationCategoryType;
  purposeTitleAr: string;
  notesAr?: string;
  digitalWalletType?: 'instapay' | 'stcpay' | 'vodafone_cash' | 'zain_cash' | 'cliq' | 'paypal' | 'other' | 'none';
  digitalWalletHandle?: string;
  isFeatured?: boolean;
  isActive: boolean;
  createdAt: number;
}

export type DonationScope = 'local_iraq' | 'international';

export type PaymentMethodType = 
  | 'zain_cash' 
  | 'qi_card' 
  | 'western_union' 
  | 'visa_mastercard' 
  | 'usdt_trc20' 
  | 'usdt_erc20' 
  | 'bank_transfer'
  | 'other';

export interface DonationChannel {
  id: string;
  type: PaymentMethodType;
  scope: DonationScope;
  titleAr: string;
  providerName: string;
  accountNumber: string; // Phone for ZainCash, Card number for QiCard, Wallet for USDT, IBAN for bank
  accountHolder: string;
  secondaryInfo?: string; // e.g. SWIFT, City/Country, Network name
  country: string;
  city?: string;
  currency: string;
  instructionsAr?: string;
  qrCodeUrl?: string;
  notesAr?: string;
  isActive: boolean;
  isFeatured?: boolean;
  order: number;
}

export interface DonationTransferNotice {
  id: string;
  accountId?: string;
  bankName: string;
  paymentMethod?: string;
  donorName?: string;
  amount?: number;
  currency: string;
  referenceNumber?: string;
  date: string;
  note?: string;
  receiptImageUrl?: string;
  status?: 'pending' | 'verified' | 'rejected';
  timestamp: number;
}

