import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { X, Copy, Check, QrCode, Download, Share2 } from 'lucide-react';
import { BankAccount } from '../types/prayer';
import { formatIBAN, generateShareText } from '../utils/donationData';
import { triggerHaptic } from '../utils/audioAlerts';

interface DonationQrModalProps {
  isOpen: boolean;
  onClose: () => void;
  account: BankAccount | null;
}

export const DonationQrModal: React.FC<DonationQrModalProps> = ({
  isOpen,
  onClose,
  account
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  if (!isOpen || !account) return null;

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    triggerHaptic('light');
    setTimeout(() => setCopiedField(null), 2000);
  };

  // Construct QR Payload text
  const qrPayload = `IBAN:${account.iban}|BANK:${account.bankName}|NAME:${account.accountHolder}|CURRENCY:${account.currency}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-slate-900 border border-emerald-700/60 rounded-3xl p-6 shadow-2xl space-y-5 text-slate-100 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center">
              <QrCode className="w-4 h-4 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-base font-['Amiri'] text-white">
                رمز الاستجابة السريعة (QR Code)
              </h3>
              <p className="text-[11px] text-slate-400">{account.bankName}</p>
            </div>
          </div>

          <button
            id="btn-close-qr-modal"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* QR Code Frame */}
        <div className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-inner border border-slate-200">
          <QRCodeSVG
            value={qrPayload}
            size={200}
            level="H"
            includeMargin={true}
          />
          <p className="text-xs text-slate-700 font-bold mt-2 text-center">
            امسح الرمز عبر تطبيق بنكك لتحويل التبرع مباشرة
          </p>
        </div>

        {/* Account Details Box */}
        <div className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2.5 text-xs">
          <div className="flex items-center justify-between">
            <span className="text-slate-400">المستفيد:</span>
            <span className="font-bold text-white text-left">{account.accountHolder}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-slate-400">الآيبان (IBAN):</span>
            <button
              onClick={() => handleCopy(account.iban, 'iban')}
              className="flex items-center gap-1.5 font-mono text-emerald-300 hover:text-emerald-200 font-bold"
            >
              <span>{formatIBAN(account.iban)}</span>
              {copiedField === 'iban' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>

          {account.accountNumber && (
            <div className="flex items-center justify-between">
              <span className="text-slate-400">رقم الحساب:</span>
              <span className="font-mono text-slate-200 font-bold">{account.accountNumber}</span>
            </div>
          )}

          {account.swiftCode && (
            <div className="flex items-center justify-between">
              <span className="text-slate-400">السويفت كود (SWIFT):</span>
              <span className="font-mono text-amber-300 font-bold">{account.swiftCode}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2">
          <button
            id="btn-copy-all-qr"
            onClick={() => handleCopy(generateShareText(account), 'all')}
            className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md active:scale-95"
          >
            {copiedField === 'all' ? (
              <>
                <Check className="w-4 h-4" />
                <span>تم نسخ جميع البيانات!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                <span>نسخ تفاصيل الحساب بالكامل</span>
              </>
            )}
          </button>

          <button
            id="btn-close-qr-bottom"
            onClick={onClose}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-semibold text-xs transition-all"
          >
            إغلاق
          </button>
        </div>
      </div>
    </div>
  );
};
