import {
  Coordinates,
  CalculationMethod,
  PrayerTimes,
  Madhab,
  Qibla
} from 'adhan';
import {
  AppSettings,
  LocationData,
  PrayerTimeItem,
  PrayerTimesResult
} from '../types/prayer';
import { getMazhabInfo } from './mazhabData';

export const POPULAR_CITIES: LocationData[] = [
  { city: 'مكة المكرمة', country: 'السعودية', latitude: 21.4225, longitude: 39.8262, timezone: 'Asia/Riyadh' },
  { city: 'المدينة المنورة', country: 'السعودية', latitude: 24.4672, longitude: 39.6111, timezone: 'Asia/Riyadh' },
  { city: 'النجف الأشرف', country: 'العراق', latitude: 31.9961, longitude: 44.3308, timezone: 'Asia/Baghdad' },
  { city: 'كربلاء المقدسة', country: 'العراق', latitude: 32.6160, longitude: 44.0249, timezone: 'Asia/Baghdad' },
  { city: 'بغداد', country: 'العراق', latitude: 33.3152, longitude: 44.3661, timezone: 'Asia/Baghdad' },
  { city: 'القدس الشريف', country: 'فلسطين', latitude: 31.7683, longitude: 35.2137, timezone: 'Asia/Jerusalem' },
  { city: 'القاهرة', country: 'مصر', latitude: 30.0444, longitude: 31.2357, timezone: 'Africa/Cairo' },
  { city: 'الرياض', country: 'السعودية', latitude: 24.7136, longitude: 46.6753, timezone: 'Asia/Riyadh' },
  { city: 'مسقط', country: 'عُمان', latitude: 23.5880, longitude: 58.3829, timezone: 'Asia/Muscat' },
  { city: 'صنعاء', country: 'اليمن', latitude: 15.3694, longitude: 44.1910, timezone: 'Asia/Aden' },
  { city: 'دمشق', country: 'سوريا', latitude: 33.5138, longitude: 36.2765, timezone: 'Asia/Damascus' },
  { city: 'بيروت', country: 'لبنان', latitude: 33.8938, longitude: 35.5018, timezone: 'Asia/Beirut' },
  { city: 'عمّان', country: 'الأردن', latitude: 31.9454, longitude: 35.9284, timezone: 'Asia/Amman' },
  { city: 'الكويت', country: 'الكويت', latitude: 29.3759, longitude: 47.9774, timezone: 'Asia/Kuwait' },
  { city: 'الدوحة', country: 'قطر', latitude: 25.2854, longitude: 51.5310, timezone: 'Asia/Qatar' },
  { city: 'المنامة', country: 'البحرين', latitude: 26.2285, longitude: 50.5860, timezone: 'Asia/Bahrain' },
  { city: 'دبي', country: 'الإمارات', latitude: 25.2048, longitude: 55.2708, timezone: 'Asia/Dubai' },
  { city: 'طهران', country: 'إيران', latitude: 35.6892, longitude: 51.3890, timezone: 'Asia/Tehran' },
  { city: 'قم المقدسة', country: 'إيران', latitude: 34.6401, longitude: 50.8764, timezone: 'Asia/Tehran' },
  { city: 'مشهد', country: 'إيران', latitude: 36.2972, longitude: 59.6067, timezone: 'Asia/Tehran' },
  { city: 'طرابلس', country: 'ليبيا', latitude: 32.8872, longitude: 13.1913, timezone: 'Africa/Tripoli' },
  { city: 'تونس', country: 'تونس', latitude: 36.8065, longitude: 10.1815, timezone: 'Africa/Tunis' },
  { city: 'الجزائر', country: 'الجزائر', latitude: 36.7538, longitude: 3.0588, timezone: 'Africa/Algiers' },
  { city: 'الرباط', country: 'المغرب', latitude: 34.0209, longitude: -6.8416, timezone: 'Africa/Casablanca' },
  { city: 'الخرطوم', country: 'السودان', latitude: 15.5007, longitude: 32.5599, timezone: 'Africa/Khartoum' },
  { city: 'إسطنبول', country: 'تركيا', latitude: 41.0082, longitude: 28.9784, timezone: 'Europe/Istanbul' },
  { city: 'لندن', country: 'بريطانيا', latitude: 51.5074, longitude: -0.1278, timezone: 'Europe/London' },
  { city: 'باريس', country: 'فرنسا', latitude: 48.8566, longitude: 2.3522, timezone: 'Europe/Paris' },
  { city: 'نيويورك', country: 'أمريكا', latitude: 40.7128, longitude: -74.0060, timezone: 'America/New_York' },
  { city: 'كوالالمبور', country: 'ماليزيا', latitude: 3.1390, longitude: 101.6869, timezone: 'Asia/Kuala_Lumpur' },
  { city: 'جاكرتا', country: 'إندونيسيا', latitude: -6.2088, longitude: 106.8456, timezone: 'Asia/Jakarta' }
];

export function getSunniCalculationParams(method: string) {
  switch (method) {
    case 'MAKKAH':
      return CalculationMethod.UmmAlQura();
    case 'EGYPT':
      return CalculationMethod.Egyptian();
    case 'ISNA':
      return CalculationMethod.NorthAmerica();
    case 'KARACHI':
      return CalculationMethod.Karachi();
    case 'DUBAI':
      return CalculationMethod.Dubai();
    case 'KUWAIT':
      return CalculationMethod.Kuwait();
    case 'QATAR':
      return CalculationMethod.Qatar();
    case 'MWL':
    default:
      return CalculationMethod.MuslimWorldLeague();
  }
}

export function getJafariCalculationParams(method: string) {
  switch (method) {
    case 'TEHRAN':
      return CalculationMethod.Tehran();
    case 'LEVA':
    case 'SISTANI':
    default: {
      const params = CalculationMethod.Other();
      params.fajrAngle = 16.0;
      params.ishaAngle = 14.0;
      params.maghribAngle = 4.0;
      return params;
    }
  }
}

export function formatTimeArabic(date: Date): string {
  if (!date || isNaN(date.getTime())) return '--:--';
  return date.toLocaleTimeString('ar-EG', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true
  });
}

export function calculatePrayerTimes(
  location: LocationData,
  settings: AppSettings,
  targetDate: Date = new Date()
): PrayerTimesResult {
  const coordinates = new Coordinates(location.latitude, location.longitude);
  const mazhabInfo = getMazhabInfo(settings.mazhab);

  let params;
  if (settings.mazhab === 'jafari' || settings.mazhab === 'ismaili') {
    params = getJafariCalculationParams(settings.jafariMethod);
    params.madhab = Madhab.Shafi;
  } else if (settings.mazhab === 'hanafi') {
    params = getSunniCalculationParams(settings.sunniMethod || 'KARACHI');
    params.madhab = Madhab.Hanafi;
  } else if (settings.mazhab === 'hanbali') {
    params = getSunniCalculationParams(settings.sunniMethod || 'MAKKAH');
    params.madhab = Madhab.Shafi;
  } else if (settings.mazhab === 'maliki') {
    params = getSunniCalculationParams(settings.sunniMethod || 'EGYPT');
    params.madhab = Madhab.Shafi;
  } else {
    // shafii, zaydi, ibadi
    params = getSunniCalculationParams(settings.sunniMethod || 'MWL');
    params.madhab = settings.asrMethod === 'hanafi' ? Madhab.Hanafi : Madhab.Shafi;
  }

  const prayerTimes = new PrayerTimes(coordinates, targetDate, params);

  // Compute Sunset explicitly
  const sunset = new Date(prayerTimes.sunset);
  
  let maghribTime = new Date(prayerTimes.maghrib);
  if (settings.mazhab === 'jafari' || settings.mazhab === 'ismaili') {
    const diffMins = (maghribTime.getTime() - sunset.getTime()) / (1000 * 60);
    if (diffMins < 10) {
      maghribTime = new Date(sunset.getTime() + 15 * 60 * 1000);
    }
  }

  const fajr = new Date(prayerTimes.fajr);
  const sunrise = new Date(prayerTimes.sunrise);
  const dhuhr = new Date(prayerTimes.dhuhr);
  const asr = new Date(prayerTimes.asr);
  const isha = new Date(prayerTimes.isha);

  // Midnight calculation
  const nextFajr = new Date(fajr.getTime() + 24 * 60 * 60 * 1000);
  const midnightStart = (settings.mazhab === 'jafari' || settings.mazhab === 'ismaili') ? maghribTime : sunset;
  const midnightMs = midnightStart.getTime() + (nextFajr.getTime() - midnightStart.getTime()) / 2;
  const midnight = new Date(midnightMs);

  const now = new Date();

  // Construct items
  const isShiaOrJafari = settings.mazhab === 'jafari' || settings.mazhab === 'ismaili';

  const items: PrayerTimeItem[] = [
    {
      id: 'fajr',
      nameAr: 'الفجر',
      time: fajr,
      formattedTime: formatTimeArabic(fajr),
      isNext: false,
      isCurrent: false,
      iconName: 'SunMedium',
      descriptionAr: isShiaOrJafari ? 'وقت الأذان والإمساك' : 'صلاة الصبح ركعتان جهرًا'
    },
    {
      id: 'sunrise',
      nameAr: 'الشروق',
      time: sunrise,
      formattedTime: formatTimeArabic(sunrise),
      isNext: false,
      isCurrent: false,
      iconName: 'Sunrise',
      descriptionAr: 'خروج وقت الفجر وبدء وقت الإشراق'
    },
    {
      id: 'dhuhr',
      nameAr: 'الظهر',
      time: dhuhr,
      formattedTime: formatTimeArabic(dhuhr),
      isNext: false,
      isCurrent: false,
      iconName: 'Sun',
      descriptionAr: isShiaOrJafari ? 'زوال الشمس وبدء وقت الظهرين' : 'صلاة الظهر 4 ركعات سرًا'
    },
    {
      id: 'asr',
      nameAr: 'العصر',
      time: asr,
      formattedTime: formatTimeArabic(asr),
      isNext: false,
      isCurrent: false,
      iconName: 'CloudSun',
      descriptionAr: settings.mazhab === 'hanafi' 
        ? 'دخول وقت العصر عند صيرورة ظل الشيء مثليه' 
        : (isShiaOrJafari ? 'وقت فضيلة العصر' : 'صلاة العصر 4 ركعات سرًا')
    }
  ];

  if (isShiaOrJafari) {
    items.push({
      id: 'sunset',
      nameAr: 'الغروب',
      time: sunset,
      formattedTime: formatTimeArabic(sunset),
      isNext: false,
      isCurrent: false,
      iconName: 'Sunset',
      descriptionAr: 'سقوط قرص الشمس'
    });
    items.push({
      id: 'maghrib',
      nameAr: 'المغرب الشرعي',
      time: maghribTime,
      formattedTime: formatTimeArabic(maghribTime),
      isNext: false,
      isCurrent: false,
      iconName: 'MoonStar',
      descriptionAr: 'ذهاب الحمرة المشرقية وبدء وقت العشاءين'
    });
  } else {
    items.push({
      id: 'maghrib',
      nameAr: 'المغرب',
      time: maghribTime,
      formattedTime: formatTimeArabic(maghribTime),
      isNext: false,
      isCurrent: false,
      iconName: 'Sunset',
      descriptionAr: 'صلاة المغرب 3 ركعات (2 جهر + 1 سر)'
    });
  }

  items.push({
    id: 'isha',
    nameAr: 'العشاء',
    time: isha,
    formattedTime: formatTimeArabic(isha),
    isNext: false,
    isCurrent: false,
    iconName: 'Moon',
    descriptionAr: isShiaOrJafari ? 'وقت فضيلة العشاء' : 'صلاة العشاء 4 ركعات'
  });

  items.push({
    id: 'midnight',
    nameAr: 'منتصف الليل الشرعي',
    time: midnight,
    formattedTime: formatTimeArabic(midnight),
    isNext: false,
    isCurrent: false,
    iconName: 'Sparkles',
    descriptionAr: 'انتهاء وقت العشاءين للمختار وبدء وقت صلاة الليل'
  });

  const corePrayerIds = ['fajr', 'sunrise', 'dhuhr', 'asr', 'maghrib', 'isha'];
  const prayerMilestones = items.filter(it => corePrayerIds.includes(it.id));

  let nextItem: PrayerTimeItem | null = null;
  let currentItem: PrayerTimeItem | null = null;

  for (let i = 0; i < prayerMilestones.length; i++) {
    const item = prayerMilestones[i];
    if (now < item.time) {
      nextItem = item;
      currentItem = i > 0 ? prayerMilestones[i - 1] : prayerMilestones[prayerMilestones.length - 1];
      break;
    }
  }

  if (!nextItem) {
    const tomorrowFajr = new Date(fajr.getTime() + 24 * 60 * 60 * 1000);
    nextItem = {
      id: 'fajr',
      nameAr: 'فجر الغد',
      time: tomorrowFajr,
      formattedTime: formatTimeArabic(tomorrowFajr),
      isNext: true,
      isCurrent: false,
      iconName: 'SunMedium'
    };
    currentItem = prayerMilestones[prayerMilestones.length - 1];
  }

  items.forEach(it => {
    if (nextItem && it.id === nextItem.id) it.isNext = true;
    if (currentItem && it.id === currentItem.id) it.isCurrent = true;
  });

  const remainingSeconds = nextItem ? Math.max(0, Math.floor((nextItem.time.getTime() - now.getTime()) / 1000)) : 0;

  return {
    fajr,
    sunrise,
    dhuhr,
    asr,
    sunset,
    maghrib: maghribTime,
    isha,
    midnight,
    nextPrayer: nextItem ? {
      id: nextItem.id,
      nameAr: nextItem.nameAr,
      time: nextItem.time,
      remainingSeconds
    } : null,
    currentPrayer: currentItem ? {
      id: currentItem.id,
      nameAr: currentItem.nameAr,
      time: currentItem.time
    } : null,
    items
  };
}

export function calculateQiblaDirection(latitude: number, longitude: number): {
  directionDegrees: number;
  distanceKm: number;
} {
  const coordinates = new Coordinates(latitude, longitude);
  const directionDegrees = Math.round(Qibla(coordinates));

  const kaabaLat = 21.422487;
  const kaabaLng = 39.826206;
  const R = 6371;

  const dLat = ((kaabaLat - latitude) * Math.PI) / 180;
  const dLng = ((kaabaLng - longitude) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((latitude * Math.PI) / 180) *
      Math.cos((kaabaLat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distanceKm = Math.round(R * c);

  return { directionDegrees, distanceKm };
}

export function getHijriDate(date: Date = new Date()): string {
  try {
    const formatted = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(date);
    return formatted;
  } catch {
    return 'التاريخ الهجري';
  }
}

export function getGregorianDateArabic(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('ar-EG', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  }).format(date);
}
