import { BankAccount, DonationCategoryType, DonationChannel } from '../types/prayer';

export const DONATION_CATEGORIES: { id: DonationCategoryType; nameAr: string; iconName: string; description: string }[] = [
  {
    id: 'all',
    nameAr: 'جميع الحسابات',
    iconName: 'LayoutGrid',
    description: 'عرض كافة الحسابات البنكية المتاحة للتبرع'
  },
  {
    id: 'sadaqah',
    nameAr: 'صدقة جارية',
    iconName: 'Heart',
    description: 'مشاريع الأوقاف والصدقات الجارية المستمرة'
  },
  {
    id: 'app_support',
    nameAr: 'دعم التطبيق والخدمة',
    iconName: 'Sparkles',
    description: 'تغطية تكاليف الخوادم وتطوير ونشر التطبيق مجاناً'
  },
  {
    id: 'orphan_care',
    nameAr: 'كفالة الأيتام والأسر',
    iconName: 'Users',
    description: 'مساعدة الأسر المتعففة وكفالة الأيتام'
  },
  {
    id: 'mosque_care',
    nameAr: 'عمارة المساجد والمصاحف',
    iconName: 'Building2',
    description: 'طباعة وتوزيع المصاحف وصيانة بيوت الله'
  },
  {
    id: 'zakat_khums',
    nameAr: 'الزكاة وسهم الإمام',
    iconName: 'Coins',
    description: 'حسابات مخصصة لإخراج الزكاة الواجبة وسهم الإمام/الخمس'
  },
  {
    id: 'general',
    nameAr: 'حسابات بنكية عامة',
    iconName: 'CreditCard',
    description: 'حسابات بنكية ومحافظ رقمية لاستقبال التبرعات المباشرة'
  }
];

export const POPULAR_CURRENCIES = [
  { code: 'SAR', nameAr: 'ريال سعودي (SAR)', symbol: 'ر.س' },
  { code: 'AED', nameAr: 'درهم إماراتي (AED)', symbol: 'د.إ' },
  { code: 'KWD', nameAr: 'دينار كويتي (KWD)', symbol: 'د.ك' },
  { code: 'QAR', nameAr: 'ريال قطري (QAR)', symbol: 'ر.ق' },
  { code: 'BHD', nameAr: 'دينار بحريني (BHD)', symbol: 'د.ب' },
  { code: 'OMR', nameAr: 'ريال عماني (OMR)', symbol: 'ر.ع' },
  { code: 'EGP', nameAr: 'جنيه مصري (EGP)', symbol: 'ج.م' },
  { code: 'IQD', nameAr: 'دينار عراقي (IQD)', symbol: 'د.ع' },
  { code: 'JOD', nameAr: 'دينار أردني (JOD)', symbol: 'د.أ' },
  { code: 'USD', nameAr: 'دولار أمريكي (USD)', symbol: '$' },
  { code: 'EUR', nameAr: 'يورو أوروبي (EUR)', symbol: '€' },
  { code: 'GBP', nameAr: 'جنيه إسترليني (GBP)', symbol: '£' },
  { code: 'TRY', nameAr: 'ليرة تركية (TRY)', symbol: '₺' },
  { code: 'DZD', nameAr: 'دينار جزائري (DZD)', symbol: 'د.ج' },
  { code: 'MAD', nameAr: 'درهم مغربي (MAD)', symbol: 'د.م' }
];

export const INITIAL_BANK_ACCOUNTS: BankAccount[] = [
  {
    id: 'acc-app-support-1',
    bankName: 'مصرف الراجحي / Al Rajhi Bank',
    accountHolder: 'مشروع تطبيق مطمئن - صدقة جارية',
    iban: 'SA0380000456608010123456',
    accountNumber: '456608010123456',
    swiftCode: 'RJHISARI',
    currency: 'SAR',
    country: 'المملكة العربية السعودية',
    category: 'app_support',
    purposeTitleAr: 'دعم استضافة وتطوير تطبيق مطمئن',
    notesAr: 'تحويل مباشر لدعم استمرار السيرفرات والتطوير الخيري المجاني لوجه الله تعالى.',
    digitalWalletType: 'stcpay',
    digitalWalletHandle: '0500123456',
    isFeatured: true,
    isActive: true,
    createdAt: Date.now() - 10000000
  },
  {
    id: 'acc-sadaqah-2',
    bankName: 'البنك الأهلي السعودي / SNB',
    accountHolder: 'صندوق الصدقات الجارية والمصاحف',
    iban: 'SA7210000001234567890123',
    accountNumber: '1234567890123',
    swiftCode: 'NCBKSARI',
    currency: 'SAR',
    country: 'المملكة العربية السعودية',
    category: 'sadaqah',
    purposeTitleAr: 'وقف القرآن الكريم والصدقة الجارية',
    notesAr: 'مخصص لطباعة وتوزيع المصاحف وسقيا الماء وبناء المساجد.',
    digitalWalletType: 'none',
    isFeatured: false,
    isActive: true,
    createdAt: Date.now() - 9000000
  },
  {
    id: 'acc-instapay-egypt-3',
    bankName: 'البنك الأهلي المصري / NBE - InstaPay',
    accountHolder: 'صندوق رعاية الأيتام والتعفف',
    iban: 'EG380002000156789012345678901',
    accountNumber: '156789012345678',
    swiftCode: 'NBEGEGCX',
    currency: 'EGP',
    country: 'جمهورية مصر العربية',
    category: 'orphan_care',
    purposeTitleAr: 'كفالة الأيتام وإطعام الطعام',
    notesAr: 'يمكن التحويل الفوري عبر شبكة المدفوعات اللحظية إنستاباي InstaPay.',
    digitalWalletType: 'instapay',
    digitalWalletHandle: 'sadaqah@instapay',
    isFeatured: false,
    isActive: true,
    createdAt: Date.now() - 8000000
  },
  {
    id: 'acc-international-usd-4',
    bankName: 'Emirates NBD / بنك الإمارات دبي الوطني',
    accountHolder: 'Motmaen Islamic Endowment Trust',
    iban: 'AE230260001001234567890',
    accountNumber: '1001234567890',
    swiftCode: 'EBILAEAD',
    currency: 'USD',
    country: 'الإمارات العربية المتحدة',
    category: 'general',
    purposeTitleAr: 'حساب التبرعات الدولية (دولار / يورو)',
    notesAr: 'يستقبل التحويلات البنكية الدولية والسويفت من مختلف دول العالم.',
    digitalWalletType: 'paypal',
    digitalWalletHandle: 'donate@motmaen-app.org',
    isFeatured: false,
    isActive: true,
    createdAt: Date.now() - 7000000
  }
];

export const SADAQAH_VIRTUES = [
  {
    text: 'مَّثَلُ الَّذِينَ يُنفِقُونَ أَمْوَالَهُمْ فِي سَبِيلِ اللَّهِ كَمَثَلِ حَبَّةٍ أَنبَتَتْ سَبْعَ سَنَابِلَ فِي كُلِّ سُنبُلَةٍ مِّائَةُ حَبَّةٍ ۗ وَاللَّهُ يُضَاعِفُ لِمَن يَشَاءُ',
    source: 'سورة البقرة: الآية 261'
  },
  {
    text: 'إِذَا مَاتَ ابْنُ آدَمَ انْقَطَعَ عَنْهُ عَمَلُهُ إِلَّا مِنْ ثَلَاثٍ: صَدَقَةٍ جَارِيَةٍ، أَوْ عِلْمٍ يُنْتَفَعُ بِهِ، أَوْ وَلَدٍ صَالِحٍ يَدْعُو لَهُ',
    source: 'صحيح مسلم'
  },
  {
    text: 'مَا نَقَصَتْ صَدَقَةٌ مِنْ مَالٍ، وَمَا زَادَ اللَّهُ عَبْدًا بِعَفْوٍ إِلَّا عِزًّا، وَمَا تَوَاضَعَ أَحَدٌ لِلَّهِ إِلَّا رَفَعَهُ اللَّهُ',
    source: 'صحيح مسلم'
  },
  {
    text: 'الصَّدَقَةُ تُطْفِئُ الخَطِيئَةَ كَمَا يُطْفِئُ المَاءُ النَّارَ، وَتَدْفَعُ مِيتَةَ السُّوءِ',
    source: 'سنن الترمذي'
  },
  {
    text: 'دَاوُوا مَرْضَاكُمْ بِالصَّدَقَةِ، وَحَصِّنُوا أَمْوَالَكُمْ بِالزَّكَاةِ',
    source: 'الأثر المأثور'
  }
];

export function formatIBAN(iban: string): string {
  const clean = iban.replace(/\s+/g, '').toUpperCase();
  return clean.match(/.{1,4}/g)?.join(' ') || clean;
}

export function generateShareText(account: BankAccount): string {
  let text = `🌙 *بيانات التبرع والتحويل البنكي*\n`;
  text += `📌 *الغرض:* ${account.purposeTitleAr}\n`;
  text += `🏦 *البنك:* ${account.bankName}\n`;
  text += `👤 *المستفيد:* ${account.accountHolder}\n`;
  text += `💳 *رقم الآيبان (IBAN):*\n${formatIBAN(account.iban)}\n`;
  
  if (account.accountNumber) {
    text += `🔢 *رقم الحساب:* ${account.accountNumber}\n`;
  }
  if (account.swiftCode) {
    text += `🌐 *رمز السويفت (SWIFT):* ${account.swiftCode}\n`;
  }
  if (account.digitalWalletHandle && account.digitalWalletType && account.digitalWalletType !== 'none') {
    text += `📱 *المحفظة / الحساب السريع (${account.digitalWalletType}):* ${account.digitalWalletHandle}\n`;
  }
  if (account.country) {
    text += `📍 *الدولة:* ${account.country}\n`;
  }
  if (account.currency) {
    text += `💰 *العملة:* ${account.currency}\n`;
  }
  if (account.notesAr) {
    text += `ℹ️ *ملاحظات:* ${account.notesAr}\n`;
  }
  text += `\nجزاكم الله خيراً وتقبل الله طاعتكم وصدقاتكم 🤲`;
  return text;
}

export const DEFAULT_DONATION_CHANNELS: DonationChannel[] = [
  // 1. زين كاش (العراق)
  {
    id: 'chan-zaincash-iq',
    type: 'zain_cash',
    scope: 'local_iraq',
    titleAr: 'محفظة زين كاش (ZainCash)',
    providerName: 'زين كاش العراق',
    accountNumber: '07801234567',
    accountHolder: 'مشروع تطبيق مطمئن - صدقة جارية',
    secondaryInfo: 'محفظة رقمية معتمدة للدفع الفوري داخل العراق',
    country: 'العراق',
    city: 'بغداد والمحافظات',
    currency: 'IQD',
    instructionsAr: 'افتح تطبيق زين كاش > اختر (تحويل أموال) > أدخل رقم المحفظة أو امسح الباركود، ثم ارفع صورة الوصل للتأكيد.',
    notesAr: 'يتم التحويل بالدينار العراقي مباشرة وبدون تأخير.',
    isActive: true,
    isFeatured: true,
    order: 1
  },
  // 2. كي كارت (العراق)
  {
    id: 'chan-qicard-iq',
    type: 'qi_card',
    scope: 'local_iraq',
    titleAr: 'بطاقة كي كارت (Qi Card / مصرف الرافدين)',
    providerName: 'كي كارت Qi Services',
    accountNumber: '9876 5432 1098 7654',
    accountHolder: 'صندوق الصدقات - مشروع مطمئن',
    secondaryInfo: 'حساب بطاقة كي كارت وماستركارد مصرف الرافدين والرشيد',
    country: 'العراق',
    currency: 'IQD',
    instructionsAr: 'يمكن التحويل عبر تطبيق خدمات كي (Qi Services) أو من أي منفذ كشك صرافة كي كارت معتمد داخل العراق.',
    notesAr: 'تحويل مباشر من بطاقة إلى بطاقة.',
    isActive: true,
    isFeatured: true,
    order: 2
  },
  // 3. Western Union (دولي)
  {
    id: 'chan-western-union',
    type: 'western_union',
    scope: 'international',
    titleAr: 'حوالة ويسترن يونيون (Western Union)',
    providerName: 'Western Union International',
    accountNumber: '+964 780 123 4567',
    accountHolder: 'AHMED ALI HASSAN (أحمد علي حسن)',
    secondaryInfo: 'الدولة: Iraq / المدينة: Baghdad',
    country: 'العراق (Iraq)',
    city: 'بغداد (Baghdad)',
    currency: 'USD',
    instructionsAr: 'يرجى إرسال الحوالة باسم المستلم الموضح، ثم رفع صورة إيصال الحوالة مع رقم التحويل السري (MTCN) المكون من 10 أرقام.',
    notesAr: 'تصل من أي وكيل ويسترن يونيون حول العالم أو عبر الموقع الإلكتروني/التطبيق.',
    isActive: true,
    isFeatured: true,
    order: 3
  },
  // 4. Visa & MasterCard / تحويل بنكي دولي (IBAN & SWIFT)
  {
    id: 'chan-visa-mastercard',
    type: 'visa_mastercard',
    scope: 'international',
    titleAr: 'بطاقات فيزا / ماستركارد والتحويل البنكي الدولي',
    providerName: 'مصرف بغداد الدولي / Bank of Baghdad',
    accountNumber: 'IQ45BABI0000001234567890123',
    accountHolder: 'Motmaen Islamic Trust',
    secondaryInfo: 'كود السويفت: BABIIQBA',
    country: 'العراق / دولي',
    currency: 'USD',
    instructionsAr: 'تحويل بنكي دولي مباشر وسريع يقبل بطاقات الائتمان وحوالات الآيبان والسويفت من كافة أنحاء العالم.',
    notesAr: 'الآيبان الدولي المعتمد لاستقبال الحوالات الخارجية بالدولار واليورو.',
    isActive: true,
    isFeatured: true,
    order: 4
  },
  // 5. USDT TRC-20
  {
    id: 'chan-usdt-trc20',
    type: 'usdt_trc20',
    scope: 'international',
    titleAr: 'عملة رقمية USDT (شبكة TRC-20 Tron)',
    providerName: 'Tether USDT (TRC-20)',
    accountNumber: 'TYDddkWfKqM86gL98gCqm95fLqQ72XqABC',
    accountHolder: 'Motmaen Crypto Donation Fund',
    secondaryInfo: 'شبكة TRC-20 (Tron Network) - رسوم تحويل منخفضة وسريعة',
    country: 'عالمي (Global)',
    currency: 'USDT',
    instructionsAr: 'يرجى إرسال عملة USDT عبر شبكة TRC-20 حصراً. التحويل على أي شبكة أخرى قد يؤدي إلى فقدان الرصيد.',
    notesAr: 'يمكن التحويل عبر منصات باينانس Binance أو بايبيت Bybit أو محافظ Trust Wallet و TronLink.',
    isActive: true,
    isFeatured: true,
    order: 5
  },
  // 6. USDT ERC-20
  {
    id: 'chan-usdt-erc20',
    type: 'usdt_erc20',
    scope: 'international',
    titleAr: 'عملة رقمية USDT (شبكة ERC-20 Ethereum)',
    providerName: 'Tether USDT (ERC-20)',
    accountNumber: '0x71C836642F4A41300d56ABC844DA750058b849A2',
    accountHolder: 'Motmaen Crypto Donation Fund',
    secondaryInfo: 'شبكة ERC-20 (Ethereum Network)',
    country: 'عالمي (Global)',
    currency: 'USDT',
    instructionsAr: 'يرجى التأكد من اختيار شبكة Ethereum (ERC-20) في محفظتك قبل إرسال الرصيد.',
    notesAr: 'شبكة الإيثيريوم المعتمدة عالمياً.',
    isActive: true,
    isFeatured: false,
    order: 6
  }
];

export function generateChannelShareText(channel: DonationChannel): string {
  let text = `🌙 *بيانات التبرع - ${channel.titleAr}*\n`;
  text += `📌 *الجهة / الوسيلة:* ${channel.providerName}\n`;
  text += `👤 *المستفيد:* ${channel.accountHolder}\n`;
  text += `🔢 *الرقم / العنوان:*\n${channel.accountNumber}\n`;

  if (channel.secondaryInfo) {
    text += `🌐 *معلومات إضافية:* ${channel.secondaryInfo}\n`;
  }
  if (channel.currency) {
    text += `💰 *العملة المقبولة:* ${channel.currency}\n`;
  }
  if (channel.country) {
    text += `📍 *الدولة / النطاق:* ${channel.country}\n`;
  }
  if (channel.instructionsAr) {
    text += `📋 *طريقة التحويل:* ${channel.instructionsAr}\n`;
  }
  text += `\nجزاكم الله خيراً وتقبل الله طاعتكم وصدقاتكم 🤲`;
  return text;
}
