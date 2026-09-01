import React, { useState } from 'react';
import { X, Send, CheckCircle, Info, HeartHandshake } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BankAccount, DonationTransferNotice } from '../types/prayer';
import { triggerHaptic } from '../utils/audioAlerts';

interface DonationNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: BankAccount | null;
  onSaveNotice: (notice: DonationTransferNotice) => void;
}

export const DonationNoticeModal: React.FC<DonationNoticeModalProps> = ({
  isOpen,
  onClose,
  account,
  onSaveNotice
}) => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [note, setNote] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen || !account) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const notice: DonationTransferNotice = {
      id: `notice-${Date.now()}`,
      accountId: account.id,
      bankName: account.bankName,
      donorName: donorName.trim() || 'فاعل خير',
      amount: amount ? Number(amount) : undefined,
      currency: account.currency,
      referenceNumber: referenceNumber.trim() || undefined,
      date: new Date().toLocaleDateString('ar-SA'),
      note: note.trim() || undefined,
      timestamp: Date.now()
    };

    onSaveNotice(notice);
    triggerHaptic('heavy');
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 2200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-slate-900 border border-emerald-700/60 rounded-3xl p-6 shadow-2xl space-y-5 text-slate-100 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {isSubmitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border-2 border-emerald-400 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle className="w-10 h-10" />
            </div>
            <h3 className="text-2xl font-bold font-['Amiri'] text-white">
              تقبل الله طاعتكم وصدقتكم!
            </h3>
            <p className="text-xs text-slate-300">
              تم تسجيل إشعار التحويل بنجاح. جزاكم الله خير الجزاء وجعلها في ميزان حسناتكم.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-bold text-base font-['Amiri'] text-white">
                    تأكيد وإشعار تحويل التبرع
                  </h3>
                  <p className="text-[11px] text-slate-400">{account.bankName}</p>
                </div>
              </div>

              <button
                id="btn-close-notice-modal"
                onClick={onClose}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 text-xs text-emerald-300 flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                هذا النموذج اختياري لتسجيل عملية التحويل وتوثيقها لديك ولدى إدارة المشروع لمتابعة الأثر.
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  اسم المتبرع (أو تركه كفاعل خير)
                </label>
                <input
                  type="text"
                  id="input-donor-name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="مثال: فاعل خير / عبد الله"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    المبلغ المحول
                  </label>
                  <div className="relative">
                    <input
                      type="number"
                      id="input-donation-amount"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="0.00"
                      min="1"
                      step="any"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                    <span className="absolute left-3 top-2.5 text-xs text-slate-400 font-bold">
                      {account.currency}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1">
                    الرقم المرجعي للإيصال
                  </label>
                  <input
                    type="text"
                    id="input-donation-ref"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder="رقم الحوالة البنكية"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  دعاء أو ملاحظة خاصة
                </label>
                <textarea
                  id="input-donation-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="دعاء بالبركة أو تخصيص الصدقة لنية معينة..."
                  className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  id="btn-cancel-notice"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  id="btn-submit-notice"
                  className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-950/60 active:scale-95"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>تأكيد الإشعار</span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
