import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Header } from './components/Header';
import { PrayerTimesCard } from './components/PrayerTimesCard';
import { SurahPrayerTimer } from './components/SurahPrayerTimer';
import { TasbeehCounter } from './components/TasbeehCounter';
import { AthkarAndDuas } from './components/AthkarAndDuas';
import { DonationBox } from './components/DonationBox';
import { SettingsModal } from './components/SettingsModal';
import { PrayerFixerModal } from './components/PrayerFixerModal';
import { AppSettings, LocationData, MazhabType } from './types/prayer';
import { calculatePrayerTimes, POPULAR_CITIES } from './utils/prayerCalculations';
import { getCurrentGPSLocation } from './utils/locationService';

const STORAGE_SETTINGS_KEY = 'motmaen_app_settings_v2';
const STORAGE_LOCATION_KEY = 'motmaen_app_location_v2';

const DEFAULT_SETTINGS: AppSettings = {
  mazhab: 'hanafi',
  sunniMethod: 'MWL',
  jafariMethod: 'SISTANI',
  asrMethod: 'standard',
  adhanAudio: 'makkah',
  notificationsEnabled: false,
  prayerReminderMinutes: 0,
  vibrateOnStep: true,
  soundOnStep: true,
  defaultPace: 'medium',
  autoAdvanceSteps: true
};

const MAKKAH_FALLBACK_LOCATION: LocationData = POPULAR_CITIES[0]; // Makkah fallback only on permission denied

export default function App() {
  // Load settings from localStorage or fallback
  const [settings, setSettings] = useState<AppSettings>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_SETTINGS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.defaultPace === 'fast') parsed.defaultPace = 'medium';
        return { ...DEFAULT_SETTINGS, ...parsed };
      }
    } catch {
      // ignore
    }
    return DEFAULT_SETTINGS;
  });

  // Load location from localStorage or initial searching placeholder
  const [location, setLocation] = useState<LocationData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LOCATION_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    // Initial neutral placeholder until GPS responds
    return {
      city: 'جاري تحديد موقعك...',
      country: 'عبر GPS المباشر',
      latitude: 33.3152, // Neutral center
      longitude: 44.3661,
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Asia/Baghdad',
      isCustom: false
    };
  });

  const [isLocatingGPS, setIsLocatingGPS] = useState<boolean>(false);
  const [gpsMessage, setGpsMessage] = useState<string | null>(null);

  const [activeTab, setActiveTab] = useState<'times' | 'timer' | 'tasbeeh' | 'athkar' | 'donation'>('times');
  const [selectedTimerPrayerId, setSelectedTimerPrayerId] = useState<string>('fajr');
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState<boolean>(false);
  const [isPrayerFixerModalOpen, setIsPrayerFixerModalOpen] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<Date>(new Date());

  // Save settings when changed
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
    } catch {
      // ignore
    }
  }, [settings]);

  // Save location when changed (if valid and established)
  useEffect(() => {
    try {
      if (location.city !== 'جاري تحديد موقعك...') {
        localStorage.setItem(STORAGE_LOCATION_KEY, JSON.stringify(location));
      }
    } catch {
      // ignore
    }
  }, [location]);

  // GPS fetch function with strict Permission Denied Makkah fallback rule
  const handleFetchGPS = useCallback(async (isUserInitiated = false) => {
    setIsLocatingGPS(true);
    setGpsMessage('جاري تحديد موقعك الجغرافي الدقيق عبر GPS...');
    try {
      const gpsLoc = await getCurrentGPSLocation();
      setLocation(gpsLoc);
      setGpsMessage(`تم تحديث موقع GPS بنجاح: ${gpsLoc.city} (${gpsLoc.latitude}°, ${gpsLoc.longitude}°)`);
      setTimeout(() => setGpsMessage(null), 5000);
    } catch (err: any) {
      // Only set Makkah as default fallback if user explicitly denied GPS permission
      if (err?.isDenied || err?.code === 1) {
        setLocation(MAKKAH_FALLBACK_LOCATION);
        setGpsMessage('تم رفض إذن الوصول إلى موقع GPS من المتصفح - تم تعيين مكة المكرمة كخيار بديل. يمكنك تفعيل الموقع بالضغط على "تحديث موقعي المباشر".');
        setTimeout(() => setGpsMessage(null), 8000);
      } else {
        // For temporary network timeout or weak signal, keep existing location or notify
        if (isUserInitiated) {
          setGpsMessage(err?.message || 'تعذر تحديد موقع GPS، يرجى المحاولة مرة أخرى');
          setTimeout(() => setGpsMessage(null), 6000);
        }
      }
    } finally {
      setIsLocatingGPS(false);
    }
  }, []);

  // Run immediate GPS search on startup
  useEffect(() => {
    // If not yet fetched custom GPS location, trigger GPS immediately
    const hasSavedLocation = localStorage.getItem(STORAGE_LOCATION_KEY);
    if (!hasSavedLocation || !location.isCustom) {
      handleFetchGPS(false);
    }
  }, [handleFetchGPS, location.isCustom]);

  // Update clock every 30 seconds for accurate prayer calculations
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Calculate prayer times using active location
  const prayerTimesResult = useMemo(() => {
    return calculatePrayerTimes(location, settings, currentTime);
  }, [location, settings, currentTime]);

  // Trigger prayer timer directly from cards
  const handleStartPrayerTimer = (prayerId: string) => {
    setSelectedTimerPrayerId(prayerId);
    setActiveTab('timer');
  };

  const handleSelectMazhab = (mazhab: MazhabType) => {
    setSettings(prev => ({
      ...prev,
      mazhab,
      asrMethod: mazhab === 'hanafi' ? 'hanafi' : 'standard'
    }));
  };

  const handleUpdateSettings = (newSettings: Partial<AppSettings>) => {
    setSettings(prev => ({ ...prev, ...newSettings }));
  };

  return (
    <div className="min-h-screen bg-[#070e14] text-slate-100 flex flex-col selection:bg-emerald-600 selection:text-white pb-16">
      {/* Navigation Header */}
      <Header
        settings={settings}
        location={location}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenSettingsModal={() => setIsSettingsModalOpen(true)}
        onOpenPrayerFixer={() => setIsPrayerFixerModalOpen(true)}
        onSelectMazhab={handleSelectMazhab}
        onRefreshGPS={() => handleFetchGPS(true)}
        isLocatingGPS={isLocatingGPS}
      />

      {/* GPS Status Toast Notification */}
      {gpsMessage && (
        <div className="max-w-6xl mx-auto px-4 mt-3 w-full">
          <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-emerald-950/90 border border-emerald-600/50 text-emerald-200 text-xs font-semibold shadow-lg backdrop-blur-md animate-in fade-in slide-in-from-top-2">
            <div className="flex items-center gap-2">
              <span className={`w-2 h-2 rounded-full ${isLocatingGPS ? 'bg-amber-400 animate-ping' : 'bg-emerald-400'}`} />
              <span>{gpsMessage}</span>
            </div>
            <button
              onClick={() => setGpsMessage(null)}
              className="text-slate-400 hover:text-white text-xs px-2 py-0.5 rounded bg-slate-800/80"
            >
              إغلاق
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        {activeTab === 'times' && (
          <PrayerTimesCard
            prayerTimes={prayerTimesResult}
            location={location}
            settings={settings}
            onStartPrayerTimer={handleStartPrayerTimer}
            onOpenSettings={() => setIsSettingsModalOpen(true)}
            onRefreshGPS={() => handleFetchGPS(true)}
            isLocatingGPS={isLocatingGPS}
          />
        )}

        {activeTab === 'timer' && (
          <SurahPrayerTimer
            settings={settings}
            location={location}
            prayerTimes={prayerTimesResult}
            initialPrayerId={selectedTimerPrayerId}
            onNavigateToAthkar={() => setActiveTab('athkar')}
            onOpenPrayerFixer={() => setIsPrayerFixerModalOpen(true)}
            onRefreshGPS={() => handleFetchGPS(true)}
            isLocatingGPS={isLocatingGPS}
          />
        )}

        {activeTab === 'tasbeeh' && <TasbeehCounter />}

        {activeTab === 'athkar' && <AthkarAndDuas settings={settings} />}

        {activeTab === 'donation' && <DonationBox />}
      </main>

      {/* Footer info */}
      <footer className="mt-auto py-6 border-t border-slate-900 text-center text-xs text-slate-500">
        <p className="font-['Amiri'] text-slate-400 text-sm mb-1">
          تطبيق مطمئن - الصلاة معراج المؤمن وقرة عين المتقين
        </p>
        <p>
          مواقيت فلكية دقيقة عبر GPS وأحكام الصلاة لـ 8 مذاهب إسلامية • مؤقت السور والصلوات • التسبيح ومصلح الصلاة • صندوق التبرعات والصدقات الجارية
        </p>
      </footer>

      {/* Modals */}
      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />

      <PrayerFixerModal
        isOpen={isPrayerFixerModalOpen}
        onClose={() => setIsPrayerFixerModalOpen(false)}
        settings={settings}
      />
    </div>
  );
}
