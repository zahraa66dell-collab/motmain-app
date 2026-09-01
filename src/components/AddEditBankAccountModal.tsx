import React, { useState, useEffect } from 'react';
import { 
  X, 
  Plus, 
  Building2, 
  CreditCard, 
  User, 
  Globe, 
  Coins, 
  HeartHandshake, 
  Check, 
  Smartphone,
  Info,
  Sparkles
} from 'lucide-react';
import { BankAccount, DonationCategoryType } from '../types/prayer';
import { DONATION_CATEGORIES, POPULAR_CURRENCIES } from '../utils/donationData';
import { triggerHaptic } from '../utils/audioAlerts';

interface AddEditBankAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (account: BankAccount) => void;
  initialAccount?: BankAccount | null;
}

export const AddEditBankAccountModal: React.FC<AddEditBankAccountModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialAccount = null
}) => {
  const [bankName, setBankName] = useState('');
  const [accountHolder, setAccountHolder] = useState('');
  const [iban, setIban] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [swiftCode, setSwiftCode] = useState('');
  const [currency, setCurrency] = useState('SAR');
  const [country, setCountry] = useState('المملكة العربية السعودية');
  const [category, setCategory] = useState<DonationCategoryType>('sadaqah');
  const [purposeTitleAr, setPurposeTitleAr] = useState('');
  const [notesAr, setNotesAr] = useState('');
  const [digitalWalletType, setDigitalWalletType] = useState<BankAccount['digitalWalletType']>('none');
  const [digitalWalletHandle, setDigitalWalletHandle] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  // Reset or fill form when modal opens
  useEffect(() => {
    if (initialAccount) {
      setBankName(initialAccount.bankName);
      setAccountHolder(initialAccount.accountHolder);
      setIban(initialAccount.iban);
      setAccountNumber(initialAccount.accountNumber || '');
      setSwiftCode(initialAccount.swiftCode || '');
      setCurrency(initialAccount.currency);
      setCountry(initialAccount.country);
      setCategory(initialAccount.category);
      setPurposeTitleAr(initialAccount.purposeTitleAr);
      setNotesAr(initialAccount.notesAr || '');
      setDigitalWalletType(initialAccount.digitalWalletType || 'none');
      setDigitalWalletHandle(initialAccount.digitalWalletHandle || '');
      setIsFeatured(initialAccount.isFeatured || false);
    } else {
      setBankName('');
      setAccountHolder('');
      setIban('');
      setAccountNumber('');
      setSwiftCode('');
      setCurrency('SAR');
      setCountry('المملكة العربية السعودية');
      setCategory('sadaqah');
      setPurposeTitleAr('');
      setNotesAr('');
      setDigitalWalletType('none');
      setDigitalWalletHandle('');
      setIsFeatured(false);
    }
    setErrorMessage('');
  }, [initialAccount, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!bankName.trim()) {
      setErrorMessage('يرجى إدخال اسم البنك أو الجهة المصرفية');
      return;
    }
    if (!accountHolder.trim()) {
      setErrorMessage('يرجى إدخال اسم صاحب الحساب (المستفيد)');
      return;
    }
    if (!iban.trim() && !accountNumber.trim() && !digitalWalletHandle.trim()) {
      setErrorMessage('يرجى إدخال رقم الآيبان (IBAN) أو رقم الحساب أو معرف المحفظة');
      return;
    }

    const cleanIban = iban.replace(/\s+/g, '').toUpperCase();
    const resolvedPurpose = purposeTitleAr.trim() || 
      (category === 'app_support' ? 'دعم وتطوير التطبيق' : 
       category === 'orphan_care' ? 'كفالة أيتام ومحتاجين' :
       category === 'mosque_care' ? 'عمارة المساجد والمصاحف' :
       category === 'zakat_khums' ? 'زكاة وصدقات' : 'صدقة جارية');

    const accountData: BankAccount = {
      id: initialAccount ? initialAccount.id : `acc-${Date.now()}`,
      bankName: bankName.trim(),
      accountHolder: accountHolder.trim(),
      iban: cleanIban,
      accountNumber: accountNumber.trim() || undefined,
      swiftCode: swiftCode.trim().toUpperCase() || undefined,
      currency: currency.trim(),
      country: country.trim(),
      category,
      purposeTitleAr: resolvedPurpose,
      notesAr: notesAr.trim() || undefined,
      digitalWalletType,
      digitalWalletHandle: digitalWalletHandle.trim() || undefined,
      isFeatured,
      isActive: true,
      createdAt: initialAccount ? initialAccount.createdAt : Date.now()
    };

    triggerHaptic('heavy');
    onSave(accountData);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-2xl bg-slate-900 border border-emerald-700/60 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 text-slate-100 my-8 animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h3 className="font-bold text-lg md:text-xl font-['Amiri'] text-white">
                {initialAccount ? 'تعديل بيانات الحساب البنكي' : 'إضافة حساب بنكي لاستلام التبرعات'}
              </h3>
              <p className="text-xs text-slate-400">
                يمكنك إضافة أي حساب بنكي محلي أو دولي أو محفظة إلكترونية
              </p>
            </div>
          </div>

          <button
            id="btn-close-add-bank-modal"
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMessage && (
          <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-600/50 text-xs text-rose-300 flex items-center gap-2">
            <Info className="w-4 h-4 text-rose-400 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Row 1: Bank Name & Account Holder */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                اسم البنك أو الجهة المصرفية <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="input-bank-name"
                  value={bankName}
                  onChange={(e) => setBankName(e.target.value)}
                  placeholder="مثال: مصرف الراجحي، بنك مسقط، الأهلي..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                اسم صاحب الحساب / المستفيد <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <input
                  type="text"
                  id="input-account-holder"
                  value={accountHolder}
                  onChange={(e) => setAccountHolder(e.target.value)}
                  placeholder="الاسم الكامل كما يظهر في كشف الحساب"
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Row 2: IBAN */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              رقم الآيبان الدولي (IBAN) <span className="text-emerald-400 text-[11px]">(موصى به للتحويل البنكي)</span>
            </label>
            <input
              type="text"
              id="input-iban"
              value={iban}
              onChange={(e) => setIban(e.target.value.toUpperCase())}
              placeholder="مثال: SA0380000456608010123456 أو EG..."
              dir="ltr"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-emerald-300 font-mono text-xs font-bold placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-left"
            />
          </div>

          {/* Row 3: Account Number & Swift */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                رقم الحساب المصرفي (Account No.)
              </label>
              <input
                type="text"
                id="input-account-number"
                value={accountNumber}
                onChange={(e) => setAccountNumber(e.target.value)}
                placeholder="رقم الحساب المحلي (اختياري)"
                dir="ltr"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-left"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                رمز السويفت (SWIFT / BIC)
              </label>
              <input
                type="text"
                id="input-swift-code"
                value={swiftCode}
                onChange={(e) => setSwiftCode(e.target.value.toUpperCase())}
                placeholder="مثال: RJHISARI (للتحويلات الدولية)"
                dir="ltr"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-amber-300 font-mono text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none text-left"
              />
            </div>
          </div>

          {/* Row 4: Currency & Country */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                عملة الحساب
              </label>
              <select
                id="select-currency"
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                {POPULAR_CURRENCIES.map(curr => (
                  <option key={curr.code} value={curr.code}>
                    {curr.nameAr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                الدولة / المقر
              </label>
              <input
                type="text"
                id="input-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="مثال: المملكة العربية السعودية، سلطنة عمان، الكويت..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Row 5: Category & Purpose */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                تصنيف التبرع / الغرض
              </label>
              <select
                id="select-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as DonationCategoryType)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              >
                {DONATION_CATEGORIES.filter(c => c.id !== 'all').map(c => (
                  <option key={c.id} value={c.id}>
                    {c.nameAr}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                عنوان مخصص للغرض (يظهر للمتبرع)
              </label>
              <input
                type="text"
                id="input-purpose-title"
                value={purposeTitleAr}
                onChange={(e) => setPurposeTitleAr(e.target.value)}
                placeholder="مثال: وقف القرآن الكريم، دعم استضافة التطبيق..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Row 6: Digital Wallet / Instant Pay (Optional) */}
          <div className="p-3.5 rounded-2xl bg-slate-800/60 border border-slate-700/80 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
              <Smartphone className="w-4 h-4" />
              <span>المحافظ الرقمية والتحويل اللحظي (اختياري)</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] text-slate-400 mb-1">
                  نوع المحفظة أو وسيلة الدفع السريع
                </label>
                <select
                  id="select-wallet-type"
                  value={digitalWalletType}
                  onChange={(e) => setDigitalWalletType(e.target.value as BankAccount['digitalWalletType'])}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-medium focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                >
                  <option value="none">لا يوجد (تحويل بنكي تقليدي فقط)</option>
                  <option value="instapay">إنستاباي InstaPay (مصر)</option>
                  <option value="stcpay">STC Pay / STC بنك (السعودية)</option>
                  <option value="vodafone_cash">فودافون كاش Vodafone Cash</option>
                  <option value="zain_cash">زين كاش Zain Cash (العراق/الأردن)</option>
                  <option value="cliq">كليك CliQ (الأردن)</option>
                  <option value="paypal">بايبال PayPal (دولي)</option>
                  <option value="other">أخرى</option>
                </select>
              </div>

              {digitalWalletType !== 'none' && (
                <div>
                  <label className="block text-[11px] text-slate-400 mb-1">
                    معرف الحساب أو رقم المحفظة / Username
                  </label>
                  <input
                    type="text"
                    id="input-wallet-handle"
                    value={digitalWalletHandle}
                    onChange={(e) => setDigitalWalletHandle(e.target.value)}
                    placeholder="مثال: name@instapay أو رقم الهاتف"
                    className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Row 7: Notes */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1.5">
              ملاحظات أو إرشادات للمتبرع (اختياري)
            </label>
            <textarea
              id="input-notes"
              value={notesAr}
              onChange={(e) => setNotesAr(e.target.value)}
              rows={2}
              placeholder="مثال: يرجى كتابة (صدقة جارية) في خانة الملاحظات أثناء التحويل البنكي..."
              className="w-full px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          {/* Featured Checkbox */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="checkbox-featured"
              checked={isFeatured}
              onChange={(e) => setIsFeatured(e.target.checked)}
              className="w-4 h-4 rounded text-emerald-600 bg-slate-800 border-slate-700 focus:ring-emerald-500 cursor-pointer"
            />
            <label htmlFor="checkbox-featured" className="text-xs text-slate-300 cursor-pointer select-none">
              تمييز هذا الحساب كـ <strong className="text-amber-300">حساب رئيسي وموصى به</strong> في أعلى قائمة التبرعات
            </label>
          </div>

          {/* Buttons */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
            <button
              type="button"
              id="btn-cancel-add-bank"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold transition-all"
            >
              إلغاء
            </button>
            <button
              type="submit"
              id="btn-save-bank-account"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-lg shadow-emerald-950/60 active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>{initialAccount ? 'حفظ التعديلات' : 'إضافة الحساب البنكي'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
