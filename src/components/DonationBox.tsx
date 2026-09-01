import React, { useState, useEffect } from 'react';
import { 
  HeartHandshake, 
  Plus, 
  Building2, 
  CreditCard, 
  Copy, 
  Check, 
  QrCode, 
  Share2, 
  Edit3, 
  Trash2, 
  Calculator, 
  Sparkles, 
  Search, 
  Filter, 
  Smartphone, 
  Globe, 
  Info, 
  FileText, 
  Send, 
  RotateCcw,
  CheckCircle,
  Download,
  Upload,
  Coins,
  ShieldCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BankAccount, DonationCategoryType, DonationTransferNotice } from '../types/prayer';
import { 
  DONATION_CATEGORIES, 
  INITIAL_BANK_ACCOUNTS, 
  SADAQAH_VIRTUES, 
  formatIBAN, 
  generateShareText 
} from '../utils/donationData';
import { triggerHaptic } from '../utils/audioAlerts';
import { AddEditBankAccountModal } from './AddEditBankAccountModal';
import { DonationQrModal } from './DonationQrModal';
import { DonationNoticeModal } from './DonationNoticeModal';

const STORAGE_BANK_ACCOUNTS_KEY = 'motmaen_bank_accounts_v1';
const STORAGE_NOTICES_KEY = 'motmaen_donation_notices_v1';

export const DonationBox: React.FC = () => {
  // State for accounts
  const [accounts, setAccounts] = useState<BankAccount[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BANK_ACCOUNTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_BANK_ACCOUNTS;
  });

  // State for transfer notices
  const [notices, setNotices] = useState<DonationTransferNotice[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTICES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Filter & Search state
  const [activeCategory, setActiveCategory] = useState<DonationCategoryType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSubTab, setActiveSubTab] = useState<'accounts' | 'calculator' | 'notices'>('accounts');

  // Modals state
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState<boolean>(false);
  const [editingAccount, setEditingAccount] = useState<BankAccount | null>(null);
  const [qrModalAccount, setQrModalAccount] = useState<BankAccount | null>(null);
  const [noticeModalAccount, setNoticeModalAccount] = useState<BankAccount | null>(null);

  // Copied feedback state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Zakat Calculator state
  const [zakatTotalWealth, setZakatTotalWealth] = useState<string>('');
  const [zakatCurrency, setZakatCurrency] = useState<string>('SAR');

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_BANK_ACCOUNTS_KEY, JSON.stringify(accounts));
    } catch {
      // ignore
    }
  }, [accounts]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_NOTICES_KEY, JSON.stringify(notices));
    } catch {
      // ignore
    }
  }, [notices]);

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    triggerHaptic('light');
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleShare = (account: BankAccount) => {
    const text = generateShareText(account);
    if (navigator.share) {
      navigator.share({
        title: `حساب تبرع: ${account.purposeTitleAr}`,
        text: text
      }).catch(() => {
        handleCopy(text, `share-${account.id}`);
      });
    } else {
      handleCopy(text, `share-${account.id}`);
    }
  };

  const handleSaveAccount = (accountData: BankAccount) => {
    setAccounts(prev => {
      const existingIdx = prev.findIndex(a => a.id === accountData.id);
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = accountData;
        return updated;
      } else {
        return [accountData, ...prev];
      }
    });
  };

  const handleDeleteAccount = (id: string) => {
    if (window.confirm('هل أنت متأكد من رغبتك في حذف هذا الحساب البنكي من قائمة التبرعات؟')) {
      setAccounts(prev => prev.filter(a => a.id !== id));
      triggerHaptic('medium');
    }
  };

  const handleToggleActive = (id: string) => {
    setAccounts(prev => prev.map(a => a.id === id ? { ...a, isActive: !a.isActive } : a));
    triggerHaptic('light');
  };

  const handleResetDefaultAccounts = () => {
    if (window.confirm('هل ترغب في إعادة تعيين قائمة الحسابات البنكية إلى الحسابات الافتراضية؟')) {
      setAccounts(INITIAL_BANK_ACCOUNTS);
      triggerHaptic('heavy');
    }
  };

  const handleExportJson = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(accounts, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `motmaen_bank_accounts_${Date.now()}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileReader = new FileReader();
    if (e.target.files && e.target.files[0]) {
      fileReader.readAsText(e.target.files[0], "UTF-8");
      fileReader.onload = (event) => {
        try {
          const parsed = JSON.parse(event.target?.result as string);
          if (Array.isArray(parsed)) {
            setAccounts(parsed);
            alert('تم استيراد الحسابات البنكية بنجاح!');
          }
        } catch {
          alert('ملف غير صالح');
        }
      };
    }
  };

  // Filter accounts
  const filteredAccounts = accounts.filter(acc => {
    const matchesCategory = activeCategory === 'all' || acc.category === activeCategory;
    const query = searchQuery.trim().toLowerCase();
    const matchesSearch = !query || 
      acc.bankName.toLowerCase().includes(query) ||
      acc.accountHolder.toLowerCase().includes(query) ||
      acc.iban.toLowerCase().includes(query) ||
      acc.purposeTitleAr.toLowerCase().includes(query) ||
      (acc.country && acc.country.toLowerCase().includes(query)) ||
      (acc.currency && acc.currency.toLowerCase().includes(query));

    return matchesCategory && matchesSearch;
  });

  // Calculate Zakat (2.5% of total liquid wealth)
  const wealthNum = Number(zakatTotalWealth) || 0;
  const zakatAmount = wealthNum * 0.025;

  return (
    <div className="space-y-6">
      {/* Top Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#0a201a] to-slate-900 border border-emerald-800/40 p-6 md:p-8 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <HeartHandshake className="w-6 h-6 text-amber-400" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white font-['Amiri']">
                صندوق التبرعات والصدقات الجارية
              </h2>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 font-bold">
                {accounts.length} حسابات بنكية مسجلة
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
              بوابة مخصصة لاستقبال التبرعات والصدقات وإدارة الحسابات البنكية ومحافظ التحويل اللحظي (آيبان، سويفت، إنستاباي، وغيرها) لوجه الله تعالى.
            </p>
          </div>

          {/* Quick Action: Add Bank Account */}
          <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto">
            <button
              id="btn-add-bank-account"
              onClick={() => {
                setEditingAccount(null);
                setIsAddEditModalOpen(true);
              }}
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs md:text-sm shadow-xl shadow-emerald-950/60 active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>إضافة حساب بنكي جديد</span>
            </button>
          </div>
        </div>

        {/* Quran / Hadith Verse Ribbon */}
        <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex items-center gap-3 text-xs md:text-sm text-amber-200 font-['Amiri'] leading-relaxed">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <p>"{SADAQAH_VIRTUES[0].text}"</p>
            <span className="text-[11px] text-emerald-400 font-sans block mt-0.5">{SADAQAH_VIRTUES[0].source}</span>
          </div>
        </div>

        {/* Sub-tab switcher */}
        <div className="flex items-center gap-2 border-t border-slate-800/80 pt-4 overflow-x-auto no-scrollbar">
          <button
            id="subtab-accounts"
            onClick={() => setActiveSubTab('accounts')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeSubTab === 'accounts'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>الحسابات البنكية المتاحة ({filteredAccounts.length})</span>
          </button>

          <button
            id="subtab-calculator"
            onClick={() => setActiveSubTab('calculator')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeSubTab === 'calculator'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>حاسبة زكاة المال والصدقات</span>
          </button>

          <button
            id="subtab-notices"
            onClick={() => setActiveSubTab('notices')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeSubTab === 'notices'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>سجل إشعارات التحويل ({notices.length})</span>
          </button>
        </div>
      </div>

      {activeSubTab === 'accounts' && (
        <div className="space-y-6">
          {/* Filter and Search Bar */}
          <div className="p-4 md:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-md">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute right-3.5 top-3" />
                <input
                  type="text"
                  id="input-search-banks"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث باسم البنك، المستفيد، رقم الآيبان، أو الغرض..."
                  className="w-full pl-3 pr-10 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white text-xs placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              {/* Management Tools (Export / Import / Reset) */}
              <div className="flex items-center gap-1.5 self-end md:self-auto flex-wrap">
                <button
                  id="btn-export-accounts"
                  onClick={handleExportJson}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 flex items-center gap-1"
                  title="تصدير الحسابات كملف JSON"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">تصدير</span>
                </button>

                <label 
                  htmlFor="input-import-accounts"
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold border border-slate-700 flex items-center gap-1 cursor-pointer"
                  title="استيراد حسابات من ملف JSON"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">استيراد</span>
                  <input
                    type="file"
                    id="input-import-accounts"
                    accept=".json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </label>

                <button
                  id="btn-reset-default-accounts"
                  onClick={handleResetDefaultAccounts}
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-amber-300 text-xs font-semibold border border-slate-700"
                  title="استعادة الحسابات الافتراضية"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {DONATION_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  id={`cat-filter-${cat.id}`}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                    activeCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-700/80'
                  }`}
                >
                  <span>{cat.nameAr}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Accounts Grid */}
          {filteredAccounts.length === 0 ? (
            <div className="text-center py-16 p-8 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto text-slate-500">
                <Building2 className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-slate-300 font-['Amiri']">
                لم يتم العثور على حسابات بنكية مطابقة
              </h3>
              <p className="text-xs text-slate-500 max-w-sm mx-auto">
                يمكنك إضافة حساب بنكي جديد بضغطة زر وتحديد الآيبان والمستفيد.
              </p>
              <button
                onClick={() => {
                  setEditingAccount(null);
                  setIsAddEditModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة حساب بنكي الآن</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredAccounts.map(account => {
                const isIbanCopied = copiedKey === `iban-${account.id}`;
                const isAccNumCopied = copiedKey === `acc-${account.id}`;
                const isSwiftCopied = copiedKey === `swift-${account.id}`;
                const isWalletCopied = copiedKey === `wallet-${account.id}`;
                const isAllCopied = copiedKey === `all-${account.id}`;
                const isShareCopied = copiedKey === `share-${account.id}`;

                return (
                  <div
                    key={account.id}
                    id={`bank-card-${account.id}`}
                    className={`relative rounded-3xl p-5 md:p-6 transition-all space-y-5 border flex flex-col justify-between ${
                      account.isFeatured
                        ? 'bg-gradient-to-br from-slate-900 via-[#0d221c] to-slate-900 border-emerald-600/60 shadow-xl shadow-emerald-950/30 ring-1 ring-emerald-500/30'
                        : 'bg-slate-900/90 border-slate-800 hover:border-slate-700 shadow-md'
                    }`}
                  >
                    {/* Card Header */}
                    <div className="space-y-2.5">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-2xl bg-emerald-950 border border-emerald-700/40 flex items-center justify-center text-emerald-400 shrink-0">
                            <Building2 className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <h3 className="font-bold text-base md:text-lg text-white font-['Amiri']">
                                {account.bankName}
                              </h3>
                              {account.isFeatured && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                                  موصى به
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-emerald-400 font-semibold">
                              {account.purposeTitleAr}
                            </p>
                          </div>
                        </div>

                        {/* Card Options (Edit / Delete) */}
                        <div className="flex items-center gap-1">
                          <button
                            id={`btn-edit-${account.id}`}
                            onClick={() => {
                              setEditingAccount(account);
                              setIsAddEditModalOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                            title="تعديل بيانات الحساب"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>

                          <button
                            id={`btn-delete-${account.id}`}
                            onClick={() => handleDeleteAccount(account.id)}
                            className="p-1.5 rounded-lg bg-slate-800/80 hover:bg-rose-900/60 text-slate-400 hover:text-rose-300 transition-all"
                            title="حذف الحساب"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Account Holder Name */}
                      <div className="p-3 rounded-2xl bg-black/40 border border-emerald-900/30 flex items-center justify-between gap-2">
                        <div className="text-xs">
                          <span className="text-slate-400 block text-[10px]">اسم المستفيد:</span>
                          <span className="text-white font-bold">{account.accountHolder}</span>
                        </div>
                        <button
                          onClick={() => handleCopy(account.accountHolder, `holder-${account.id}`)}
                          className="text-[11px] text-slate-400 hover:text-emerald-300 flex items-center gap-1 bg-slate-800/60 px-2 py-1 rounded-lg"
                        >
                          {copiedKey === `holder-${account.id}` ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          <span>نسخ</span>
                        </button>
                      </div>
                    </div>

                    {/* Bank Details Field List */}
                    <div className="space-y-2.5">
                      {/* IBAN (Primary) */}
                      {account.iban && (
                        <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-1">
                          <div className="flex items-center justify-between text-[11px] text-slate-400">
                            <span>رقم الآيبان الدولي (IBAN):</span>
                            <span className="text-[10px] text-emerald-400 font-bold">{account.currency}</span>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-emerald-300 font-bold text-xs sm:text-sm tracking-wider select-all" dir="ltr">
                              {formatIBAN(account.iban)}
                            </span>
                            <button
                              id={`btn-copy-iban-${account.id}`}
                              onClick={() => handleCopy(account.iban, `iban-${account.id}`)}
                              className="p-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 transition-all flex items-center gap-1 text-xs shrink-0"
                              title="نسخ الآيبان"
                            >
                              {isIbanCopied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                              <span className="text-[10px] font-bold">{isIbanCopied ? 'تم النسخ' : 'نسخ'}</span>
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Account Number & SWIFT */}
                      {(account.accountNumber || account.swiftCode) && (
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                          {account.accountNumber && (
                            <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between gap-1">
                              <div>
                                <span className="text-slate-400 text-[10px] block">رقم الحساب:</span>
                                <span className="font-mono text-slate-200 font-bold text-[11px]" dir="ltr">{account.accountNumber}</span>
                              </div>
                              <button
                                onClick={() => handleCopy(account.accountNumber || '', `acc-${account.id}`)}
                                className="p-1 text-slate-400 hover:text-white"
                                title="نسخ رقم الحساب"
                              >
                                {isAccNumCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          )}

                          {account.swiftCode && (
                            <div className="p-2.5 rounded-xl bg-slate-800/50 border border-slate-700/60 flex items-center justify-between gap-1">
                              <div>
                                <span className="text-slate-400 text-[10px] block">السويفت (SWIFT):</span>
                                <span className="font-mono text-amber-300 font-bold text-[11px]" dir="ltr">{account.swiftCode}</span>
                              </div>
                              <button
                                onClick={() => handleCopy(account.swiftCode || '', `swift-${account.id}`)}
                                className="p-1 text-slate-400 hover:text-white"
                                title="نسخ رمز السويفت"
                              >
                                {isSwiftCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              </button>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Digital Wallet Handle (InstaPay / STC Pay, etc.) */}
                      {account.digitalWalletHandle && account.digitalWalletType && account.digitalWalletType !== 'none' && (
                        <div className="p-2.5 rounded-xl bg-amber-950/30 border border-amber-700/40 flex items-center justify-between gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            <Smartphone className="w-4 h-4 text-amber-400" />
                            <div>
                              <span className="text-slate-300 text-[10px] block">
                                الدفع السريع ({account.digitalWalletType}):
                              </span>
                              <span className="font-bold text-amber-200 font-mono text-[11px]">{account.digitalWalletHandle}</span>
                            </div>
                          </div>
                          <button
                            onClick={() => handleCopy(account.digitalWalletHandle || '', `wallet-${account.id}`)}
                            className="p-1.5 rounded-lg bg-amber-900/40 hover:bg-amber-800/60 text-amber-300 text-[10px] flex items-center gap-1 font-bold"
                          >
                            {isWalletCopied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                            <span>نسخ</span>
                          </button>
                        </div>
                      )}

                      {/* Notes / Instructions */}
                      {account.notesAr && (
                        <p className="text-[11px] text-slate-400 bg-black/20 p-2 rounded-xl border border-slate-800 leading-relaxed">
                          ℹ️ {account.notesAr}
                        </p>
                      )}
                    </div>

                    {/* Card Action Buttons Toolbar */}
                    <div className="pt-3 border-t border-slate-800/80 flex items-center gap-2 flex-wrap">
                      {/* Copy All Details Button */}
                      <button
                        id={`btn-copy-all-${account.id}`}
                        onClick={() => handleCopy(generateShareText(account), `all-${account.id}`)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md active:scale-95"
                      >
                        {isAllCopied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{isAllCopied ? 'تم نسخ التفاصيل' : 'نسخ كامل البيانات'}</span>
                      </button>

                      {/* QR Code Trigger */}
                      <button
                        id={`btn-qr-${account.id}`}
                        onClick={() => setQrModalAccount(account)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all"
                        title="عرض رمز الاستجابة السريعة QR Code"
                      >
                        <QrCode className="w-4 h-4 text-emerald-400" />
                      </button>

                      {/* Share Button */}
                      <button
                        id={`btn-share-${account.id}`}
                        onClick={() => handleShare(account)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-all"
                        title="مشاركة بيانات الحساب"
                      >
                        {isShareCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-amber-400" />}
                      </button>

                      {/* Transfer Notice Trigger */}
                      <button
                        id={`btn-notice-${account.id}`}
                        onClick={() => setNoticeModalAccount(account)}
                        className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/50 transition-all flex items-center gap-1 text-xs font-semibold"
                        title="تأكيد وإشعار تحويل التبرع"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span className="text-[10px] hidden sm:inline">إشعار تحويل</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Subtab: Zakat & Sadaqah Calculator */}
      {activeSubTab === 'calculator' && (
        <div className="p-6 md:p-8 rounded-3xl bg-slate-900/90 border border-emerald-800/40 shadow-xl space-y-6 max-w-3xl mx-auto">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-xl font-['Amiri'] text-white">
                حاسبة زكاة المال والصدقات
              </h3>
              <p className="text-xs text-slate-400">
                حساب مقدار زكاة المال الواجبة (2.5% = ربع العشر) على الأموال النقدية والمدخرات التي حال عليها الحول
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                إجمالي المبلغ النقدي أو المدخرات المحفوظة
              </label>
              <div className="relative">
                <input
                  type="number"
                  id="input-wealth-calc"
                  value={zakatTotalWealth}
                  onChange={(e) => setZakatTotalWealth(e.target.value)}
                  placeholder="0.00"
                  min="0"
                  className="w-full px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-white font-bold text-base placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
                <select
                  value={zakatCurrency}
                  onChange={(e) => setZakatCurrency(e.target.value)}
                  className="absolute left-3 top-2.5 px-2.5 py-1 rounded-xl bg-slate-700 text-amber-300 text-xs font-bold border border-slate-600 focus:outline-none"
                >
                  <option value="SAR">ريال سعودي (SAR)</option>
                  <option value="AED">درهم إماراتي (AED)</option>
                  <option value="KWD">دينار كويتي (KWD)</option>
                  <option value="OMR">ريال عماني (OMR)</option>
                  <option value="EGP">جنيه مصري (EGP)</option>
                  <option value="USD">دولار أمريكي (USD)</option>
                  <option value="EUR">يورو (EUR)</option>
                </select>
              </div>
            </div>

            {/* Calculated Results */}
            {wealthNum > 0 && (
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0c201a] to-slate-900 border border-emerald-600/50 space-y-4 text-center">
                <span className="text-xs text-emerald-400 font-bold block">
                  مقدار الزكاة الواجب إخراجها (2.5%):
                </span>
                <div className="text-3xl md:text-4xl font-extrabold text-amber-300 font-mono">
                  {zakatAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {zakatCurrency}
                </div>
                <p className="text-xs text-slate-400 max-w-md mx-auto">
                  تُدفع للفقراء والمساكين ومصارف الزكاة الثمانية المذكورة في القرآن الكريم.
                </p>

                <div className="pt-2">
                  <button
                    onClick={() => {
                      setActiveSubTab('accounts');
                      setActiveCategory('zakat_khums');
                    }}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95 transition-all"
                  >
                    <Building2 className="w-4 h-4" />
                    <span>تحويل الزكاة إلى أحد الحسابات المعتمدة</span>
                  </button>
                </div>
              </div>
            )}

            {/* Nisab Info */}
            <div className="p-4 rounded-2xl bg-slate-800/60 border border-slate-700/80 text-xs text-slate-300 space-y-2">
              <div className="flex items-center gap-2 font-bold text-amber-300">
                <Info className="w-4 h-4" />
                <span>شروط وجوب زكاة المال:</span>
              </div>
              <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px] leading-relaxed">
                <li>بلوغ النصاب الشرعي (ما يعادل قيمة 85 جراماً من الذهب الخالص عيار 24 تقريباً).</li>
                <li>مرور حول قمري كامل (سنة هجرية كاملة) على امتلاك النصاب دون أن ينقص.</li>
                <li>أن يكون المال زائداً عن الحاجات الأصلية والديون الحالة.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Subtab: Transfer Notices History */}
      {activeSubTab === 'notices' && (
        <div className="p-6 rounded-3xl bg-slate-900/90 border border-slate-800 shadow-xl space-y-5">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-lg font-['Amiri'] text-white">
                سجل إشعارات التحويل والتبرعات الموثقة
              </h3>
              <p className="text-xs text-slate-400">
                قائمة التبرعات التي تم تسجيل إشعار تحويلها على هذا الجهاز
              </p>
            </div>
            {notices.length > 0 && (
              <button
                onClick={() => {
                  if (window.confirm('هل ترغب في مسح سجل الإشعارات؟')) {
                    setNotices([]);
                  }
                }}
                className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
              >
                مسح السجل
              </button>
            )}
          </div>

          {notices.length === 0 ? (
            <div className="text-center py-12 text-slate-500 space-y-2">
              <FileText className="w-10 h-10 mx-auto text-slate-600" />
              <p className="text-xs">لم يتم تسجيل أي إشعار تحويل بعد.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {notices.map(n => (
                <div key={n.id} className="p-4 rounded-2xl bg-slate-800/70 border border-slate-700/80 space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{n.bankName}</span>
                    <span className="text-slate-400 text-[10px]">{n.date}</span>
                  </div>
                  <div className="flex items-center justify-between text-slate-300">
                    <span>المتبرع: <strong className="text-emerald-300">{n.donorName}</strong></span>
                    {n.amount && (
                      <span className="font-bold font-mono text-amber-300">{n.amount} {n.currency}</span>
                    )}
                  </div>
                  {n.referenceNumber && (
                    <div className="text-[10px] text-slate-400 font-mono">
                      المرجع: {n.referenceNumber}
                    </div>
                  )}
                  {n.note && (
                    <p className="text-[11px] text-slate-300 italic border-t border-slate-700/60 pt-1.5">
                      "{n.note}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Modals */}
      <AddEditBankAccountModal
        isOpen={isAddEditModalOpen}
        onClose={() => {
          setIsAddEditModalOpen(false);
          setEditingAccount(null);
        }}
        onSave={handleSaveAccount}
        initialAccount={editingAccount}
      />

      <DonationQrModal
        isOpen={!!qrModalAccount}
        onClose={() => setQrModalAccount(null)}
        account={qrModalAccount}
      />

      <DonationNoticeModal
        isOpen={!!noticeModalAccount}
        onClose={() => setNoticeModalAccount(null)}
        account={noticeModalAccount}
        onSaveNotice={(notice) => setNotices(prev => [notice, ...prev])}
      />
    </div>
  );
};
