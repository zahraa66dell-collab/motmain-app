import React, { useState } from 'react';
import { BookOpen, Copy, Check, Sparkles, Filter, Bookmark, Share2 } from 'lucide-react';
import { ATHKAR_LIST } from '../utils/athkarData';
import { AppSettings, AthkarItem, MazhabType } from '../types/prayer';
import { triggerHaptic } from '../utils/audioAlerts';
import { MAZHABS_LIST, getMazhabInfo } from '../utils/mazhabData';

interface AthkarAndDuasProps {
  settings: AppSettings;
}

export const AthkarAndDuas: React.FC<AthkarAndDuasProps> = ({ settings }) => {
  const [activeCategory, setActiveCategory] = useState<string>('current_mazhab');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [completedDhikrs, setCompletedDhikrs] = useState<Record<string, number>>({});

  const mazhabInfo = getMazhabInfo(settings.mazhab);

  const handleCopy = (item: AthkarItem) => {
    navigator.clipboard.writeText(`${item.title}\n\n${item.text}`);
    setCopiedId(item.id);
    triggerHaptic('light');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCountDhikr = (id: string, max: number) => {
    const current = completedDhikrs[id] || 0;
    if (current < max) {
      setCompletedDhikrs(prev => ({ ...prev, [id]: current + 1 }));
      triggerHaptic('light');
    }
  };

  const filteredAthkar = ATHKAR_LIST.filter(item => {
    if (activeCategory === 'all') return Boolean(item.mazhab);
    if (activeCategory === 'current_mazhab') {
      return item.mazhab === settings.mazhab;
    }
    if (activeCategory === 'tasbih_zahra') return item.category === 'tasbih_zahra';
    if (activeCategory === 'general') return item.category === 'general';
    if (activeCategory.startsWith('mazhab_')) {
      const mId = activeCategory.replace('mazhab_', '') as MazhabType;
      return item.mazhab === mId;
    }
    return true;
  });

  const isBrowsingMazhabs = activeCategory === 'all' || activeCategory.startsWith('mazhab_');

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="p-5 md:p-6 rounded-3xl bg-gradient-to-r from-slate-900 via-[#0d221c] to-slate-900 border border-emerald-800/40 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-white font-['Amiri'] flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-amber-400" />
              <span>التعقيبات والأدعية المأثورة</span>
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-900/80 text-emerald-300 border border-emerald-600/40 font-semibold">
              {mazhabInfo.nameAr}
            </span>
          </div>
          <p className="text-xs md:text-sm text-slate-300 mt-1">
            تعقيبات وأدعية ما بعد الصلاة مفصولة لكل مذهب من المذاهب الإسلامية الثمانية على حدة، مع قسم مستقل لتسبيح الزهراء والأذكار العامة.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 bg-slate-800/90 p-1 rounded-2xl border border-slate-700 overflow-x-auto no-scrollbar max-w-full">
          <button
            id="athkar-filter-current"
            onClick={() => setActiveCategory('current_mazhab')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === 'current_mazhab' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            تعقيبات مذهبي ({mazhabInfo.shortName})
          </button>
          <button
            id="athkar-filter-zahra"
            onClick={() => setActiveCategory('tasbih_zahra')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === 'tasbih_zahra' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            تسبيح الزهراء (ع)
          </button>
          <button
            id="athkar-filter-general"
            onClick={() => setActiveCategory('general')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              activeCategory === 'general' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            أذكار عامة
          </button>
          <button
            id="athkar-filter-all"
            onClick={() => setActiveCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              isBrowsingMazhabs ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            تعقيبات كل مذهب
          </button>
        </div>
      </div>

      {/* Mazhab Sub-filters when viewing all mazhabs or a specific mazhab */}
      {isBrowsingMazhabs && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          <span className="text-xs text-slate-400 font-semibold whitespace-nowrap pl-2">اختر المذهب:</span>
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-2.5 py-1 rounded-lg text-xs border whitespace-nowrap transition-all ${
              activeCategory === 'all'
                ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
            }`}
          >
            الكل
          </button>
          {MAZHABS_LIST.map(m => (
            <button
              key={m.id}
              onClick={() => setActiveCategory(`mazhab_${m.id}`)}
              className={`px-2.5 py-1 rounded-lg text-xs border whitespace-nowrap transition-all ${
                activeCategory === `mazhab_${m.id}`
                  ? 'bg-emerald-600 text-white border-emerald-400 font-bold'
                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-300 border-slate-700'
              }`}
            >
              {m.nameAr}
            </button>
          ))}
        </div>
      )}

      {/* Athkar Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredAthkar.map(item => {
          const count = completedDhikrs[item.id] || 0;
          const isDone = count >= item.repetition;
          const itemMazhab = item.mazhab ? getMazhabInfo(item.mazhab) : null;

          return (
            <div
              key={item.id}
              id={`athkar-card-${item.id}`}
              className={`p-5 rounded-3xl bg-slate-900/80 border transition-all space-y-4 ${
                isDone ? 'border-emerald-500/50 bg-emerald-950/20' : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start justify-between gap-3 border-b border-slate-800/80 pb-3">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-bold text-base text-slate-100 font-['Amiri']">
                      {item.title}
                    </h3>
                    {itemMazhab && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 font-semibold">
                        {itemMazhab.shortName}
                      </span>
                    )}
                  </div>
                  {item.reference && (
                    <span className="text-[10px] text-emerald-400">
                      المصدر: {item.reference}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    id={`btn-copy-${item.id}`}
                    onClick={() => handleCopy(item)}
                    className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                    title="نسخ النص"
                  >
                    {copiedId === item.id ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {/* Dhikr Arabic Text */}
              <p className="font-['Scheherazade_New'] text-xl leading-loose text-amber-100/90 text-right">
                {item.text}
              </p>

              {/* Reward/Fadl Note */}
              {item.reward && (
                <p className="text-xs text-emerald-400/80 bg-emerald-950/30 p-2.5 rounded-xl border border-emerald-900/40">
                  {item.reward}
                </p>
              )}

              {/* Repetition Counter */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800/60">
                <span className="text-xs text-slate-400">
                  التكرار المستحب: <strong className="text-white">{item.repetition}</strong> مرة
                </span>

                {item.repetition > 1 && (
                  <button
                    id={`btn-count-${item.id}`}
                    onClick={() => handleCountDhikr(item.id, item.repetition)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                      isDone
                        ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40'
                        : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                    }`}
                  >
                    <span>{count} / {item.repetition}</span>
                    {isDone && <Check className="w-3.5 h-3.5" />}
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
