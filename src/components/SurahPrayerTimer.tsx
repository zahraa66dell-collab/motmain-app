import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Timer, 
  CheckCircle, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles, 
  Volume2, 
  VolumeX, 
  ShieldAlert,
  Info,
  Navigation,
  RotateCw,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { AppSettings, LocationData, MazhabType, PrayerStep, PrayerTimesResult, RecitationPace } from '../types/prayer';
import { calculateSurahDuration, QURAN_SURAHS } from '../utils/quranData';
import { PRAYERS_CONFIG } from '../utils/prayerTemplates';
import { playStepChime, triggerHaptic } from '../utils/audioAlerts';
import { getMazhabInfo } from '../utils/mazhabData';

interface SurahPrayerTimerProps {
  settings: AppSettings;
  location?: LocationData;
  prayerTimes?: PrayerTimesResult;
  initialPrayerId?: string;
  onNavigateToAthkar?: () => void;
  onOpenPrayerFixer?: () => void;
  onRefreshGPS?: () => void;
  isLocatingGPS?: boolean;
}

export const SurahPrayerTimer: React.FC<SurahPrayerTimerProps> = ({
  settings,
  location,
  prayerTimes,
  initialPrayerId = 'fajr',
  onNavigateToAthkar,
  onOpenPrayerFixer,
  onRefreshGPS,
  isLocatingGPS = false
}) => {
  // State for prayer selection and config
  const [selectedPrayerId, setSelectedPrayerId] = useState<string>(initialPrayerId);
  const [surah1Id, setSurah1Id] = useState<number>(112); // Al-Ikhlas
  const [surah2Id, setSurah2Id] = useState<number>(108); // Al-Kawthar
  const [pace, setPace] = useState<RecitationPace>(settings.defaultPace || 'medium');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);
  const [autoAdvance, setAutoAdvance] = useState<boolean>(true);

  // Active Prayer Execution State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [stepRemainingSeconds, setStepRemainingSeconds] = useState<number>(14);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'interactive' | 'surahReader'>('interactive');

  const mazhabInfo = getMazhabInfo(settings.mazhab);
  const selectedPrayer = PRAYERS_CONFIG.find(p => p.id === selectedPrayerId) || PRAYERS_CONFIG[0];
  const steps: PrayerStep[] = selectedPrayer.steps(settings.mazhab, surah1Id, surah2Id, pace);
  const currentStep = steps[currentStepIndex] || steps[0];

  // Ref to always hold latest steps, step index, sound and autoAdvance
  const stateRef = useRef({
    steps,
    currentStepIndex,
    soundEnabled,
    autoAdvance,
    isPlaying,
    isCompleted
  });

  useEffect(() => {
    stateRef.current = {
      steps,
      currentStepIndex,
      soundEnabled,
      autoAdvance,
      isPlaying,
      isCompleted
    };
  }, [steps, currentStepIndex, soundEnabled, autoAdvance, isPlaying, isCompleted]);

  // Sync remaining seconds when step changes or prayer config changes
  useEffect(() => {
    if (steps && steps[currentStepIndex]) {
      setStepRemainingSeconds(steps[currentStepIndex].suggestedDurationSeconds);
    }
  }, [currentStepIndex, selectedPrayerId, surah1Id, surah2Id, pace, settings.mazhab]);

  // Total prayer estimated time
  const totalPrayerDurationSeconds = steps.reduce((acc, curr) => acc + curr.suggestedDurationSeconds, 0);

  // Main countdown timer interval with error-safe state update
  useEffect(() => {
    let timerId: NodeJS.Timeout | null = null;

    if (isPlaying && !isCompleted) {
      timerId = setInterval(() => {
        setStepRemainingSeconds(prev => {
          if (prev <= 1) {
            const { steps: currentSteps, currentStepIndex: currIdx, soundEnabled: soundOn, autoAdvance: autoOn } = stateRef.current;
            const currentStepItem = currentSteps[currIdx];

            if (soundOn && currentStepItem) {
              playStepChime(currentStepItem.audioCueType || 'wood');
            }
            triggerHaptic('light');

            if (currIdx < currentSteps.length - 1) {
              if (autoOn) {
                const nextIdx = currIdx + 1;
                setCurrentStepIndex(nextIdx);
                return currentSteps[nextIdx]?.suggestedDurationSeconds || 10;
              } else {
                setIsPlaying(false);
                return 0;
              }
            } else {
              // Prayer Completed
              setIsPlaying(false);
              setIsCompleted(true);
              triggerHaptic('heavy');
              if (soundOn) playStepChime('bell');
              try {
                confetti({
                  particleCount: 60,
                  spread: 70,
                  origin: { y: 0.6 }
                });
              } catch {
                // ignore
              }
              return 0;
            }
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerId) clearInterval(timerId);
    };
  }, [isPlaying, isCompleted]);

  const handlePlayPause = () => {
    if (isCompleted) {
      handleReset();
      setIsPlaying(true);
      return;
    }
    const nextPlayState = !isPlaying;
    setIsPlaying(nextPlayState);
    if (nextPlayState && soundEnabled) {
      playStepChime('bell');
    }
  };

  const handleReset = () => {
    setIsPlaying(false);
    setCurrentStepIndex(0);
    setIsCompleted(false);
    if (steps && steps[0]) {
      setStepRemainingSeconds(steps[0].suggestedDurationSeconds);
    }
  };

  const handleNextStep = () => {
    if (currentStepIndex < steps.length - 1) {
      const nextIdx = currentStepIndex + 1;
      setCurrentStepIndex(nextIdx);
      setStepRemainingSeconds(steps[nextIdx].suggestedDurationSeconds);
      if (soundEnabled) playStepChime('wood');
      triggerHaptic('light');
    } else {
      setIsCompleted(true);
      setIsPlaying(false);
    }
  };

  const handlePrevStep = () => {
    if (currentStepIndex > 0) {
      const prevIdx = currentStepIndex - 1;
      setCurrentStepIndex(prevIdx);
      setStepRemainingSeconds(steps[prevIdx].suggestedDurationSeconds);
      if (soundEnabled) playStepChime('wood');
    }
  };

  // Surahs for selection
  const surah1 = QURAN_SURAHS.find(s => s.id === surah1Id) || QURAN_SURAHS[1];
  const surah2 = QURAN_SURAHS.find(s => s.id === surah2Id) || QURAN_SURAHS[2];
  const fatiha = QURAN_SURAHS[0];

  const overallProgress = Math.round(((currentStepIndex + (isCompleted ? 1 : 0)) / Math.max(steps.length, 1)) * 100);

  return (
    <div className="space-y-6">
      {/* Header Info & Mode Switcher */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 p-5 rounded-3xl bg-gradient-to-r from-slate-900 via-[#0d221c] to-slate-900 border border-emerald-800/40 shadow-xl">
        <div>
          <div className="flex items-center gap-2 flex-wrap">
            <h2 className="text-xl md:text-2xl font-bold text-white font-['Amiri'] flex items-center gap-2">
              <Timer className="w-6 h-6 text-amber-400" />
              <span>مساعد الخشوع ومؤقت السور</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-emerald-300 border border-emerald-600/40 font-semibold">
              {mazhabInfo.nameAr}
            </span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-600/40 font-mono">
              توقيت خفيف ومختصر للسور
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            قراءة سورة الفاتحة كاملة في مطلع كل ركعة أولاً، تليها السورة المختارة مع ضبط أركان الركوع والسجود وفق {mazhabInfo.shortName}.
          </p>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {onOpenPrayerFixer && (
            <button
              id="btn-open-prayer-fixer-timer"
              onClick={onOpenPrayerFixer}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold transition-all active:scale-95 shadow-md"
            >
              <ShieldAlert className="w-4 h-4 text-amber-400" />
              <span>مُصْلِح الصلاة</span>
            </button>
          )}

          {/* Action Toggle between Interactive Mode and Surah Browser */}
          <div className="flex items-center gap-2 bg-slate-800/90 p-1 rounded-xl border border-slate-700">
            <button
              id="tab-interactive-timer"
              onClick={() => setActiveTab('interactive')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'interactive'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              المؤقت التفاعلي
            </button>
            <button
              id="tab-surah-reader"
              onClick={() => setActiveTab('surahReader')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                activeTab === 'surahReader'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              مكتبة السور والآيات
            </button>
          </div>
        </div>
      </div>

      {/* GPS Location & Live Prayer Sync Bar for Timer */}
      {location && (
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-950/60 via-slate-900/90 to-emerald-950/60 border border-emerald-700/40 text-xs shadow-md">
          <div className="flex items-center gap-2.5 flex-wrap">
            <div className="p-1.5 rounded-lg bg-emerald-900/80 border border-emerald-500/40 text-emerald-300">
              <Navigation className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-white">تزامن نظام التموضع GPS:</span>
                <span className="text-emerald-300 font-semibold">{location.city}</span>
                <span className="text-slate-400 font-mono text-[11px]">({location.latitude}°N, {location.longitude}°E)</span>
              </div>
              {prayerTimes && (
                <div className="text-[11px] text-slate-300 flex items-center gap-2 mt-0.5">
                  <Clock className="w-3 h-3 text-amber-400" />
                  <span>
                    الصلاة القادمة: <strong className="text-amber-300">{prayerTimes.nextPrayer?.nameAr}</strong> ({prayerTimes.nextPrayer?.formattedTime})
                  </span>
                </div>
              )}
            </div>
          </div>

          {onRefreshGPS && (
            <button
              id="btn-timer-refresh-gps"
              onClick={onRefreshGPS}
              disabled={isLocatingGPS}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-600/70 text-xs font-semibold transition-all hover:text-emerald-300 shadow-sm shrink-0"
              title="تحديث إحداثيات GPS لمؤقت الصلاة"
            >
              {isLocatingGPS ? (
                <RotateCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
              ) : (
                <Navigation className="w-3.5 h-3.5 text-emerald-400" />
              )}
              <span>تحديث موقع GPS</span>
            </button>
          )}
        </div>
      )}

      {/* Prayer & Surah Config Selector Bar */}
      <div className="p-4 md:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {/* 1. Prayer Choice */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              اختر الصلاة ({selectedPrayer.rakahsCount} ركعات)
            </label>
            <select
              id="select-prayer"
              value={selectedPrayerId}
              onChange={(e) => {
                setSelectedPrayerId(e.target.value);
                handleReset();
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {PRAYERS_CONFIG.map(p => {
                const pTime = prayerTimes?.items.find(i => i.id === p.id);
                return (
                  <option key={p.id} value={p.id}>
                    {p.nameAr} ({p.rakahsCount} ركعات){pTime ? ` - ${pTime.formattedTime}` : ''}
                  </option>
                );
              })}
            </select>
            {prayerTimes && (
              <span className="text-[10px] text-emerald-400 mt-1 block">
                الوقت لموقعك: {prayerTimes.items.find(i => i.id === selectedPrayerId)?.formattedTime || '--:--'}
              </span>
            )}
          </div>

          {/* 2. Surah for Rakah 1 */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              سورة الركعة الأولى بعد الفاتحة
            </label>
            <select
              id="select-surah-1"
              value={surah1Id}
              onChange={(e) => {
                setSurah1Id(Number(e.target.value));
                handleReset();
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {QURAN_SURAHS.filter(s => s.id !== 1).map(s => (
                <option key={s.id} value={s.id}>
                  سورة {s.nameAr} ({s.versesCount} آيات - ~{calculateSurahDuration(s, pace)} ثانية)
                </option>
              ))}
            </select>
          </div>

          {/* 3. Surah for Rakah 2 */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              سورة الركعة الثانية بعد الفاتحة
            </label>
            <select
              id="select-surah-2"
              value={surah2Id}
              onChange={(e) => {
                setSurah2Id(Number(e.target.value));
                handleReset();
              }}
              className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              {QURAN_SURAHS.filter(s => s.id !== 1).map(s => (
                <option key={s.id} value={s.id}>
                  سورة {s.nameAr} ({s.versesCount} آيات - ~{calculateSurahDuration(s, pace)} ثانية)
                </option>
              ))}
            </select>
          </div>

          {/* 4. Recitation Pace */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              سرعة التلاوة والتدبر
            </label>
            <div className="grid grid-cols-2 gap-1 bg-slate-800 p-1 rounded-xl border border-slate-700">
              <button
                id="pace-medium"
                onClick={() => setPace('medium')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  pace === 'medium' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="تلاوة معتدلة متوازنة"
              >
                معتدل (متوازن)
              </button>
              <button
                id="pace-slow"
                onClick={() => setPace('slow')}
                className={`py-1.5 text-xs font-semibold rounded-lg transition-all ${
                  pace === 'slow' ? 'bg-emerald-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
                }`}
                title="تلاوة متأنية مع تدبر وترتيل"
              >
                متأنٍ (ترتيل)
              </button>
            </div>
          </div>
        </div>

        {/* Mazhab-specific note chip */}
        <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex items-center justify-between gap-2 flex-wrap text-xs text-slate-300">
          <div className="flex items-center gap-2">
            <Info className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              أحكام الصلاة المطبقة: <strong className="text-emerald-300">{mazhabInfo.nameAr}</strong> — {mazhabInfo.handPostureAr} | {mazhabInfo.qunootRuleAr}
            </span>
          </div>
          <div className="text-amber-300 font-mono font-bold text-xs">
            إجمالي زمن الصلاة التقديري: {Math.floor(totalPrayerDurationSeconds / 60)}د {totalPrayerDurationSeconds % 60}ث
          </div>
        </div>

        {/* Audio and Auto-advance toggles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <span>الصوت والتنبيهات:</span>
            <button
              id="toggle-sound"
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs border transition-all ${
                soundEnabled ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
              <span>{soundEnabled ? 'التنبيه الصوتي مفعّل' : 'صامت'}</span>
            </button>
          </div>

          <button
            id="toggle-auto-advance"
            onClick={() => setAutoAdvance(!autoAdvance)}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-xl text-xs border transition-all ${
              autoAdvance ? 'bg-emerald-950/60 border-emerald-600/50 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
          >
            <span>الانتقال التلقائي بين الأركان: {autoAdvance ? 'مفعّل تلقائي' : 'يدوي بالنقر'}</span>
          </button>
        </div>
      </div>

      {activeTab === 'interactive' ? (
        /* Interactive Live Prayer Execution View */
        <div className="space-y-6">
          {/* Main Active Step Canvas */}
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0e251e] via-[#0c1e19] to-[#091512] border-2 border-emerald-700/50 p-6 md:p-10 shadow-2xl">
            {/* Progress Bar Top */}
            <div className="w-full bg-slate-800/80 rounded-full h-2 mb-6 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-amber-400 h-2 transition-all duration-500 rounded-full"
                style={{ width: `${overallProgress}%` }}
              />
            </div>

            {/* Completion Screen */}
            {isCompleted ? (
              <div className="text-center py-10 space-y-6">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center">
                  <CheckCircle className="w-12 h-12 text-emerald-400" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-3xl md:text-4xl font-bold text-white font-['Amiri']">
                    تقبل الله صلاتكم وطاعتكم
                  </h3>
                  <p className="text-slate-300 text-sm md:text-base max-w-md mx-auto">
                    أتممتم صلاة {selectedPrayer.nameAr} بخشوع وطمأنينة على فقه {mazhabInfo.nameAr}. يستحب الآن الشروع في التعقيبات والأدعية.
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 flex-wrap">
                  <button
                    id="btn-restart-prayer"
                    onClick={handleReset}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-sm border border-slate-700"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>إعادة الصلاة</span>
                  </button>

                  {onNavigateToAthkar && (
                    <button
                      id="btn-go-to-athkar"
                      onClick={onNavigateToAthkar}
                      className="flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-950/50"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>قراءة تعقيبات {mazhabInfo.shortName}</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Active Step Details */
              <div className="space-y-6">
                {/* Step Metadata Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-900/60 pb-4">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-xs font-semibold px-3 py-1 rounded-full bg-emerald-900/60 text-amber-300 border border-emerald-600/40">
                        الركعة {currentStep.rakahNumber} من {selectedPrayer.rakahsCount} • خطوة {currentStepIndex + 1} من {steps.length}
                      </span>
                      {currentStep.mazhabNote && (
                        <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-emerald-300 border border-slate-700">
                          {currentStep.mazhabNote}
                        </span>
                      )}
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white font-['Amiri'] mt-2">
                      {currentStep.nameAr}
                    </h3>
                  </div>

                  {/* Timer Display for Current Step */}
                  <div className="flex items-center gap-3 bg-black/40 px-5 py-2.5 rounded-2xl border border-emerald-500/30">
                    <Timer className="w-6 h-6 text-amber-400 animate-pulse" />
                    <span className="text-3xl md:text-4xl font-bold text-white font-mono">
                      {stepRemainingSeconds}
                    </span>
                    <span className="text-xs text-slate-400 font-medium">ثانية</span>
                  </div>
                </div>

                {/* Arabic Text & Recitation Box */}
                <div className="p-6 md:p-8 rounded-2xl bg-black/30 backdrop-blur-sm border border-emerald-500/20 text-center space-y-4">
                  {currentStep.arabicText ? (
                    <p className="text-2xl md:text-3xl lg:text-4xl font-['Scheherazade_New'] text-amber-100 leading-relaxed tracking-wide select-none">
                      {currentStep.arabicText}
                    </p>
                  ) : (
                    <p className="text-slate-300 text-lg font-['Amiri']">
                      {currentStep.descriptionAr}
                    </p>
                  )}

                  {/* Step Description / Khushu' note */}
                  <p className="text-xs md:text-sm text-emerald-300/80 max-w-xl mx-auto border-t border-emerald-900/40 pt-3">
                    {currentStep.descriptionAr}
                  </p>
                </div>

                {/* Interactive Controls Toolbar */}
                <div className="flex items-center justify-center gap-3 md:gap-4 pt-2">
                  <button
                    id="btn-step-prev"
                    onClick={handlePrevStep}
                    disabled={currentStepIndex === 0}
                    className="p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 disabled:opacity-30 disabled:pointer-events-none transition-all active:scale-95"
                    title="الخطوة السابقة"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  <button
                    id="btn-step-play-pause"
                    onClick={handlePlayPause}
                    className={`flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-base transition-all shadow-xl active:scale-95 ${
                      isPlaying
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-950/50'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/60'
                    }`}
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="w-5 h-5 fill-current" />
                        <span>إيقاف مؤقت</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-5 h-5 fill-current" />
                        <span>{currentStepIndex === 0 && stepRemainingSeconds === currentStep.suggestedDurationSeconds ? 'بدء الصلاة والخشوع' : 'متابعة الصلاة'}</span>
                      </>
                    )}
                  </button>

                  <button
                    id="btn-step-next"
                    onClick={handleNextStep}
                    className="p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-all active:scale-95"
                    title="الخطوة التالية"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>

                  <button
                    id="btn-step-reset"
                    onClick={handleReset}
                    className="p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all active:scale-95"
                    title="إعادة من البداية"
                  >
                    <RotateCcw className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Steps Timeline Horizontal Stepper */}
          <div className="p-4 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              تسلسل خطوات صلاة {selectedPrayer.nameAr} ({mazhabInfo.shortName})
            </h4>

            <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
              {steps.map((step, idx) => {
                const isCurrent = idx === currentStepIndex && !isCompleted;
                const isPast = idx < currentStepIndex || isCompleted;

                return (
                  <button
                    key={step.id}
                    id={`step-chip-${step.id}`}
                    onClick={() => {
                      setCurrentStepIndex(idx);
                      setStepRemainingSeconds(step.suggestedDurationSeconds);
                      setIsPlaying(false);
                    }}
                    className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                      isCurrent
                        ? 'bg-emerald-600 text-white border-emerald-400 shadow-md shadow-emerald-950/50 scale-105'
                        : isPast
                        ? 'bg-slate-800 text-slate-300 border-emerald-800/60'
                        : 'bg-slate-900/60 text-slate-500 border-slate-800 hover:text-slate-300'
                    }`}
                  >
                    <span className="w-4 h-4 rounded-full bg-black/30 flex items-center justify-center text-[10px]">
                      {idx + 1}
                    </span>
                    <span>{step.nameAr}</span>
                    <span className="text-[10px] opacity-70 font-mono">({step.suggestedDurationSeconds}ث)</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* Quran Surahs & Verse Reader Tab */
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Surah Al-Fatiha View */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white font-['Amiri'] text-lg">
                  سورة الفاتحة (أم الكتاب)
                </h3>
                <span className="text-xs text-amber-300 font-semibold px-2 py-0.5 rounded bg-amber-950/60 border border-amber-800/50">
                  واجبة في كل صلاة
                </span>
              </div>
              <div className="space-y-3 font-['Scheherazade_New'] text-xl leading-loose text-slate-100">
                {fatiha.verses.map(v => (
                  <div key={v.number} className="p-2 rounded-lg hover:bg-slate-800/50 transition-all flex items-start gap-2">
                    <span className="text-amber-400 text-sm font-mono mt-1 font-bold">({v.number})</span>
                    <span>{v.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Chosen Second Surah View */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="font-bold text-white font-['Amiri'] text-lg">
                  سورة {surah1.nameAr}
                </h3>
                <span className="text-xs text-emerald-300 font-semibold px-2 py-0.5 rounded bg-emerald-950/60 border border-emerald-800/50">
                  {surah1.versesCount} آيات • {surah1.revelationType}
                </span>
              </div>
              <div className="space-y-3 font-['Scheherazade_New'] text-xl leading-loose text-slate-100">
                {surah1.verses.map(v => (
                  <div key={v.number} className="p-2 rounded-lg hover:bg-slate-800/50 transition-all flex items-start gap-2">
                    <span className="text-amber-400 text-sm font-mono mt-1 font-bold">({v.number})</span>
                    <span>{v.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
