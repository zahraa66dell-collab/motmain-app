import React, { useState, useRef } from 'react';
import { 
  X, 
  Send, 
  CheckCircle, 
  Info, 
  HeartHandshake, 
  Upload, 
  Image as ImageIcon, 
  Trash2, 
  FileCheck 
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BankAccount, DonationChannel, DonationTransferNotice } from '../types/prayer';
import { triggerHaptic } from '../utils/audioAlerts';

interface DonationNoticeModalProps {
  isOpen: boolean;
  onClose: () => void;
  account?: BankAccount | null;
  channel?: DonationChannel | null;
  availableChannels?: DonationChannel[];
  onSaveNotice: (notice: DonationTransferNotice) => void;
}

export const DonationNoticeModal: React.FC<DonationNoticeModalProps> = ({
  isOpen,
  onClose,
  account,
  channel,
  availableChannels = [],
  onSaveNotice
}) => {
  const [donorName, setDonorName] = useState('');
  const [amount, setAmount] = useState<string>('');
  const [currency, setCurrency] = useState<string>(channel?.currency || account?.currency || 'IQD');
  const [referenceNumber, setReferenceNumber] = useState('');
  const [note, setNote] = useState('');
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [selectedChannelId, setSelectedChannelId] = useState<string>(channel?.id || account?.id || '');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const currentChannel = channel || availableChannels.find(c => c.id === selectedChannelId);
  const titleName = currentChannel ? currentChannel.titleAr : account ? account.bankName : 'تبرع عام';

  const handleImageFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      alert('يرجى اختيار ملف صورة صالح (JPG, PNG, WebP)');
      return;
    }
    // Limit to 4MB
    if (file.size > 4 * 1024 * 1024) {
      alert('حجم الصورة كبير جداً، يرجى اختيار صورة أقل من 4 ميجابايت');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setReceiptImage(result);
      triggerHaptic('light');
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleImageFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const notice: DonationTransferNotice = {
      id: `notice-${Date.now()}`,
      accountId: currentChannel?.id || account?.id,
      bankName: currentChannel?.providerName || account?.bankName || 'تبرع عام',
      paymentMethod: currentChannel?.type || 'bank_transfer',
      donorName: donorName.trim() || 'فاعل خير',
      amount: amount ? Number(amount) : undefined,
      currency: currency || currentChannel?.currency || account?.currency || 'IQD',
      referenceNumber: referenceNumber.trim() || undefined,
      date: new Date().toLocaleDateString('ar-SA'),
      note: note.trim() || undefined,
      receiptImageUrl: receiptImage || undefined,
      status: 'pending',
      timestamp: Date.now()
    };

    onSaveNotice(notice);
    triggerHaptic('heavy');
    setIsSubmitted(true);

    try {
      confetti({
        particleCount: 75,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch {
      // ignore
    }

    setTimeout(() => {
      setIsSubmitted(false);
      setReceiptImage(null);
      onClose();
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg bg-slate-900 border border-emerald-700/60 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 text-slate-100 my-6 animate-in zoom-in-95 duration-200"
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
            <p className="text-xs text-slate-300 max-w-sm mx-auto">
              تم إرسال وحفظ إشعار التحويل وصورة الوصل بنجاح. جزاكم الله خير الجزاء وبارك في مالكم وأهليكم.
            </p>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                  <FileCheck className="w-5 h-5 text-amber-400" />
                </div>
                <div>
                  <h3 className="font-bold text-base font-['Amiri'] text-white">
                    رفع وصل وتأكيد تحويل التبرع
                  </h3>
                  <p className="text-[11px] text-slate-400">{titleName}</p>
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

            <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 text-[11px] text-emerald-300 flex items-start gap-2">
              <Info className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>
                يمكنك هنا رفع صورة إشعار أو سكرين شوت الحوالة (زين كاش، كي كارت، ويسترن يونيون MTCN، أو USDT) لتأكيد التبرع والاحتفاظ بالوصل.
              </span>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
              {/* Channel Selector if opened generally */}
              {!channel && !account && availableChannels.length > 0 && (
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    وسيلة أو وجهة التحويل
                  </label>
                  <select
                    value={selectedChannelId}
                    onChange={(e) => {
                      setSelectedChannelId(e.target.value);
                      const ch = availableChannels.find(c => c.id === e.target.value);
                      if (ch) setCurrency(ch.currency);
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-medium"
                  >
                    <option value="">اختر وسيلة التبرع...</option>
                    {availableChannels.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.scope === 'local_iraq' ? '🇮🇶 ' : '🌍 '}
                        {c.titleAr} ({c.currency})
                      </option>
                    ))}
                  </select>
                </div>
              )}

              {/* Upload Receipt Image Box */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  صورة وصل التحويل أو سكرين شوت الدفع (اختياري)
                </label>

                {receiptImage ? (
                  <div className="relative rounded-2xl border border-emerald-500/50 bg-slate-800/80 p-2 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-16 h-16 rounded-xl overflow-hidden bg-black/50 border border-emerald-700/50 shrink-0">
                        <img src={receiptImage} alt="معاينة الوصل" className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <span className="text-emerald-300 font-bold block text-xs flex items-center gap-1">
                          <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                          <span>تم إرفاق صورة الوصل</span>
                        </span>
                        <span className="text-[10px] text-slate-400">جاهزة للإرسال مع إشعار التبرع</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setReceiptImage(null)}
                      className="p-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-800 text-rose-300 transition-all"
                      title="حذف الصورة"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`border-2 border-dashed rounded-2xl p-4 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                      isDragging 
                        ? 'border-emerald-400 bg-emerald-950/40' 
                        : 'border-slate-700 hover:border-emerald-500/60 bg-slate-800/50 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-950/80 border border-emerald-600/40 flex items-center justify-center text-emerald-400">
                      <Upload className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-slate-200 block">
                        اضغط لرفع صورة الوصل أو اسحبها إلى هنا
                      </span>
                      <span className="text-[10px] text-slate-400">
                        يدعم ملفات JPG, PNG, WebP (بحد أقصى 4MB)
                      </span>
                    </div>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        if (e.target.files && e.target.files.length > 0) {
                          handleImageFile(e.target.files[0]);
                        }
                      }}
                    />
                  </div>
                )}
              </div>

              {/* Donor Name */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  اسم المتبرع (أو اتركه كفاعل خير)
                </label>
                <input
                  type="text"
                  id="input-donor-name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  placeholder="مثال: فاعل خير / عبد الله"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              {/* Amount and Reference */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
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
                      className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                    />
                    <span className="absolute left-3 top-2 text-[11px] text-slate-400 font-bold">
                      {currency}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">
                    رقم الحوالة / MTCN / الهاش
                  </label>
                  <input
                    type="text"
                    id="input-donation-ref"
                    value={referenceNumber}
                    onChange={(e) => setReferenceNumber(e.target.value)}
                    placeholder="رقم الإيصال أو الهاش"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none font-mono"
                  />
                </div>
              </div>

              {/* Special Note / Dua */}
              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  دعاء أو نية خاصة
                </label>
                <textarea
                  id="input-donation-note"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={2}
                  placeholder="دعاء بالبركة، أو نية الصدقة لمتوفى أو مريض..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all font-semibold"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  id="btn-submit-donation-notice"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold transition-all shadow-lg shadow-emerald-950/50 flex items-center gap-2"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>إرسال إشعار التبرع</span>
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};
