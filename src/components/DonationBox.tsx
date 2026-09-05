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
  Coins,
  ShieldCheck,
  Upload,
  Lock,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { BankAccount, DonationCategoryType, DonationChannel, DonationTransferNotice } from '../types/prayer';
import { 
  DONATION_CATEGORIES, 
  INITIAL_BANK_ACCOUNTS, 
  DEFAULT_DONATION_CHANNELS,
  SADAQAH_VIRTUES, 
  formatIBAN, 
  generateShareText,
  generateChannelShareText
} from '../utils/donationData';
import { triggerHaptic } from '../utils/audioAlerts';
import { AddEditBankAccountModal } from './AddEditBankAccountModal';
import { DonationQrModal } from './DonationQrModal';
import { DonationNoticeModal } from './DonationNoticeModal';
import { AdminDashboardModal } from './AdminDashboardModal';

const STORAGE_BANK_ACCOUNTS_KEY = 'motmaen_bank_accounts_v1';
const STORAGE_CHANNELS_KEY = 'motmaen_donation_channels_v1';
const STORAGE_NOTICES_KEY = 'motmaen_donation_notices_v1';

export const DonationBox: React.FC = () => {
  // State for donation channels (ZainCash, QiCard, Western Union, Visa/Mastercard, USDT)
  const [channels, setChannels] = useState<DonationChannel[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CHANNELS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return DEFAULT_DONATION_CHANNELS;
  });

  // State for traditional bank accounts
  const [accounts, setAccounts] = useState<BankAccount[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_BANK_ACCOUNTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_BANK_ACCOUNTS;
  });

  // State for transfer notices & receipts
  const [notices, setNotices] = useState<DonationTransferNotice[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_NOTICES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return [];
  });

  // Main Tab Navigation
  const [activeMainTab, setActiveMainTab] = useState<'channels' | 'accounts' | 'calculator' | 'notices'>('channels');

  // Channels Scope Filter
  const [channelsScope, setChannelsScope] = useState<'all' | 'local_iraq' | 'international'>('all');

  // Bank Accounts Filter & Search
  const [activeCategory, setActiveCategory] = useState<DonationCategoryType>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Modals state
  const [isAdminModalOpen, setIsAdminModalOpen] = useState<boolean>(false);
  const [isAddEditModalOpen, setIsAddEditModalOpen] = useState<boolean>(false);
  const [editingAccount, setEditingAccount] = useState<BankAccount | null>(null);

  // QR Modal
  const [qrModalAccount, setQrModalAccount] = useState<BankAccount | null>(null);
  const [qrModalChannel, setQrModalChannel] = useState<DonationChannel | null>(null);

  // Upload Receipt / Notice Modal
  const [noticeModalAccount, setNoticeModalAccount] = useState<BankAccount | null>(null);
  const [noticeModalChannel, setNoticeModalChannel] = useState<DonationChannel | null>(null);
  const [isGeneralNoticeOpen, setIsGeneralNoticeOpen] = useState<boolean>(false);

  // Copied state
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Zakat Calculator state
  const [zakatTotalWealth, setZakatTotalWealth] = useState<string>('');
  const [zakatCurrency, setZakatCurrency] = useState<string>('IQD');

  // Save to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CHANNELS_KEY, JSON.stringify(channels));
    } catch {
      // ignore
    }
  }, [channels]);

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
    setTimeout(() => setCopiedKey(null), 2200);
  };

  const handleShareChannel = (channel: DonationChannel) => {
    const text = generateChannelShareText(channel);
    if (navigator.share) {
      navigator.share({
        title: `بيانات التبرع - ${channel.titleAr}`,
        text: text
      }).catch(() => {});
    } else {
      handleCopy(text, `share-channel-${channel.id}`);
    }
  };

  const handleShareAccount = (account: BankAccount) => {
    const text = generateShareText(account);
    if (navigator.share) {
      navigator.share({
        title: `بيانات التحويل البنكي - ${account.purposeTitleAr}`,
        text: text
      }).catch(() => {});
    } else {
      handleCopy(text, `share-${account.id}`);
    }
  };

  const handleSaveNotice = (notice: DonationTransferNotice) => {
    setNotices(prev => [notice, ...prev]);
    setIsGeneralNoticeOpen(false);
    setNoticeModalAccount(null);
    setNoticeModalChannel(null);
  };

  // Filtered active channels
  const activeChannels = channels.filter(c => c.isActive);
  const localIraqChannels = activeChannels.filter(c => c.scope === 'local_iraq');
  const internationalChannels = activeChannels.filter(c => c.scope === 'international');

  // Filtered accounts
  const filteredAccounts = accounts.filter(account => {
    if (!account.isActive) return false;
    if (activeCategory !== 'all' && account.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        account.bankName.toLowerCase().includes(q) ||
        account.accountHolder.toLowerCase().includes(q) ||
        account.purposeTitleAr.toLowerCase().includes(q) ||
        account.iban.toLowerCase().includes(q) ||
        account.country.toLowerCase().includes(q) ||
        (account.notesAr && account.notesAr.toLowerCase().includes(q))
      );
    }
    return true;
  });

  // Calculate Zakat (2.5% of liquid wealth)
  const wealthNum = Number(zakatTotalWealth) || 0;
  const zakatAmount = wealthNum * 0.025;

  return (
    <div className="space-y-6">
      {/* Top Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-900 via-[#0a201a] to-slate-900 border border-emerald-800/40 p-5 sm:p-7 shadow-2xl space-y-6">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
                <HeartHandshake className="w-6 h-6 text-amber-400" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white font-['Amiri']">
                صندوق التبرعات والصدقات الجارية
              </h2>
              <span className="text-xs px-3 py-1 rounded-full bg-emerald-950/80 text-emerald-300 border border-emerald-700/50 font-bold">
                تبرعات محلية ودولية
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 mt-2 max-w-2xl leading-relaxed">
              بوابة مخصصة لاستقبال ودعم التبرعات والصدقات داخل وخارج العراق عبر (زين كاش، كي كارت، ويسترن يونيون، فيزا وماستركارد، وعملات USDT) مع إمكانية رفع وتأكيد وصولات التحويل.
            </p>
          </div>

          {/* Header Action Buttons */}
          <div className="flex items-center gap-2 flex-wrap w-full lg:w-auto">
            {/* Owner Admin Dashboard Button */}
            <button
              id="btn-open-admin-dashboard"
              onClick={() => {
                setIsAdminModalOpen(true);
                triggerHaptic('medium');
              }}
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold text-xs sm:text-sm transition-all shadow-lg active:scale-95"
              title="لوحة تحكم المالك لتعديل وسائل وأرقام التبرع"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>لوحة تحكم المالك 🔒</span>
            </button>

            {/* General Upload Receipt Button */}
            <button
              id="btn-open-upload-receipt"
              onClick={() => {
                setIsGeneralNoticeOpen(true);
                triggerHaptic('light');
              }}
              className="flex-1 lg:flex-none flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-xs sm:text-sm shadow-xl shadow-emerald-950/60 active:scale-95 transition-all"
            >
              <Upload className="w-4 h-4" />
              <span>رفع وتأكيد وصل التحويل 📄</span>
            </button>
          </div>
        </div>

        {/* Hadith Verse Ribbon */}
        <div className="p-3.5 sm:p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex items-center gap-3 text-xs sm:text-sm text-amber-200 font-['Amiri'] leading-relaxed">
          <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
          <div>
            <p>"{SADAQAH_VIRTUES[0].text}"</p>
            <span className="text-[11px] text-emerald-400 font-sans block mt-0.5">{SADAQAH_VIRTUES[0].source}</span>
          </div>
        </div>

        {/* Main Tab Switcher */}
        <div className="flex items-center gap-2 border-t border-slate-800/80 pt-4 overflow-x-auto no-scrollbar">
          <button
            id="tab-channels"
            onClick={() => setActiveMainTab('channels')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeMainTab === 'channels'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            <span>وسائل التبرع السريع (زين كاش، كي، دولي، USDT)</span>
          </button>

          <button
            id="tab-accounts"
            onClick={() => setActiveMainTab('accounts')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeMainTab === 'accounts'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <Building2 className="w-4 h-4" />
            <span>الحسابات البنكية العامة ({filteredAccounts.length})</span>
          </button>

          <button
            id="tab-calculator"
            onClick={() => setActiveMainTab('calculator')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeMainTab === 'calculator'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>حاسبة زكاة المال والصدقات</span>
          </button>

          <button
            id="tab-notices"
            onClick={() => setActiveMainTab('notices')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
              activeMainTab === 'notices'
                ? 'bg-emerald-600 text-white shadow-md'
                : 'text-slate-400 hover:text-white bg-slate-800/60'
            }`}
          >
            <FileText className="w-4 h-4" />
            <span>سجل وصولات التحويل ({notices.length})</span>
          </button>
        </div>
      </div>

      {/* TAB 1: Fast Donation Channels (Local & International) */}
      {activeMainTab === 'channels' && (
        <div className="space-y-8">
          {/* Scope Filter Buttons */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-900/80 border border-slate-800 w-fit">
            <button
              onClick={() => setChannelsScope('all')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                channelsScope === 'all'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              عرض الكل ({activeChannels.length})
            </button>
            <button
              onClick={() => setChannelsScope('local_iraq')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                channelsScope === 'local_iraq'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🇮🇶 التبرع المحلي (داخل العراق) ({localIraqChannels.length})
            </button>
            <button
              onClick={() => setChannelsScope('international')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                channelsScope === 'international'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🌍 التبرع الدولي (من خارج العراق) ({internationalChannels.length})
            </button>
          </div>

          {/* 1. قسم التبرع المحلي (داخل العراق) */}
          {(channelsScope === 'all' || channelsScope === 'local_iraq') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold text-xs">
                    🇮🇶
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-['Amiri'] text-white">
                      قسم التبرع المحلي (داخل العراق)
                    </h3>
                    <p className="text-xs text-slate-400">
                      الدفع المباشر عبر محفظة زين كاش وبطاقة كي كارت (Qi Card) مع أزرار نسخ فورية
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-full border border-emerald-700/40 font-semibold hidden sm:inline">
                  دينار عراقي (IQD)
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {localIraqChannels.map(channel => (
                  <div 
                    key={channel.id}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/95 to-slate-900 border border-emerald-700/50 p-5 sm:p-6 shadow-xl space-y-4 hover:border-emerald-500/80 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Top Header of Card */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm shadow-md border ${
                            channel.type === 'zain_cash' 
                              ? 'bg-purple-950/80 border-purple-500/60 text-purple-300' 
                              : 'bg-emerald-950/80 border-emerald-500/60 text-emerald-300'
                          }`}>
                            {channel.type === 'zain_cash' ? 'Zain' : 'Qi'}
                          </div>
                          <div>
                            <h4 className="text-base sm:text-lg font-bold font-['Amiri'] text-white">
                              {channel.titleAr}
                            </h4>
                            <span className="text-xs text-slate-400 block">
                              {channel.providerName}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleShareChannel(channel)}
                            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                            title="مشاركة تفاصيل الحساب"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setQrModalChannel(channel);
                              setQrModalAccount(null);
                            }}
                            className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 border border-emerald-700/40 text-emerald-300 transition-all"
                            title="عرض رمز QR"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Number Card with Prominent Copy Button */}
                      <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                        <span className="text-[11px] text-slate-400 font-semibold block">
                          {channel.type === 'zain_cash' ? 'رقم محفظة زين كاش:' : 'رقم بطاقة / حساب كي كارت:'}
                        </span>

                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span 
                            className="text-lg sm:text-xl font-bold font-mono text-emerald-300 tracking-wider select-all" 
                            dir="ltr"
                          >
                            {channel.accountNumber}
                          </span>

                          <button
                            id={`btn-copy-channel-${channel.id}`}
                            onClick={() => handleCopy(channel.accountNumber, `chan-${channel.id}`)}
                            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
                          >
                            {copiedKey === `chan-${channel.id}` ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-white" />
                                <span>تم النسخ!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>نسخ الرقم</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Beneficiary and details */}
                      <div className="space-y-1.5 text-xs text-slate-300">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">اسم المستفيد:</span>
                          <span className="font-semibold text-white">{channel.accountHolder}</span>
                        </div>

                        {channel.secondaryInfo && (
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">المعلومات:</span>
                            <span className="text-slate-300 font-medium">{channel.secondaryInfo}</span>
                          </div>
                        )}

                        {channel.instructionsAr && (
                          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/40 text-[11px] text-slate-300 leading-relaxed">
                            <span className="text-emerald-400 font-bold block mb-0.5">طريقة التحويل:</span>
                            {channel.instructionsAr}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Action: Upload receipt directly for this channel */}
                    <div className="pt-3 border-t border-slate-800/80">
                      <button
                        onClick={() => {
                          setNoticeModalChannel(channel);
                          setNoticeModalAccount(null);
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-emerald-900/50 hover:text-emerald-200 border border-slate-700/80 hover:border-emerald-600/50 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <Upload className="w-3.5 h-3.5 text-emerald-400" />
                        <span>رفع وتأكيد وصل التحويل لهذا الحساب</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 2. قسم التبرع الدولي (من خارج العراق) */}
          {(channelsScope === 'all' || channelsScope === 'international') && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-xl bg-amber-600/20 border border-amber-500/40 flex items-center justify-center text-amber-400 font-bold text-xs">
                    🌍
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold font-['Amiri'] text-white">
                      قسم التبرع الدولي (من خارج العراق)
                    </h3>
                    <p className="text-xs text-slate-400">
                      التحويل من أي دولة عبر (Western Union / Visa & MasterCard / USDT TRC-20 & ERC-20)
                    </p>
                  </div>
                </div>

                <span className="text-[11px] text-amber-300 bg-amber-950/60 px-3 py-1 rounded-full border border-amber-700/40 font-semibold hidden sm:inline">
                  USD & Crypto USDT
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {internationalChannels.map(channel => (
                  <div 
                    key={channel.id}
                    className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900/95 to-slate-900 border border-slate-700/80 p-5 sm:p-6 shadow-xl space-y-4 hover:border-amber-500/60 transition-all flex flex-col justify-between"
                  >
                    <div className="space-y-3">
                      {/* Top Header of Card */}
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <div className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-xs shadow-md border ${
                            channel.type === 'western_union'
                              ? 'bg-yellow-950/80 border-yellow-500/60 text-yellow-300'
                              : channel.type.includes('usdt')
                              ? 'bg-teal-950/80 border-teal-500/60 text-teal-300'
                              : 'bg-indigo-950/80 border-indigo-500/60 text-indigo-300'
                          }`}>
                            {channel.type === 'western_union' ? 'WU' : channel.type.includes('usdt') ? 'USDT' : 'VISA'}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="text-base sm:text-lg font-bold font-['Amiri'] text-white">
                                {channel.titleAr}
                              </h4>
                              {channel.type.includes('usdt') && (
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-950 border border-teal-600/50 text-teal-300 font-mono">
                                  {channel.secondaryInfo?.includes('TRC') ? 'TRC-20' : 'ERC-20'}
                                </span>
                              )}
                            </div>
                            <span className="text-xs text-slate-400 block">
                              {channel.providerName} - العملة: {channel.currency}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleShareChannel(channel)}
                            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                            title="مشاركة تفاصيل الحساب"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => {
                              setQrModalChannel(channel);
                              setQrModalAccount(null);
                            }}
                            className="p-2 rounded-xl bg-amber-950/60 hover:bg-amber-900 border border-amber-700/40 text-amber-300 transition-all"
                            title="عرض رمز QR"
                          >
                            <QrCode className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Number/Wallet Address Box with Prominent Copy Button */}
                      <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                        <span className="text-[11px] text-slate-400 font-semibold block">
                          {channel.type.includes('usdt') 
                            ? 'عنوان محفظة USDT:' 
                            : channel.type === 'western_union' 
                            ? 'هاتف المستلم / رقم المرجع:' 
                            : 'الآيبان الدولي (IBAN) / رقم الحساب:'}
                        </span>

                        <div className="flex items-center justify-between gap-2 flex-wrap">
                          <span 
                            className="text-xs sm:text-sm font-bold font-mono text-emerald-300 tracking-wider break-all select-all flex-1" 
                            dir="ltr"
                          >
                            {channel.accountNumber}
                          </span>

                          <button
                            id={`btn-copy-intl-${channel.id}`}
                            onClick={() => handleCopy(channel.accountNumber, `chan-${channel.id}`)}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-600 hover:bg-amber-500 text-slate-950 text-xs font-bold transition-all shadow-md active:scale-95 shrink-0"
                          >
                            {copiedKey === `chan-${channel.id}` ? (
                              <>
                                <Check className="w-3.5 h-3.5" />
                                <span>تم النسخ!</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>نسخ</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="space-y-1.5 text-xs text-slate-300">
                        <div className="flex items-center justify-between">
                          <span className="text-slate-400">اسم المستلم:</span>
                          <button
                            onClick={() => handleCopy(channel.accountHolder, `holder-${channel.id}`)}
                            className="font-bold text-white hover:text-amber-300 flex items-center gap-1"
                          >
                            <span>{channel.accountHolder}</span>
                            {copiedKey === `holder-${channel.id}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3 text-slate-500" />}
                          </button>
                        </div>

                        {channel.secondaryInfo && (
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">تفاصيل إضافية:</span>
                            <span className="text-amber-300 font-medium">{channel.secondaryInfo}</span>
                          </div>
                        )}

                        {channel.city && (
                          <div className="flex items-center justify-between">
                            <span className="text-slate-400">الدولة والمدينة:</span>
                            <span className="text-slate-200">{channel.country} - {channel.city}</span>
                          </div>
                        )}

                        {channel.instructionsAr && (
                          <div className="p-2.5 rounded-xl bg-slate-800/60 border border-slate-700/40 text-[11px] text-slate-300 leading-relaxed">
                            <span className="text-amber-400 font-bold block mb-0.5">تعليمات التحويل:</span>
                            {channel.instructionsAr}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Bottom Action: Upload receipt */}
                    <div className="pt-3 border-t border-slate-800/80">
                      <button
                        onClick={() => {
                          setNoticeModalChannel(channel);
                          setNoticeModalAccount(null);
                        }}
                        className="w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-amber-950/50 hover:text-amber-200 border border-slate-700/80 hover:border-amber-600/50 text-slate-200 text-xs font-bold transition-all flex items-center justify-center gap-2"
                      >
                        <Upload className="w-3.5 h-3.5 text-amber-400" />
                        <span>رفع صورة الوصل أو إشعار التحويل (MTCN / Hash)</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 2: Standard Bank Accounts */}
      {activeMainTab === 'accounts' && (
        <div className="space-y-6">
          {/* Filter and Search Bar */}
          <div className="p-4 md:p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-4 shadow-md">
            <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search Bar */}
              <div className="relative flex-1">
                <input
                  type="text"
                  id="input-search-accounts"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث بالبنك، اسم المستفيد، الغرض، أو الآيبان..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-slate-800/80 border border-slate-700 text-white text-xs md:text-sm placeholder:text-slate-500 focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
              </div>

              {/* Add Account Button */}
              <button
                id="btn-add-account-tab"
                onClick={() => {
                  setEditingAccount(null);
                  setIsAddEditModalOpen(true);
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-all whitespace-nowrap"
              >
                <Plus className="w-4 h-4" />
                <span>إضافة حساب بنكي</span>
              </button>
            </div>

            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pt-1">
              {DONATION_CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'bg-slate-800/60 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {cat.nameAr}
                </button>
              ))}
            </div>
          </div>

          {/* Accounts Grid */}
          {filteredAccounts.length === 0 ? (
            <div className="text-center py-16 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
              <Building2 className="w-12 h-12 mx-auto text-slate-600" />
              <h4 className="text-lg font-bold text-slate-300 font-['Amiri']">
                لا توجد حسابات بنكية مطابقة
              </h4>
              <p className="text-xs text-slate-500">
                يمكنك إضافة حسابات بنكية جديدة مخصصة لاستقبال الصدقات والتبرعات
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {filteredAccounts.map(account => (
                <div
                  key={account.id}
                  className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-[#0c1e19] to-slate-900 border border-emerald-800/40 p-5 md:p-6 shadow-xl space-y-4 hover:border-emerald-600/70 transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <h4 className="text-lg font-bold font-['Amiri'] text-white">
                            {account.purposeTitleAr}
                          </h4>
                          {account.isFeatured && (
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold">
                              مميز
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-emerald-400 font-semibold mt-0.5">
                          {account.bankName} • {account.country}
                        </p>
                      </div>

                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => handleShareAccount(account)}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                          title="مشاركة بيانات الحساب"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            setQrModalAccount(account);
                            setQrModalChannel(null);
                          }}
                          className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
                          title="عرض كود QR"
                        >
                          <QrCode className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Beneficiary */}
                    <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800/80 space-y-1 text-xs">
                      <span className="text-slate-400 text-[11px] block">اسم المستفيد:</span>
                      <span className="font-semibold text-slate-100 text-sm">{account.accountHolder}</span>
                    </div>

                    {/* IBAN Box with Copy */}
                    <div className="p-3 rounded-2xl bg-slate-950/80 border border-emerald-800/40 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400 text-[11px]">الآيبان الدولي (IBAN):</span>
                        <span className="text-amber-300 font-bold text-[10px]">{account.currency}</span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span 
                          className="font-mono text-xs md:text-sm text-emerald-300 font-bold tracking-wider select-all" 
                          dir="ltr"
                        >
                          {formatIBAN(account.iban)}
                        </span>
                        <button
                          id={`btn-copy-iban-${account.id}`}
                          onClick={() => handleCopy(account.iban, `iban-${account.id}`)}
                          className="p-1.5 rounded-lg bg-emerald-950 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/40 transition-all"
                          title="نسخ الآيبان"
                        >
                          {copiedKey === `iban-${account.id}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </div>

                    {/* Swift / Wallet handles if any */}
                    <div className="flex items-center justify-between text-xs text-slate-400 flex-wrap gap-2">
                      {account.swiftCode && (
                        <span>سويفت: <strong className="font-mono text-slate-200">{account.swiftCode}</strong></span>
                      )}
                      {account.digitalWalletHandle && (
                        <span>محفظة: <strong className="text-emerald-300">{account.digitalWalletHandle}</strong></span>
                      )}
                    </div>
                  </div>

                  {/* Actions footer */}
                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-2">
                    <button
                      onClick={() => {
                        setNoticeModalAccount(account);
                        setNoticeModalChannel(null);
                      }}
                      className="flex-1 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 shadow-md"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>رفع وصل التحويل</span>
                    </button>

                    <button
                      onClick={() => {
                        setEditingAccount(account);
                        setIsAddEditModalOpen(true);
                      }}
                      className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                      title="تعديل"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB 3: Zakat Calculator */}
      {activeMainTab === 'calculator' && (
        <div className="max-w-2xl mx-auto p-6 md:p-8 rounded-3xl bg-slate-900/90 border border-emerald-800/40 space-y-6 shadow-2xl">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-xl font-bold font-['Amiri'] text-white">
                حاسبة زكاة المال وعروض التجارة
              </h3>
              <p className="text-xs text-slate-400">
                احسب نسبة الزكاة الشرعية المقررة (2.5% أو ربع العشر) على أموالك ومقتنياتك
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                إجمالي المال الخاضع للزكاة (المدخرات، السيولة، عروض التجارة):
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  id="input-zakat-wealth"
                  value={zakatTotalWealth}
                  onChange={(e) => setZakatTotalWealth(e.target.value)}
                  placeholder="أدخل المبلغ الإجمالي..."
                  className="flex-1 px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-white font-mono font-bold text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
                <select
                  value={zakatCurrency}
                  onChange={(e) => setZakatCurrency(e.target.value)}
                  className="px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-white text-xs font-bold"
                >
                  <option value="IQD">IQD (دينار عراقي)</option>
                  <option value="USD">USD (دولار أمريكي)</option>
                  <option value="SAR">SAR (ريال سعودي)</option>
                  <option value="EGP">EGP (جنيه مصري)</option>
                  <option value="AED">AED (درهم إماراتي)</option>
                  <option value="EUR">EUR (يورو)</option>
                </select>
              </div>
            </div>

            {/* Result Box */}
            <div className="p-5 rounded-2xl bg-emerald-950/40 border border-emerald-600/40 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>مقدار الزكاة الواجب إخراجها (2.5%):</span>
                <span className="text-emerald-400 font-bold">ربع العُشر</span>
              </div>
              <div className="text-3xl font-bold font-mono text-amber-300 tracking-wide">
                {zakatAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {zakatCurrency}
              </div>
              <p className="text-[11px] text-slate-400 leading-relaxed pt-1">
                تجب الزكاة إذا بلغ المال النصاب (ما يعادل 85 غراماً من الذهب الخالص) وحال عليه الحول الهجري كاملاً وكان فائضاً عن الحاجات الأصلية.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: Uploaded Notices and Receipts History */}
      {activeMainTab === 'notices' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div>
              <h3 className="text-xl font-bold font-['Amiri'] text-white">
                سجل إشعارات ووصولات التحويل ({notices.length})
              </h3>
              <p className="text-xs text-slate-400">
                قائمة بالتبرعات والوصولات التي قمت بتأكيدها داخل التطبيق
              </p>
            </div>

            <button
              onClick={() => setIsGeneralNoticeOpen(true)}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md"
            >
              <Upload className="w-4 h-4" />
              <span>رفع وصل جديد</span>
            </button>
          </div>

          {notices.length === 0 ? (
            <div className="text-center py-16 p-6 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-3">
              <FileText className="w-12 h-12 mx-auto text-slate-600" />
              <h4 className="text-lg font-bold text-slate-300 font-['Amiri']">
                لم تقم بتسجيل أي إشعار أو وصل تحويل بعد
              </h4>
              <p className="text-xs text-slate-500">
                عند تحويل تبرع عبر زين كاش أو كي كارت أو ويسترن يونيون أو البنك، اضغط على "رفع وتأكيد وصل التحويل" لتوثيق تبرعك
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notices.map(notice => (
                <div
                  key={notice.id}
                  className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white font-['Amiri'] text-base">
                      {notice.bankName}
                    </span>
                    <span className="text-slate-400 text-xs">{notice.date}</span>
                  </div>

                  <div className="space-y-1.5 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">المتبرع:</span>
                      <span className="font-bold text-emerald-300">{notice.donorName || 'فاعل خير'}</span>
                    </div>

                    {notice.amount && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">المبلغ:</span>
                        <span className="font-bold font-mono text-amber-300 text-sm">
                          {notice.amount} {notice.currency}
                        </span>
                      </div>
                    )}

                    {notice.referenceNumber && (
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">الرقم المرجعي / MTCN:</span>
                        <span className="font-mono text-slate-200">{notice.referenceNumber}</span>
                      </div>
                    )}

                    {notice.note && (
                      <p className="text-[11px] text-slate-300 italic pt-1 border-t border-slate-800">
                        "{notice.note}"
                      </p>
                    )}
                  </div>

                  {notice.receiptImageUrl && (
                    <div className="pt-2">
                      <span className="text-[10px] text-slate-400 block mb-1">صورة الإيصال المرفقة:</span>
                      <img 
                        src={notice.receiptImageUrl} 
                        alt="وصل التحويل" 
                        className="w-full h-32 object-contain rounded-xl border border-emerald-600/40 bg-black/40"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Admin Dashboard Modal */}
      <AdminDashboardModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        channels={channels}
        onSaveChannels={(updated) => setChannels(updated)}
        onResetChannels={() => setChannels(DEFAULT_DONATION_CHANNELS)}
        notices={notices}
        onUpdateNotices={(updated) => setNotices(updated)}
      />

      {/* Add / Edit Bank Account Modal */}
      <AddEditBankAccountModal
        isOpen={isAddEditModalOpen}
        onClose={() => {
          setIsAddEditModalOpen(false);
          setEditingAccount(null);
        }}
        accountToEdit={editingAccount}
        onSaveAccount={(savedAcc) => {
          const exists = accounts.some(a => a.id === savedAcc.id);
          if (exists) {
            setAccounts(accounts.map(a => a.id === savedAcc.id ? savedAcc : a));
          } else {
            setAccounts([...accounts, savedAcc]);
          }
          setIsAddEditModalOpen(false);
          setEditingAccount(null);
        }}
      />

      {/* Donation QR Modal */}
      <DonationQrModal
        isOpen={!!qrModalAccount || !!qrModalChannel}
        onClose={() => {
          setQrModalAccount(null);
          setQrModalChannel(null);
        }}
        account={qrModalAccount}
        channel={qrModalChannel}
      />

      {/* Donation Notice & Receipt Upload Modal */}
      <DonationNoticeModal
        isOpen={isGeneralNoticeOpen || !!noticeModalAccount || !!noticeModalChannel}
        onClose={() => {
          setIsGeneralNoticeOpen(false);
          setNoticeModalAccount(null);
          setNoticeModalChannel(null);
        }}
        account={noticeModalAccount}
        channel={noticeModalChannel}
        availableChannels={activeChannels}
        onSaveNotice={handleSaveNotice}
      />
    </div>
  );
};
