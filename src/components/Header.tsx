import React, { useState, useRef, useEffect } from 'react';
import { 
  Settings, 
  Moon, 
  Sparkles,
  Timer,
  Clock,
  BookOpen,
  ShieldAlert,
  ChevronDown,
  Check,
  HeartHandshake,
  Navigation,
  RotateCw
} from 'lucide-react';
import { AppSettings, LocationData, MazhabType } from '../types/prayer';
import { getHijriDate, getGregorianDateArabic } from '../utils/prayerCalculations';
import { MAZHABS_LIST, getMazhabInfo } from '../utils/mazhabData';

interface HeaderProps {
  settings: AppSettings;
  location?: LocationData;
  activeTab: 'times' | 'timer' | 'tasbeeh' | 'athkar' | 'donation';
  setActiveTab: (tab: 'times' | 'timer' | 'tasbeeh' | 'athkar' | 'donation') => void;
  onOpenSettingsModal: () => void;
  onOpenPrayerFixer?: () => void;
  onSelectMazhab: (mazhab: MazhabType) => void;
  onRefreshGPS?: () => void;
  isLocatingGPS?: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  settings,
  location,
  activeTab,
  setActiveTab,
  onOpenSettingsModal,
  onOpenPrayerFixer,
  onSelectMazhab,
  onRefreshGPS,
  isLocatingGPS = false
}) => {
  const [isMazhabDropdownOpen, setIsMazhabDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const hijriDate = getHijriDate();
  const gregorianDate = getGregorianDateArabic();
  const currentMazhab = getMazhabInfo(settings.mazhab);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMazhabDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="sticky top-0 z-30 bg-[#0b131b]/95 backdrop-blur-md border-b border-emerald-950/60 shadow-lg">
      <div className="max-w-6xl mx-auto px-3 md:px-4 py-3">
        {/* Top bar with Branding, Mazhab selector, Location & Settings */}
        <div className="flex items-center justify-between gap-2 md:gap-4 flex-wrap">
          {/* Logo & App Name */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-800 flex items-center justify-center shadow-md shadow-emerald-950/50 border border-emerald-500/30">
              <Moon className="w-5 h-5 text-amber-300 fill-amber-300/40" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold tracking-tight text-white font-['Amiri']">
                  مُطْمَئِنّ
                </h1>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-700/50">
                  مواقيت ومؤقت الصلاة
                </span>
              </div>
              <p className="text-xs text-slate-400 font-medium">
                {hijriDate} • <span className="text-slate-500">{gregorianDate}</span>
              </p>
            </div>
          </div>

            {/* Quick Action Badges */}
          <div className="flex items-center gap-2 mr-auto sm:mr-0 flex-wrap">
            {/* GPS Location Quick Button */}
            {onRefreshGPS && (
              <button
                id="header-gps-btn"
                onClick={onRefreshGPS}
                disabled={isLocatingGPS}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 transition-all hover:border-emerald-500/50 active:scale-95 shadow-sm"
                title="تحديد وتحديث موقع GPS لمواقيت الصلاة"
              >
                {isLocatingGPS ? (
                  <RotateCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                ) : (
                  <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                )}
                <span className="font-mono text-emerald-300">GPS:</span>
                <span className="max-w-[90px] truncate text-slate-300">
                  {location ? location.city : 'تحديد الموقع'}
                </span>
              </button>
            )}

            {/* Donation Quick Button */}
            <button
              id="header-donation-btn"
              onClick={() => setActiveTab('donation')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all active:scale-95 shadow-sm border ${
                activeTab === 'donation'
                  ? 'bg-emerald-600 text-white border-emerald-400'
                  : 'bg-emerald-950/80 hover:bg-emerald-900/80 text-emerald-300 border-emerald-700/60'
              }`}
              title="صندوق التبرعات والصدقات الجارية"
            >
              <HeartHandshake className="w-3.5 h-3.5 text-amber-400" />
              <span>صندوق التبرعات</span>
            </button>

            {/* Prayer Fixer Button */}
            {onOpenPrayerFixer && (
              <button
                id="header-fixer-btn"
                onClick={onOpenPrayerFixer}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 transition-all active:scale-95 shadow-sm"
                title="مصلح الصلاة ودليل الشكوك والسهو"
              >
                <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
                <span>مصلح الصلاة</span>
              </button>
            )}

            {/* Mazhab Selector Dropdown Menu */}
            <div className="relative" ref={dropdownRef}>
              <button
                id="header-mazhab-dropdown-btn"
                onClick={() => setIsMazhabDropdownOpen(!isMazhabDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/90 hover:bg-slate-700 text-slate-200 border border-slate-700/80 transition-all hover:border-emerald-500/50 active:scale-95 shadow-sm"
                title="اختر المذهب الفقهي (8 مذاهب)"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>المذهب:</span>
                <span className="px-1.5 py-0.2 rounded font-bold bg-emerald-950/80 text-emerald-300 border border-emerald-800/60">
                  {currentMazhab.shortName}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-slate-400 transition-transform ${isMazhabDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              {isMazhabDropdownOpen && (
                <div className="absolute left-0 sm:right-0 mt-2 w-64 rounded-2xl bg-slate-900 border border-emerald-800/60 shadow-2xl z-50 p-1.5 space-y-1 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-2 text-[11px] font-bold text-slate-400 border-b border-slate-800">
                    اختر المذهب الفقهي (المذاهب الـ 8):
                  </div>
                  <div className="max-h-64 overflow-y-auto space-y-0.5">
                    {MAZHABS_LIST.map((m) => (
                      <button
                        key={m.id}
                        id={`dropdown-mazhab-${m.id}`}
                        onClick={() => {
                          onSelectMazhab(m.id);
                          setIsMazhabDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-right transition-all ${
                          settings.mazhab === m.id
                            ? 'bg-emerald-950/90 text-emerald-300 font-bold border border-emerald-700/60'
                            : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <div className="flex flex-col">
                          <span className="font-bold font-['Amiri']">{m.nameAr}</span>
                          <span className="text-[10px] text-slate-400">{m.category}</span>
                        </div>
                        {settings.mazhab === m.id && <Check className="w-4 h-4 text-emerald-400" />}
                      </button>
                    ))}
                  </div>
                  <div className="p-1 border-t border-slate-800">
                    <button
                      onClick={() => {
                        setIsMazhabDropdownOpen(false);
                        onOpenSettingsModal();
                      }}
                      className="w-full py-1.5 text-center text-[11px] text-emerald-400 hover:text-emerald-300 font-semibold"
                    >
                      عرض تفاصيل كل مذهب ⚙️
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Settings button */}
            <button
              id="header-settings-btn"
              onClick={onOpenSettingsModal}
              className="p-2 rounded-lg bg-slate-800/90 hover:bg-slate-700 text-slate-300 border border-slate-700/80 transition-all hover:text-emerald-300 active:scale-95"
              title="الإعدادات وطرق الحساب"
              aria-label="الإعدادات"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1.5 mt-3 pt-2 border-t border-slate-800/80 overflow-x-auto no-scrollbar">
          <button
            id="nav-tab-times"
            onClick={() => setActiveTab('times')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'times'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>مواقيت الصلاة</span>
          </button>

          <button
            id="nav-tab-timer"
            onClick={() => setActiveTab('timer')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'timer'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Timer className="w-4 h-4 text-amber-300" />
            <span>مؤقت السور والصلوات</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/30">
              سريع وخفيف
            </span>
          </button>

          <button
            id="nav-tab-tasbeeh"
            onClick={() => setActiveTab('tasbeeh')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'tasbeeh'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>المسبحة الإلكترونية</span>
          </button>

          <button
            id="nav-tab-athkar"
            onClick={() => setActiveTab('athkar')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'athkar'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>تعقيبات وأدعية المذاهب</span>
          </button>

          <button
            id="nav-tab-donation"
            onClick={() => setActiveTab('donation')}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-semibold transition-all whitespace-nowrap ${
              activeTab === 'donation'
                ? 'bg-emerald-600 text-white shadow-md shadow-emerald-950/60'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            <HeartHandshake className="w-4 h-4 text-amber-300" />
            <span>صندوق التبرعات</span>
            <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              صدقة جارية
            </span>
          </button>
        </nav>
      </div>
    </header>
  );
};
