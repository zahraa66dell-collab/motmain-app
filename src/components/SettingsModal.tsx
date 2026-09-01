import React from 'react';
import { 
  X, 
  Settings, 
  Sparkles, 
  Volume2, 
  Bell, 
  Clock, 
  ShieldCheck, 
  Check,
  BookOpen,
  Info
} from 'lucide-react';
import { 
  AppSettings, 
  AsrJuristicMethod, 
  JafariCalculationMethod, 
  MazhabType, 
  SunniCalculationMethod 
} from '../types/prayer';
import { MAZHABS_LIST, getMazhabInfo } from '../utils/mazhabData';
import { requestNotificationPermission } from '../utils/audioAlerts';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
  onUpdateSettings: (newSettings: Partial<AppSettings>) => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({
  isOpen,
  onClose,
  settings,
  onUpdateSettings
}) => {
  if (!isOpen) return null;

  const currentMazhabInfo = getMazhabInfo(settings.mazhab);

  const handleToggleNotifications = async () => {
    if (!settings.notificationsEnabled) {
      const granted = await requestNotificationPermission();
      onUpdateSettings({ notificationsEnabled: granted });
    } else {
      onUpdateSettings({ notificationsEnabled: false });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 md:p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="w-full max-w-2xl rounded-3xl bg-slate-900 border border-emerald-900/60 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between p-4 md:p-5 border-b border-slate-800 bg-[#0c1e19]">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-emerald-900/60 border border-emerald-700/50 text-emerald-400">
              <Settings className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base md:text-lg text-white font-['Amiri']">
                إعدادات المذاهب الفقهية والمواقيت
              </h3>
              <p className="text-xs text-slate-400">
                اختر مذهبك الفقهي المعتمد لتعديل كيفيات الصلاة والتسبيح والمواقيت
              </p>
            </div>
          </div>

          <button
            id="btn-close-settings-modal"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <div className="p-4 md:p-6 space-y-6 overflow-y-auto">
          {/* 1. All 8 Mazhabs Grid */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-bold text-slate-200">
                اختر المذهب الفقهي المعتمد (8 مذاهب إسلامية)
              </label>
              <span className="text-[11px] text-amber-300 font-semibold">
                المعتمد حالياً: {currentMazhabInfo.nameAr}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {MAZHABS_LIST.map((m) => {
                const isSelected = settings.mazhab === m.id;
                return (
                  <button
                    key={m.id}
                    id={`select-mazhab-${m.id}`}
                    onClick={() => {
                      onUpdateSettings({ 
                        mazhab: m.id,
                        asrMethod: m.asrMethod
                      });
                    }}
                    className={`p-3.5 rounded-2xl text-right border transition-all relative flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-950/60 border-emerald-500 shadow-md shadow-emerald-950/50'
                        : 'bg-slate-800/60 border-slate-700/80 hover:bg-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-1.5">
                          <span className="font-bold text-sm text-white font-['Amiri']">
                            {m.nameAr}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-700/80 text-slate-300">
                            {m.category}
                          </span>
                        </div>
                        {isSelected && (
                          <div className="w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center text-slate-950 font-bold">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </div>
                        )}
                      </div>
                      <p className="text-[10px] text-amber-400/90 font-medium mb-1">
                        {m.imamName}
                      </p>
                      <p className="text-[11px] text-slate-300 line-clamp-2 leading-relaxed">
                        {m.descriptionAr}
                      </p>
                    </div>

                    <div className="mt-2.5 pt-2 border-t border-slate-700/50 flex items-center justify-between text-[10px] text-slate-400">
                      <span>{m.handPostureAr.includes('القبض') ? '• وضع اليدين: القبض' : '• وضع اليدين: السدل'}</span>
                      <span className="text-emerald-400 font-medium">{m.shortName}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Mazhab Detail Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-br from-slate-800/80 to-[#0c1f19] border border-emerald-900/60 space-y-2.5">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs">
              <Info className="w-4 h-4 text-emerald-400" />
              <span>أحكام الصلاة في {currentMazhabInfo.nameAr}:</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-slate-300">
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-amber-300 font-bold block mb-0.5">وضع اليدين (القيام):</span>
                <span>{currentMazhabInfo.handPostureAr}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-amber-300 font-bold block mb-0.5">البسملة والتأمين:</span>
                <span>{currentMazhabInfo.basmalahRuleAr} | {currentMazhabInfo.ameenRuleAr}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-amber-300 font-bold block mb-0.5">القنوت:</span>
                <span>{currentMazhabInfo.qunootRuleAr}</span>
              </div>
              <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
                <span className="text-amber-300 font-bold block mb-0.5">صيغة التسليم:</span>
                <span>{currentMazhabInfo.salamFormulaAr}</span>
              </div>
            </div>
          </div>

          {/* 2. Calculation Methods Detail */}
          {(settings.mazhab === 'jafari' || settings.mazhab === 'ismaili') ? (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-slate-200">
                طريقة الحساب الفلكي
              </label>
              <select
                id="select-jafari-method"
                value={settings.jafariMethod}
                onChange={(e) => onUpdateSettings({ jafariMethod: e.target.value as JafariCalculationMethod })}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                <option value="SISTANI">الشيعة الإمامية الاثنا عشرية (معتمد المرجع السيد السيستاني - زاوية فجر 16° ومغرب 4°)</option>
                <option value="TEHRAN">معهد الجيوفيزياء بجامعة طهران (فجر 17.7° ومغرب 4.5°)</option>
                <option value="LEVA">مركز الأبحاث الفلكية في قم المقدسة (لواء)</option>
              </select>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="block text-xs font-bold text-slate-200">
                  الهيئة الفقهية لحساب المواقيت
                </label>
                <select
                  id="select-sunni-method"
                  value={settings.sunniMethod}
                  onChange={(e) => onUpdateSettings({ sunniMethod: e.target.value as SunniCalculationMethod })}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="MWL">رابطة العالم الإسلامي (Muslim World League)</option>
                  <option value="MAKKAH">جامعة أم القرى - مكة المكرمة</option>
                  <option value="EGYPT">الهيئة المصرية العامة للمساحة</option>
                  <option value="ISNA">الجمعية الإسلامية لأمريكا الشمالية (ISNA)</option>
                  <option value="KARACHI">جامعة العلوم الإسلامية بكراتشي</option>
                  <option value="DUBAI">دائرة الشؤون الإسلامية بدبي</option>
                  <option value="KUWAIT">وزارة الأوقاف والشؤون الإسلامية بالكويت</option>
                  <option value="QATAR">وزارة الأوقاف القطرية</option>
                </select>
              </div>

              {settings.mazhab === 'hanafi' && (
                <div className="p-3 rounded-xl bg-amber-950/30 border border-amber-800/40 text-xs text-amber-300">
                  <span>تم ضبط وقت العصر تلقائياً وفق المذهب الحنفي (عندما يصير ظل كل شيء مثليه).</span>
                </div>
              )}
            </div>
          )}

          {/* 3. Recitation Speed Setting */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-200">
              سرعة تلاوة السور في مؤقت الصلاة والتدبر
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                id="btn-pace-medium"
                onClick={() => onUpdateSettings({ defaultPace: 'medium' })}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  settings.defaultPace === 'medium'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                معتدل (متوازن)
              </button>
              <button
                id="btn-pace-slow"
                onClick={() => onUpdateSettings({ defaultPace: 'slow' })}
                className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                  settings.defaultPace === 'slow'
                    ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                مرتل متأنٍ (تدبر)
              </button>
            </div>
          </div>

          {/* 4. Adhan Audio Sound */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-200">
              صوت منبه الأذان
            </label>
            <select
              id="select-adhan-sound"
              value={settings.adhanAudio}
              onChange={(e) => onUpdateSettings({ adhanAudio: e.target.value as AppSettings['adhanAudio'] })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            >
              <option value="makkah">أذان الحرم المكي الشريف</option>
              <option value="madinah">أذان المسجد النبوي الشريف</option>
              <option value="quds">أذان المسجد الأقصى (القدس الشريف)</option>
              <option value="abdulbasit">أذان الشيخ عبد الباسط عبد الصمد</option>
              <option value="gentle_chime">نغمة جرس إسلامي هادئة</option>
              <option value="silent">صامت (بدون صوت)</option>
            </select>
          </div>

          {/* 5. Notifications Toggle */}
          <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700 flex items-center justify-between">
            <div className="space-y-0.5">
              <span className="font-bold text-xs text-white block">
                إشعارات وتنبيهات الأذان
              </span>
              <span className="text-[11px] text-slate-400 block">
                تلقي إشعار فوري عند دخول وقت كل صلاة
              </span>
            </div>

            <button
              id="btn-toggle-notifications"
              onClick={handleToggleNotifications}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                settings.notificationsEnabled
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-700 text-slate-300'
              }`}
            >
              {settings.notificationsEnabled ? 'مفعّلة' : 'تفعيل'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
