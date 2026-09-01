import React, { useState } from 'react';
import { 
  X, 
  ShieldAlert, 
  HelpCircle, 
  CheckCircle2, 
  Info, 
  AlertTriangle, 
  BookOpen,
  Sparkles,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { AppSettings } from '../types/prayer';
import { PRAYER_ISSUES, SAHW_SUJUD_HOWTO, PrayerIssueRuling } from '../utils/prayerFixerData';

interface PrayerFixerModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AppSettings;
}

export const PrayerFixerModal: React.FC<PrayerFixerModalProps> = ({
  isOpen,
  onClose,
  settings
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [expandedIssueId, setExpandedIssueId] = useState<string | null>(PRAYER_ISSUES[0].id);
  const [activeTab, setActiveTab] = useState<'issues' | 'howto'>('issues');

  if (!isOpen) return null;

  const isJafari = settings.mazhab === 'jafari';

  const filteredIssues = selectedCategory === 'all' 
    ? PRAYER_ISSUES 
    : PRAYER_ISSUES.filter(issue => issue.category === selectedCategory);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl max-h-[90vh] flex flex-col rounded-3xl bg-slate-900 border border-emerald-700/50 shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-slate-800 bg-[#0c1f19]">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-300">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold text-white font-['Amiri']">
                  مُصْلِح الصلاة ودليل الشكوك والسهو
                </h3>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-semibold border ${
                  isJafari 
                    ? 'bg-amber-950/80 text-amber-300 border-amber-700/60' 
                    : 'bg-emerald-950/80 text-emerald-300 border-emerald-700/60'
                }`}>
                  {isJafari ? 'أحكام المذهب الجعفري' : 'أحكام المذهب السني'}
                </span>
              </div>
              <p className="text-xs text-slate-300 mt-0.5">
                حلول وأحكام فقهية سريعة لمعالجة الشك والنسيان والزيادة والنقصان في الصلاة
              </p>
            </div>
          </div>

          <button
            id="btn-close-fixer-modal"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all active:scale-95"
            aria-label="إغلاق"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center gap-2 px-5 pt-3 border-b border-slate-800 bg-slate-900/90">
          <button
            id="tab-fixer-issues"
            onClick={() => setActiveTab('issues')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'issues'
                ? 'border-emerald-500 text-emerald-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>مسائل الشك والسهو الشائعة</span>
          </button>

          <button
            id="tab-fixer-howto"
            onClick={() => setActiveTab('howto')}
            className={`pb-2.5 px-3 text-xs md:text-sm font-bold transition-all border-b-2 flex items-center gap-2 ${
              activeTab === 'howto'
                ? 'border-amber-500 text-amber-300'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>كيفية سجود السهو وصلاة الاحتياط</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4 text-slate-200">
          {activeTab === 'issues' ? (
            <>
              {/* Category Filter Chips */}
              <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
                <button
                  id="filter-all"
                  onClick={() => setSelectedCategory('all')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedCategory === 'all'
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  جميع الحالات ({PRAYER_ISSUES.length})
                </button>
                <button
                  id="filter-doubt"
                  onClick={() => setSelectedCategory('doubt_rakahs')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedCategory === 'doubt_rakahs'
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  الشك في عدد الركعات
                </button>
                <button
                  id="filter-forgot"
                  onClick={() => setSelectedCategory('forgot_element')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedCategory === 'forgot_element'
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  نسيان جزء أو ركن
                </button>
                <button
                  id="filter-extra"
                  onClick={() => setSelectedCategory('extra_element')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                    selectedCategory === 'extra_element'
                      ? 'bg-emerald-600 text-white border-emerald-400'
                      : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-slate-200'
                  }`}
                >
                  الزيادة في الصلاة
                </button>
              </div>

              {/* Issues Accordion */}
              <div className="space-y-3">
                {filteredIssues.map((issue) => {
                  const isExpanded = expandedIssueId === issue.id;
                  const ruling = isJafari ? issue.jafariRuling : issue.sunniRuling;

                  return (
                    <div
                      key={issue.id}
                      className={`rounded-2xl border transition-all overflow-hidden ${
                        isExpanded
                          ? 'bg-slate-850 border-emerald-500/50 shadow-lg'
                          : 'bg-slate-800/60 border-slate-700/80 hover:border-slate-600'
                      }`}
                    >
                      <button
                        id={`btn-issue-${issue.id}`}
                        onClick={() => setExpandedIssueId(isExpanded ? null : issue.id)}
                        className="w-full p-4 flex items-center justify-between gap-3 text-right"
                      >
                        <div className="flex items-start gap-3">
                          <div className="p-2 rounded-xl bg-slate-900 border border-slate-700 text-amber-400 shrink-0 mt-0.5">
                            <AlertTriangle className="w-4 h-4" />
                          </div>
                          <div>
                            <h4 className="font-bold text-sm md:text-base text-white font-['Amiri']">
                              {issue.title}
                            </h4>
                            <p className="text-xs text-slate-400 mt-1">
                              {issue.description}
                            </p>
                          </div>
                        </div>

                        <div className="shrink-0 text-slate-400">
                          {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                        </div>
                      </button>

                      {isExpanded && (
                        <div className="p-4 pt-0 border-t border-slate-700/60 space-y-3 bg-black/20">
                          {/* Main Ruling Box */}
                          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-600/40 space-y-2">
                            <div className="flex items-center gap-2 text-emerald-300 font-bold text-xs md:text-sm">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                              <span>الحكم الشرعي المباشر:</span>
                            </div>
                            <p className="text-sm font-semibold text-white font-['Amiri'] text-lg leading-relaxed">
                              {ruling.solution}
                            </p>
                          </div>

                          {/* Action Details */}
                          <div className="p-3 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300 space-y-2">
                            <p>
                              <strong className="text-amber-300">طريقة التطبيق: </strong>
                              {ruling.details}
                            </p>

                            {/* Tags for requirements */}
                            <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-700/60">
                              {isJafari && 'requiresIhtiyatPrayer' in ruling && ruling.requiresIhtiyatPrayer && (
                                <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[11px] font-bold">
                                  ✓ تجب صلاة الاحتياط ({ruling.ihtiyatType})
                                </span>
                              )}

                              {ruling.requiresSahwSujud && (
                                <span className="px-2 py-0.5 rounded-md bg-teal-500/20 text-teal-300 border border-teal-500/30 text-[11px] font-bold">
                                  ✓ تجب/تستحب سجدتا السهو
                                </span>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            /* How to perform Sahw Sujud & Ihtiyat Prayer Tab */
            <div className="space-y-6">
              {/* Sahw Sujud Instructions */}
              <div className="p-5 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-4">
                <div className="flex items-center gap-2.5 border-b border-slate-700 pb-3">
                  <Sparkles className="w-5 h-5 text-amber-400" />
                  <h4 className="font-bold text-white font-['Amiri'] text-lg">
                    {isJafari ? SAHW_SUJUD_HOWTO.jafari.title : SAHW_SUJUD_HOWTO.sunni.title}
                  </h4>
                </div>

                <div className="space-y-3">
                  {(isJafari ? SAHW_SUJUD_HOWTO.jafari.steps : SAHW_SUJUD_HOWTO.sunni.steps).map((stepText, idx) => (
                    <div key={idx} className="flex items-start gap-3 p-2.5 rounded-xl bg-slate-900/60 border border-slate-800">
                      <span className="w-6 h-6 rounded-full bg-emerald-700/50 text-emerald-300 font-mono text-xs flex items-center justify-center font-bold shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-medium">
                        {stepText}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Special Ja'fari Ihtiyat prayer box */}
              {isJafari && (
                <div className="p-5 rounded-2xl bg-amber-950/30 border border-amber-700/40 space-y-3">
                  <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                    <Info className="w-4 h-4" />
                    <span>كيفية صلاة الاحتياط (المذهب الجعفري):</span>
                  </div>
                  <p className="text-xs md:text-sm text-slate-200 leading-relaxed">
                    بعد التسليم من الصلاة فوراً ينوي صلاة الاحتياط ثم يكبر للإحرام، ويقرأ سورة الفاتحة فقط إخفاتا (ولا يقرأ سورة بعدها)، ثم يركع ويسجد سجدتين ويتشهد ويسلم. وإن كانت ركعتين يقوم بعد السجدتين ويقرأ الفاتحة إخفاتا ثم يركع ويسجد ويتشهد ويسلم.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-800 bg-[#0b141a] flex items-center justify-between">
          <p className="text-[11px] text-slate-400">
            تطبيق مطمئن • الصلاة معراج المؤمن
          </p>
          <button
            id="btn-close-fixer-footer"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all active:scale-95 shadow-md shadow-emerald-950/60"
          >
            فهمت، إغلاق الدليل
          </button>
        </div>
      </div>
    </div>
  );
};
