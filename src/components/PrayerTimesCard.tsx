import React, { useEffect, useState } from 'react';
import { 
  Sun, 
  Sunrise, 
  SunMedium, 
  CloudSun, 
  Sunset, 
  Moon, 
  MoonStar, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  Play, 
  CheckCircle2, 
  Clock, 
  Timer,
  Bell,
  BellRing,
  Info,
  Navigation,
  RotateCw
} from 'lucide-react';
import { AppSettings, LocationData, PrayerTimesResult } from '../types/prayer';
import { isAdhanPlaying, playAdhanSound, stopAdhanSound } from '../utils/audioAlerts';
import { getMazhabInfo } from '../utils/mazhabData';

interface PrayerTimesCardProps {
  prayerTimes: PrayerTimesResult;
  location?: LocationData;
  settings: AppSettings;
  onStartPrayerTimer: (prayerId: string) => void;
  onOpenSettings: () => void;
  onRefreshGPS?: () => void;
  isLocatingGPS?: boolean;
}

export const PrayerTimesCard: React.FC<PrayerTimesCardProps> = ({
  prayerTimes,
  location,
  settings,
  onStartPrayerTimer,
  onOpenSettings,
  onRefreshGPS,
  isLocatingGPS = false
}) => {
  const [isPlayingAdhan, setIsPlayingAdhan] = useState<boolean>(false);
  const [countdown, setCountdown] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  const mazhabInfo = getMazhabInfo(settings.mazhab);

  // Calculate live countdown timer every second
  useEffect(() => {
    const updateCountdown = () => {
      if (!prayerTimes.nextPrayer) return;
      const now = new Date();
      const diffMs = prayerTimes.nextPrayer.time.getTime() - now.getTime();
      
      if (diffMs > 0) {
        const totalSeconds = Math.floor(diffMs / 1000);
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        setCountdown({ hours, minutes, seconds });
      } else {
        setCountdown({ hours: 0, minutes: 0, seconds: 0 });
      }
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, [prayerTimes.nextPrayer]);

  const handleToggleAdhan = async () => {
    if (isPlayingAdhan) {
      stopAdhanSound();
      setIsPlayingAdhan(false);
    } else {
      setIsPlayingAdhan(true);
      await playAdhanSound(settings.adhanAudio);
      setIsPlayingAdhan(isAdhanPlaying());
    }
  };

  const getPrayerIcon = (iconName: string) => {
    switch (iconName) {
      case 'SunMedium':
        return <SunMedium className="w-5 h-5 text-amber-400" />;
      case 'Sunrise':
        return <Sunrise className="w-5 h-5 text-orange-400" />;
      case 'Sun':
        return <Sun className="w-5 h-5 text-yellow-400" />;
      case 'CloudSun':
        return <CloudSun className="w-5 h-5 text-amber-300" />;
      case 'Sunset':
        return <Sunset className="w-5 h-5 text-orange-500" />;
      case 'MoonStar':
        return <MoonStar className="w-5 h-5 text-teal-300" />;
      case 'Moon':
        return <Moon className="w-5 h-5 text-indigo-300" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5 text-purple-300" />;
      default:
        return <Clock className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Hero Banner with Countdown & Next Prayer */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#0c241d] via-[#0f2e24] to-[#0a1b16] border border-emerald-800/50 p-6 md:p-8 shadow-2xl">
        <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Next Prayer Details */}
          <div className="text-center md:text-right space-y-2">
            <div className="flex items-center justify-center md:justify-start gap-2 flex-wrap">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-600/40 text-emerald-300 text-xs font-semibold">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>الصلاة القادمة</span>
                <span className="text-slate-400">•</span>
                <span className="text-amber-300 font-bold">{mazhabInfo.nameAr}</span>
              </div>

              {location && (
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-emerald-500/30 text-slate-300 text-xs font-medium">
                  <Navigation className="w-3 h-3 text-emerald-400" />
                  <span>موقع GPS:</span>
                  <span className="text-emerald-300 font-bold">{location.city}</span>
                </div>
              )}
            </div>

            <h2 className="text-3xl md:text-5xl font-bold text-white font-['Amiri'] tracking-wide">
              {prayerTimes.nextPrayer?.nameAr || 'الصلاة'}
            </h2>

            <p className="text-sm md:text-base text-slate-300">
              الوقت المحدد: <span className="font-bold text-amber-300 font-mono">{prayerTimes.nextPrayer ? prayerTimes.nextPrayer.time.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', hour12: true }) : '--:--'}</span>
            </p>

            <p className="text-xs text-slate-400 max-w-md">
              مواقيت دقيقة محسوبة فلكياً وفق إحداثيات موقعك الجغرافي (GPS) ومعايير وقواعد الفقه في {mazhabInfo.nameAr}.
            </p>
          </div>

          {/* Countdown Clock Display */}
          <div className="flex flex-col items-center gap-3">
            <div className="flex items-center gap-2 md:gap-3 bg-black/40 backdrop-blur-md px-5 py-4 rounded-2xl border border-emerald-500/30 shadow-inner">
              {/* Hours */}
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl font-bold text-white font-mono tracking-wider">
                  {String(countdown.hours).padStart(2, '0')}
                </span>
                <span className="text-[11px] text-slate-400 font-medium mt-1">ساعة</span>
              </div>
              <span className="text-2xl font-bold text-emerald-400 -mt-3">:</span>
              {/* Minutes */}
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl font-bold text-white font-mono tracking-wider">
                  {String(countdown.minutes).padStart(2, '0')}
                </span>
                <span className="text-[11px] text-slate-400 font-medium mt-1">دقيقة</span>
              </div>
              <span className="text-2xl font-bold text-emerald-400 -mt-3">:</span>
              {/* Seconds */}
              <div className="flex flex-col items-center">
                <span className="text-3xl md:text-4xl font-bold text-amber-400 font-mono tracking-wider animate-pulse">
                  {String(countdown.seconds).padStart(2, '0')}
                </span>
                <span className="text-[11px] text-slate-400 font-medium mt-1">ثانية</span>
              </div>
            </div>

            {/* Audio Adhan Play Trigger & GPS Button */}
            <div className="flex items-center gap-2 flex-wrap justify-center">
              <button
                id="btn-play-adhan"
                onClick={handleToggleAdhan}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
                  isPlayingAdhan
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 animate-pulse'
                    : 'bg-emerald-800/50 hover:bg-emerald-700/60 text-emerald-200 border-emerald-600/40 hover:text-white'
                }`}
              >
                {isPlayingAdhan ? (
                  <>
                    <VolumeX className="w-4 h-4 text-amber-400" />
                    <span>إيقاف صوت الأذان</span>
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-emerald-300" />
                    <span>استماع للأذان ({settings.adhanAudio === 'makkah' ? 'مكة' : settings.adhanAudio === 'madinah' ? 'المدينة' : settings.adhanAudio === 'quds' ? 'القدس' : 'المنبه'})</span>
                  </>
                )}
              </button>

              {onRefreshGPS && (
                <button
                  id="btn-refresh-gps-times"
                  onClick={onRefreshGPS}
                  disabled={isLocatingGPS}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-950/80 hover:bg-emerald-900/90 text-emerald-200 border border-emerald-600/50 hover:border-emerald-400 transition-all shadow-md active:scale-95"
                  title="تحديث موقعي المباشر عبر إحداثيات GPS"
                >
                  {isLocatingGPS ? (
                    <RotateCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                  ) : (
                    <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                  )}
                  <span>تحديث موقعي المباشر</span>
                </button>
              )}

              {prayerTimes.nextPrayer && (
                <button
                  id="btn-start-next-prayer-timer"
                  onClick={() => onStartPrayerTimer(prayerTimes.nextPrayer?.id === 'fajr' ? 'fajr' : prayerTimes.nextPrayer?.id === 'dhuhr' ? 'dhuhr' : prayerTimes.nextPrayer?.id === 'asr' ? 'asr' : prayerTimes.nextPrayer?.id === 'maghrib' ? 'maghrib' : 'isha')}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all shadow-md shadow-amber-950/40 active:scale-95"
                >
                  <Timer className="w-4 h-4" />
                  <span>بدء مؤقت الصلاة والخشوع</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* GPS Coordinates Bar */}
        {location && (
          <div className="mt-4 pt-3 border-t border-emerald-900/40 flex items-center justify-between gap-3 text-[11px] text-slate-400 flex-wrap">
            <div className="flex items-center gap-2">
              <Navigation className="w-3.5 h-3.5 text-emerald-400" />
              <span>إحداثيات GPS المعتمدة للمواقيت:</span>
              <span className="font-mono text-emerald-300 font-bold">
                {location.latitude}°N, {location.longitude}°E
              </span>
              <span className="text-slate-500">({location.country})</span>
            </div>
            <div className="text-slate-400 font-mono">
              المنطقة الزمنية: {location.timezone}
            </div>
          </div>
        )}
      </div>

      {/* Mazhab Notice Banner */}
      <div className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
        <div className="flex items-center gap-2">
          <Info className="w-4 h-4 text-amber-400 shrink-0" />
          <span>
            المذهب المعتمد: <strong className="text-emerald-300 font-bold">{mazhabInfo.nameAr}</strong> ({mazhabInfo.imamName}) — {mazhabInfo.descriptionAr}
          </span>
        </div>
        <button
          id="btn-change-mazhab-settings"
          onClick={onOpenSettings}
          className="underline text-emerald-400 hover:text-emerald-300 whitespace-nowrap font-medium"
        >
          تغيير المذهب الفقهي
        </button>
      </div>

      {/* Prayer Times Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {prayerTimes.items.map((item) => {
          const isNext = item.isNext;
          const isCurrent = item.isCurrent;

          return (
            <div
              key={item.id}
              id={`prayer-card-${item.id}`}
              className={`relative overflow-hidden rounded-2xl p-4 transition-all duration-300 border ${
                isNext
                  ? 'bg-gradient-to-b from-emerald-950/70 to-slate-900 border-emerald-500 shadow-lg shadow-emerald-950/40 ring-1 ring-emerald-500/50 scale-[1.02]'
                  : isCurrent
                  ? 'bg-slate-800/80 border-amber-500/40'
                  : 'bg-slate-900/60 hover:bg-slate-800/60 border-slate-800'
              }`}
            >
              {isNext && (
                <div className="absolute top-2 left-2">
                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500 text-slate-950">
                    القادمة
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between gap-2 mb-3">
                <div className="flex items-center gap-2.5">
                  <div className={`p-2 rounded-lg ${isNext ? 'bg-emerald-900/80' : 'bg-slate-800'}`}>
                    {getPrayerIcon(item.iconName)}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-100 text-base font-['Amiri']">
                      {item.nameAr}
                    </h3>
                    <p className="text-[11px] text-slate-400 line-clamp-1">
                      {item.descriptionAr}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-baseline justify-between pt-2 border-t border-slate-800/60">
                <span className="text-xl font-bold font-mono tracking-tight text-white">
                  {item.formattedTime}
                </span>

                {['fajr', 'dhuhr', 'asr', 'maghrib', 'isha'].includes(item.id) && (
                  <button
                    id={`btn-prayer-quick-timer-${item.id}`}
                    onClick={() => onStartPrayerTimer(item.id)}
                    className="flex items-center gap-1 text-[11px] font-medium text-emerald-400 hover:text-emerald-300 hover:underline"
                    title={`مؤقت سورة وركعات صلاة ${item.nameAr}`}
                  >
                    <Timer className="w-3.5 h-3.5" />
                    <span>مؤقت الصلاة</span>
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
