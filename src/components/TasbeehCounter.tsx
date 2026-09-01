import React, { useState } from 'react';
import { 
  Sparkles, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  CheckCircle2, 
  Award,
  ChevronRight,
  Heart
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { playStepChime, triggerHaptic } from '../utils/audioAlerts';

interface TasbeehPreset {
  id: string;
  name: string;
  count: number;
  subtitle: string;
  category: string;
}

const PRESETS: TasbeehPreset[] = [
  {
    id: 'zahra',
    name: 'تسبيحة فاطمة الزهراء (ع)',
    count: 100, // 34 Allahu Akbar, 33 Alhamdulillah, 33 Subhanallah
    subtitle: '34 الله أكبر • 33 الحمد لله • 33 سبحان الله',
    category: 'مأثورة'
  },
  {
    id: 'salawat',
    name: 'الصلاة على النبي وآله',
    count: 100,
    subtitle: 'اللهم صل على محمد وآل محمد وعجل فرجهم',
    category: 'عامة'
  },
  {
    id: 'istighfar',
    name: 'الاستغفار',
    count: 70,
    subtitle: 'أستغفر الله ربي وأتوب إليه',
    category: 'عامة'
  },
  {
    id: 'tasbihat_arbaa',
    name: 'الباقيات الصالحات (التسبيحات الأربع)',
    count: 30,
    subtitle: 'سبحان الله والحمد لله ولا إله إلا الله والله أكبر',
    category: 'مأثورة'
  },
  {
    id: 'la_hawla',
    name: 'الحوقلة',
    count: 100,
    subtitle: 'لا حول ولا قوة إلا بالله العلي العظيم',
    category: 'عامة'
  },
  {
    id: 'free',
    name: 'تسبيح مفتوح',
    count: 33,
    subtitle: 'سبحان الله وبحمده سبحان الله العظيم',
    category: 'مخصص'
  }
];

export const TasbeehCounter: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<TasbeehPreset>(PRESETS[0]);
  const [currentCount, setCurrentCount] = useState<number>(0);
  const [totalCycles, setTotalCycles] = useState<number>(0);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  // For Tasbih Fatima Al-Zahra (34 + 33 + 33)
  const getZahraPhase = (count: number) => {
    if (count < 34) return { text: 'اللَّهُ أَكْبَرُ', phase: 1, current: count + 1, total: 34 };
    if (count < 67) return { text: 'الْحَمْدُ لِلَّهِ', phase: 2, current: count - 34 + 1, total: 33 };
    return { text: 'سُبْحَانَ اللَّهِ', phase: 3, current: count - 67 + 1, total: 33 };
  };

  const handleIncrement = () => {
    const nextCount = currentCount + 1;
    triggerHaptic('light');

    if (soundEnabled) {
      playStepChime('wood');
    }

    if (nextCount >= selectedPreset.count) {
      // Completed cycle!
      setCurrentCount(0);
      setTotalCycles(prev => prev + 1);
      triggerHaptic('heavy');
      if (soundEnabled) playStepChime('bell');

      try {
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.6 }
        });
      } catch {
        // ignore
      }
    } else {
      setCurrentCount(nextCount);
    }
  };

  const handleReset = () => {
    setCurrentCount(0);
    setTotalCycles(0);
    triggerHaptic('medium');
  };

  const zahraPhaseInfo = selectedPreset.id === 'zahra' ? getZahraPhase(currentCount) : null;
  const progressPercent = Math.round((currentCount / selectedPreset.count) * 100);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-slate-900 via-[#0a231b] to-slate-900 border border-emerald-800/40 shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-white font-['Amiri'] flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-amber-400" />
            <span>المسبحة الإلكترونية وتسبيح الزهراء عليها السلام</span>
          </h2>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            تسبيح مريح مع ردود فعل لمسية وأصوات نقر هادئة لتثبيت الأجر والطمأنينة.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            id="tasbeeh-sound-toggle"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`p-2 rounded-xl border ${
              soundEnabled ? 'bg-emerald-950/80 border-emerald-600/50 text-emerald-300' : 'bg-slate-800 border-slate-700 text-slate-400'
            }`}
            title="تبديل صوت النقر"
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            id="tasbeeh-reset-btn"
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 active:scale-95"
            title="تصفير العداد"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>تصفير</span>
          </button>
        </div>
      </div>

      {/* Preset Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
        {PRESETS.map(preset => (
          <button
            key={preset.id}
            id={`preset-btn-${preset.id}`}
            onClick={() => {
              setSelectedPreset(preset);
              setCurrentCount(0);
            }}
            className={`p-3 rounded-xl text-right transition-all border ${
              selectedPreset.id === preset.id
                ? 'bg-emerald-950/80 border-emerald-500 shadow-md shadow-emerald-950/50 text-white'
                : 'bg-slate-900/70 hover:bg-slate-800 border-slate-800 text-slate-400'
            }`}
          >
            <span className="text-[10px] px-1.5 py-0.2 rounded bg-slate-800 text-emerald-300 font-mono">
              {preset.count} مرة
            </span>
            <h4 className="font-bold text-xs mt-1 text-slate-100 line-clamp-1">
              {preset.name}
            </h4>
          </button>
        ))}
      </div>

      {/* Central Interactive Click Bead */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-[#0e251e] via-[#091a14] to-[#07130f] border-2 border-emerald-700/40 p-8 md:p-12 text-center shadow-2xl">
        <div className="max-w-md mx-auto space-y-6">
          {/* Active Dhikr Text */}
          <div className="min-h-[90px] flex flex-col items-center justify-center space-y-2">
            {selectedPreset.id === 'zahra' && zahraPhaseInfo ? (
              <>
                <span className="text-xs px-3 py-0.5 rounded-full bg-amber-950/80 text-amber-300 border border-amber-800/50 font-bold">
                  المرحلة {zahraPhaseInfo.phase} من 3: ({zahraPhaseInfo.current} / {zahraPhaseInfo.total})
                </span>
                <h3 className="text-3xl md:text-5xl font-bold font-['Scheherazade_New'] text-amber-200 tracking-wide">
                  {zahraPhaseInfo.text}
                </h3>
              </>
            ) : (
              <>
                <span className="text-xs text-slate-400 font-semibold">
                  {selectedPreset.name}
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-['Amiri'] text-slate-100">
                  {selectedPreset.subtitle}
                </h3>
              </>
            )}
          </div>

          {/* Huge Clickable Tap Area */}
          <div className="relative flex items-center justify-center py-4">
            <button
              id="tasbeeh-main-tap-button"
              onClick={handleIncrement}
              className="group relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-br from-emerald-600 via-teal-700 to-emerald-900 border-4 border-emerald-400/50 shadow-2xl shadow-emerald-950/80 flex flex-col items-center justify-center active:scale-95 transition-transform duration-100 select-none cursor-pointer focus:outline-none"
            >
              {/* Outer decorative ring */}
              <div className="absolute inset-2 rounded-full border border-white/20 pointer-events-none" />
              
              <span className="text-5xl md:text-6xl font-bold font-mono text-white tracking-wider drop-shadow-md">
                {currentCount}
              </span>
              <span className="text-xs font-semibold text-emerald-200 mt-1 uppercase tracking-wider">
                من {selectedPreset.count}
              </span>
              <span className="text-[10px] text-emerald-300/80 mt-2 bg-emerald-950/60 px-3 py-0.5 rounded-full border border-emerald-700/40">
                انقر للتسبيح
              </span>
            </button>
          </div>

          {/* Progress & Completed Cycles */}
          <div className="space-y-3 pt-2">
            <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
              <div
                className="bg-gradient-to-r from-emerald-500 to-amber-400 h-2.5 rounded-full transition-all duration-200"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>التقدم: <strong className="text-white">{progressPercent}%</strong></span>
              <span>الدورات المكتملة (الختمات): <strong className="text-amber-300 font-bold">{totalCycles}</strong></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
