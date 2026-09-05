import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Unlock, 
  ShieldCheck, 
  Save, 
  Plus, 
  Trash2, 
  Edit3, 
  Eye, 
  EyeOff, 
  CheckCircle, 
  AlertCircle, 
  FileText, 
  RotateCcw, 
  Download, 
  Upload, 
  ExternalLink, 
  Image as ImageIcon,
  KeyRound,
  Check,
  Smartphone,
  Globe,
  Coins,
  CreditCard,
  Building2
} from 'lucide-react';
import { DonationChannel, DonationTransferNotice, PaymentMethodType } from '../types/prayer';
import { triggerHaptic } from '../utils/audioAlerts';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  channels: DonationChannel[];
  onSaveChannels: (channels: DonationChannel[]) => void;
  onResetChannels: () => void;
  notices: DonationTransferNotice[];
  onUpdateNotices: (notices: DonationTransferNotice[]) => void;
}

const STORAGE_ADMIN_PIN_KEY = 'motmaen_admin_pin_v1';
const DEFAULT_PIN = 'motmaen2026';

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  channels,
  onSaveChannels,
  onResetChannels,
  notices,
  onUpdateNotices
}) => {
  // Password Authentication State
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [enteredPin, setEnteredPin] = useState<string>('');
  const [pinError, setPinError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState<boolean>(false);

  // Active Admin Tab
  const [activeAdminTab, setActiveAdminTab] = useState<'local' | 'international' | 'receipts' | 'security'>('local');

  // Channel Editing State
  const [editingChannel, setEditingChannel] = useState<DonationChannel | null>(null);
  const [isAddChannelOpen, setIsAddChannelOpen] = useState<boolean>(false);

  // Change Password State
  const [newPassword, setNewPassword] = useState<string>('');
  const [confirmPassword, setConfirmPassword] = useState<string>('');
  const [passwordChangeSuccess, setPasswordChangeSuccess] = useState<boolean>(false);
  const [passwordChangeError, setPasswordChangeError] = useState<string | null>(null);

  // Fullscreen Receipt Image Modal
  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // Saved notification
  const [saveSuccessMessage, setSaveSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const getSavedPin = () => {
    try {
      return localStorage.getItem(STORAGE_ADMIN_PIN_KEY) || DEFAULT_PIN;
    } catch {
      return DEFAULT_PIN;
    }
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const currentPin = getSavedPin();
    if (enteredPin.trim() === currentPin.trim()) {
      setIsAuthenticated(true);
      setPinError(null);
      triggerHaptic('medium');
    } else {
      setPinError('كلمة المرور غير صحيحة، يرجى المحاولة مرة أخرى');
      triggerHaptic('heavy');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setEnteredPin('');
    setPinError(null);
    triggerHaptic('light');
  };

  const handleSaveChannel = (channel: DonationChannel) => {
    const existingIndex = channels.findIndex(c => c.id === channel.id);
    let updated: DonationChannel[];
    if (existingIndex >= 0) {
      updated = [...channels];
      updated[existingIndex] = channel;
    } else {
      updated = [...channels, channel];
    }
    onSaveChannels(updated);
    setEditingChannel(null);
    setIsAddChannelOpen(false);
    triggerHaptic('medium');
    setSaveSuccessMessage('تم حفظ تعديلات وسيلة التبرع بنجاح');
    setTimeout(() => setSaveSuccessMessage(null), 3000);
  };

  const handleDeleteChannel = (id: string) => {
    if (window.confirm('هل أنت متأكد من رغبتك في حذف وسيلة التبرع هذه نهائياً؟')) {
      const updated = channels.filter(c => c.id !== id);
      onSaveChannels(updated);
      triggerHaptic('medium');
    }
  };

  const handleToggleChannelActive = (id: string) => {
    const updated = channels.map(c => c.id === id ? { ...c, isActive: !c.isActive } : c);
    onSaveChannels(updated);
    triggerHaptic('light');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 4) {
      setPasswordChangeError('كلمة المرور يجب ألا تقل عن 4 خانات');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordChangeError('كلمتا المرور غير متطابقتين');
      return;
    }
    try {
      localStorage.setItem(STORAGE_ADMIN_PIN_KEY, newPassword.trim());
      setPasswordChangeSuccess(true);
      setPasswordChangeError(null);
      setNewPassword('');
      setConfirmPassword('');
      triggerHaptic('heavy');
      setTimeout(() => setPasswordChangeSuccess(false), 4000);
    } catch {
      setPasswordChangeError('تعذر حفظ كلمة المرور');
    }
  };

  const handleDeleteNotice = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذا الإشعار والوصل؟')) {
      const updated = notices.filter(n => n.id !== id);
      onUpdateNotices(updated);
      triggerHaptic('light');
    }
  };

  const handleUpdateNoticeStatus = (id: string, status: 'verified' | 'pending' | 'rejected') => {
    const updated = notices.map(n => n.id === id ? { ...n, status } : n);
    onUpdateNotices(updated);
    triggerHaptic('light');
  };

  const localChannels = channels.filter(c => c.scope === 'local_iraq');
  const internationalChannels = channels.filter(c => c.scope === 'international');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-4xl bg-slate-900 border border-emerald-700/60 rounded-3xl shadow-2xl space-y-5 text-slate-100 my-8 max-h-[92vh] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-900 border-b border-emerald-800/40 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/50 flex items-center justify-center text-emerald-400">
              <ShieldCheck className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg sm:text-xl font-bold font-['Amiri'] text-white">
                  لوحة تحكم المالك
                </h3>
                <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-900/60 text-emerald-300 border border-emerald-700/40 font-bold">
                  محمية
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                إدارة أرقام وحسابات التبرع المحلية والدولية ومراجعة وصولات الدفع
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                id="btn-admin-logout"
                onClick={handleLogout}
                className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition-all flex items-center gap-1.5"
                title="تسجيل خروج من لوحة التحكم"
              >
                <Unlock className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">قفل اللوحة</span>
              </button>
            )}

            <button
              id="btn-close-admin-modal"
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Save success toast */}
        {saveSuccessMessage && (
          <div className="mx-5 p-3 rounded-xl bg-emerald-950/80 border border-emerald-500/50 text-emerald-200 text-xs flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{saveSuccessMessage}</span>
          </div>
        )}

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {!isAuthenticated ? (
            /* Login View */
            <div className="max-w-md mx-auto py-8 text-center space-y-5">
              <div className="w-16 h-16 rounded-3xl bg-emerald-950/80 border border-emerald-600/50 flex items-center justify-center mx-auto text-amber-400 shadow-xl">
                <Lock className="w-8 h-8" />
              </div>

              <div>
                <h4 className="text-xl font-bold font-['Amiri'] text-white">
                  تسجيل الدخول للوحة تحكم المالك
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  أدخل كلمة السر الخاصة بالمالك للوصول لتعديل بيانات التبرع وإدارتها
                </p>
              </div>

              <form onSubmit={handleLogin} className="space-y-4 text-right">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                    كلمة السر (Admin Password)
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      id="input-admin-password"
                      value={enteredPin}
                      onChange={(e) => {
                        setEnteredPin(e.target.value);
                        setPinError(null);
                      }}
                      placeholder="أدخل كلمة سر لوحة الإدارة..."
                      autoFocus
                      className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-800 border border-slate-700 text-white text-sm focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute left-3 top-3 text-slate-400 hover:text-slate-200"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {pinError && (
                    <p className="text-xs text-rose-400 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{pinError}</span>
                    </p>
                  )}
                  <p className="text-[11px] text-slate-500 mt-2 text-center">
                    (كلمة السر الافتراضية الأولية: <strong className="text-emerald-400 font-mono">motmaen2026</strong> - يمكن تغييرها لاحقاً من داخل اللوحة)
                  </p>
                </div>

                <button
                  type="submit"
                  id="btn-submit-admin-login"
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 hover:from-emerald-500 hover:to-teal-600 text-white font-bold text-sm shadow-xl shadow-emerald-950/60 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <KeyRound className="w-4 h-4" />
                  <span>دخول لوحة الإدارة</span>
                </button>
              </form>
            </div>
          ) : (
            /* Dashboard View */
            <div className="space-y-6">
              {/* Navigation Tabs inside Admin */}
              <div className="flex items-center gap-1.5 border-b border-slate-800 pb-3 overflow-x-auto no-scrollbar">
                <button
                  id="admin-tab-local"
                  onClick={() => {
                    setActiveAdminTab('local');
                    setEditingChannel(null);
                    setIsAddChannelOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeAdminTab === 'local'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>التبرع المحلي داخل العراق ({localChannels.length})</span>
                </button>

                <button
                  id="admin-tab-intl"
                  onClick={() => {
                    setActiveAdminTab('international');
                    setEditingChannel(null);
                    setIsAddChannelOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeAdminTab === 'international'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>التبرع الدولي خارج العراق ({internationalChannels.length})</span>
                </button>

                <button
                  id="admin-tab-receipts"
                  onClick={() => {
                    setActiveAdminTab('receipts');
                    setEditingChannel(null);
                    setIsAddChannelOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeAdminTab === 'receipts'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>وصولات التحويل المرسلة ({notices.length})</span>
                </button>

                <button
                  id="admin-tab-security"
                  onClick={() => {
                    setActiveAdminTab('security');
                    setEditingChannel(null);
                    setIsAddChannelOpen(false);
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    activeAdminTab === 'security'
                      ? 'bg-emerald-600 text-white shadow-md'
                      : 'bg-slate-800/80 text-slate-400 hover:text-white'
                  }`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  <span>أمان اللوحة والنسخ الاحتياطي</span>
                </button>
              </div>

              {/* Sub-View: Local Channels (Iraq) */}
              {activeAdminTab === 'local' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="font-bold text-base text-white font-['Amiri']">
                        وسائل التبرع المحلية داخل العراق
                      </h4>
                      <p className="text-xs text-slate-400">
                        تعديل أرقام محافظ زين كاش وبطاقات كي كارت وأسماء المستلمين
                      </p>
                    </div>

                    <button
                      id="btn-admin-add-local-channel"
                      onClick={() => {
                        setEditingChannel({
                          id: `chan-local-${Date.now()}`,
                          type: 'zain_cash',
                          scope: 'local_iraq',
                          titleAr: 'محفظة زين كاش جديدة',
                          providerName: 'زين كاش العراق',
                          accountNumber: '',
                          accountHolder: 'مشروع مطمئن',
                          country: 'العراق',
                          currency: 'IQD',
                          instructionsAr: 'افتح تطبيق زين كاش وأرسل المبلغ للرقم الموضح',
                          isActive: true,
                          isFeatured: false,
                          order: localChannels.length + 1
                        });
                        setIsAddChannelOpen(true);
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة وسيلة دفع محلية</span>
                    </button>
                  </div>

                  {localChannels.map(channel => (
                    <div 
                      key={channel.id}
                      className="p-4 sm:p-5 rounded-2xl bg-slate-800/70 border border-slate-700/80 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-emerald-950 border border-emerald-600/50 flex items-center justify-center text-emerald-300 font-bold text-xs">
                            {channel.type === 'zain_cash' ? 'زين' : 'كي'}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="font-bold text-sm text-white">{channel.titleAr}</h5>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${channel.isActive ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/40' : 'bg-slate-700 text-slate-400'}`}>
                                {channel.isActive ? 'مفعلة' : 'معطلة'}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400">{channel.providerName} - {channel.currency}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleToggleChannelActive(channel.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                              channel.isActive
                                ? 'bg-amber-950/40 text-amber-300 hover:bg-amber-900/60 border border-amber-700/40'
                                : 'bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-700/40'
                            }`}
                          >
                            {channel.isActive ? 'تعطيل' : 'تفعيل'}
                          </button>
                          <button
                            onClick={() => {
                              setEditingChannel(channel);
                              setIsAddChannelOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 transition-all"
                            title="تعديل"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteChannel(channel.id)}
                            className="p-1.5 rounded-lg bg-slate-700 hover:bg-rose-900/60 text-rose-300 transition-all"
                            title="حذف"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                        <div>
                          <span className="text-slate-400 text-[10px] block">رقم المحفظة / الحساب:</span>
                          <span className="font-mono text-emerald-300 font-bold text-sm tracking-wider" dir="ltr">
                            {channel.accountNumber}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[10px] block">اسم المستفيد:</span>
                          <span className="font-semibold text-slate-200">{channel.accountHolder}</span>
                        </div>
                        {channel.instructionsAr && (
                          <div className="sm:col-span-2 pt-1 border-t border-slate-800 text-[11px] text-slate-300">
                            <strong>الإرشادات: </strong>{channel.instructionsAr}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub-View: International Channels */}
              {activeAdminTab === 'international' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="font-bold text-base text-white font-['Amiri']">
                        وسائل التبرع الدولية من خارج العراق
                      </h4>
                      <p className="text-xs text-slate-400">
                        إدارة حسابات ويسترن يونيون، فيزا وماستركارد، وعملة USDT (TRC-20 & ERC-20)
                      </p>
                    </div>

                    <button
                      id="btn-admin-add-intl-channel"
                      onClick={() => {
                        setEditingChannel({
                          id: `chan-intl-${Date.now()}`,
                          type: 'western_union',
                          scope: 'international',
                          titleAr: 'وسيلة تبرع دولية جديدة',
                          providerName: 'حوالة دولية',
                          accountNumber: '',
                          accountHolder: '',
                          country: 'العراق (Iraq)',
                          city: 'بغداد (Baghdad)',
                          currency: 'USD',
                          instructionsAr: 'تفاصيل التحويل الدولي',
                          isActive: true,
                          isFeatured: false,
                          order: internationalChannels.length + 1
                        });
                        setIsAddChannelOpen(true);
                      }}
                      className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>إضافة وسيلة دولية</span>
                    </button>
                  </div>

                  {internationalChannels.map(channel => (
                    <div 
                      key={channel.id}
                      className="p-4 sm:p-5 rounded-2xl bg-slate-800/70 border border-slate-700/80 space-y-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-9 h-9 rounded-xl bg-amber-950/60 border border-amber-600/50 flex items-center justify-center text-amber-300 font-bold text-xs">
                            {channel.type === 'western_union' ? 'WU' : channel.type.includes('usdt') ? 'USDT' : 'VISA'}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="font-bold text-sm text-white">{channel.titleAr}</h5>
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${channel.isActive ? 'bg-emerald-900/60 text-emerald-300 border border-emerald-700/40' : 'bg-slate-700 text-slate-400'}`}>
                                {channel.isActive ? 'مفعلة' : 'معطلة'}
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400">{channel.providerName} - {channel.currency}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            onClick={() => handleToggleChannelActive(channel.id)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-all ${
                              channel.isActive
                                ? 'bg-amber-950/40 text-amber-300 hover:bg-amber-900/60 border border-amber-700/40'
                                : 'bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/60 border border-emerald-700/40'
                            }`}
                          >
                            {channel.isActive ? 'تعطيل' : 'تفعيل'}
                          </button>
                          <button
                            onClick={() => {
                              setEditingChannel(channel);
                              setIsAddChannelOpen(true);
                            }}
                            className="p-1.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-200 transition-all"
                            title="تعديل"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleDeleteChannel(channel.id)}
                            className="p-1.5 rounded-lg bg-slate-700 hover:bg-rose-900/60 text-rose-300 transition-all"
                            title="حذف"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs bg-slate-900/60 p-3 rounded-xl border border-slate-700/50">
                        <div className="sm:col-span-2">
                          <span className="text-slate-400 text-[10px] block">الرقم / الحساب / عنوان المحفظة:</span>
                          <span className="font-mono text-emerald-300 font-bold text-xs sm:text-sm tracking-wider break-all select-all" dir="ltr">
                            {channel.accountNumber}
                          </span>
                        </div>
                        <div>
                          <span className="text-slate-400 text-[10px] block">اسم المستفيد:</span>
                          <span className="font-semibold text-slate-200">{channel.accountHolder}</span>
                        </div>
                        {channel.secondaryInfo && (
                          <div>
                            <span className="text-slate-400 text-[10px] block">معلومات إضافية:</span>
                            <span className="text-amber-300 font-medium">{channel.secondaryInfo}</span>
                          </div>
                        )}
                        {channel.instructionsAr && (
                          <div className="sm:col-span-2 pt-1 border-t border-slate-800 text-[11px] text-slate-300">
                            <strong>الإرشادات: </strong>{channel.instructionsAr}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Sub-View: Receipts & Transfer Notices */}
              {activeAdminTab === 'receipts' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between flex-wrap gap-2">
                    <div>
                      <h4 className="font-bold text-base text-white font-['Amiri']">
                        وصولات التحويل وإشعارات المتبرعين ({notices.length})
                      </h4>
                      <p className="text-xs text-slate-400">
                        مراجعة صور إيصالات الدفع والتأكد من مبالغ التبرعات الواردة
                      </p>
                    </div>

                    {notices.length > 0 && (
                      <button
                        onClick={() => {
                          if (window.confirm('هل أنت متأكد من رغبتك في مسح كافة الوصولات؟')) {
                            onUpdateNotices([]);
                          }
                        }}
                        className="text-xs text-rose-400 hover:text-rose-300 font-semibold"
                      >
                        مسح كافة الإشعارات
                      </button>
                    )}
                  </div>

                  {notices.length === 0 ? (
                    <div className="text-center py-12 p-6 rounded-2xl bg-slate-800/40 border border-slate-800 space-y-2">
                      <FileText className="w-10 h-10 mx-auto text-slate-600" />
                      <h5 className="font-bold text-slate-300 text-sm">لا توجد وصولات محولة بعد</h5>
                      <p className="text-xs text-slate-500">
                        ستظهر هنا كافة الإيصالات المرفوعة من المتبرعين مع صورها وأرقام الحوالات
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {notices.map(notice => (
                        <div 
                          key={notice.id}
                          className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-3 flex flex-col justify-between"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-bold text-white font-['Amiri'] text-sm">
                                {notice.bankName}
                              </span>
                              <span className="text-slate-400 text-[10px]">{notice.date}</span>
                            </div>

                            <div className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs space-y-1">
                              <div className="flex items-center justify-between">
                                <span className="text-slate-400 text-[11px]">المتبرع:</span>
                                <span className="font-bold text-emerald-300">{notice.donorName || 'فاعل خير'}</span>
                              </div>
                              {notice.amount && (
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400 text-[11px]">المبلغ المحول:</span>
                                  <span className="font-bold font-mono text-amber-300 text-sm">
                                    {notice.amount} {notice.currency}
                                  </span>
                                </div>
                              )}
                              {notice.referenceNumber && (
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-400 text-[11px]">الرقم المرجعي / MTCN:</span>
                                  <span className="font-mono text-slate-200 font-bold select-all" dir="ltr">
                                    {notice.referenceNumber}
                                  </span>
                                </div>
                              )}
                              {notice.note && (
                                <p className="text-[11px] text-slate-300 italic pt-1 border-t border-slate-800">
                                  "{notice.note}"
                                </p>
                              )}
                            </div>

                            {/* Attached Receipt Image Thumbnail */}
                            {notice.receiptImageUrl ? (
                              <div className="space-y-1">
                                <span className="text-[10px] text-slate-400 font-semibold block">
                                  صورة وصل التحويل المرفقة:
                                </span>
                                <div 
                                  onClick={() => setPreviewImage(notice.receiptImageUrl || null)}
                                  className="relative group cursor-pointer overflow-hidden rounded-xl border border-emerald-600/40 bg-black/40 h-36 flex items-center justify-center"
                                >
                                  <img 
                                    src={notice.receiptImageUrl} 
                                    alt="وصل التحويل" 
                                    className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                                  />
                                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 text-xs text-white font-bold">
                                    <ImageIcon className="w-4 h-4" />
                                    <span>اضغط لتكبير الوصل</span>
                                  </div>
                                </div>
                              </div>
                            ) : (
                              <div className="text-[11px] text-slate-500 italic py-1">
                                لم يتم إرفاق صورة للوصل
                              </div>
                            )}
                          </div>

                          {/* Action Toolbar */}
                          <div className="pt-2 border-t border-slate-700/60 flex items-center justify-between gap-2 text-xs">
                            <div className="flex items-center gap-1">
                              <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold ${
                                notice.status === 'verified'
                                  ? 'bg-emerald-900/70 text-emerald-300 border border-emerald-600/50'
                                  : notice.status === 'rejected'
                                  ? 'bg-rose-900/70 text-rose-300 border border-rose-600/50'
                                  : 'bg-amber-900/70 text-amber-300 border border-amber-600/50'
                              }`}>
                                {notice.status === 'verified' ? 'تم الاعتماد' : notice.status === 'rejected' ? 'مرفوض' : 'قيد المراجعة'}
                              </span>
                            </div>

                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => handleUpdateNoticeStatus(notice.id, 'verified')}
                                className="px-2 py-1 rounded-lg bg-emerald-950 text-emerald-300 hover:bg-emerald-900 text-[11px] font-bold border border-emerald-700/40"
                                title="اعتماد الوصل"
                              >
                                اعتماد
                              </button>
                              <button
                                onClick={() => handleDeleteNotice(notice.id)}
                                className="p-1.5 rounded-lg bg-slate-700 hover:bg-rose-900/60 text-rose-300"
                                title="حذف الوصل"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Sub-View: Security & Backup */}
              {activeAdminTab === 'security' && (
                <div className="space-y-6 max-w-xl">
                  {/* Change Password Card */}
                  <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/80 space-y-4">
                    <div className="flex items-center gap-2 border-b border-slate-700 pb-3">
                      <KeyRound className="w-5 h-5 text-amber-400" />
                      <div>
                        <h4 className="font-bold text-sm text-white">تغيير كلمة مرور لوحة الإدارة</h4>
                        <p className="text-[11px] text-slate-400">يمكنك تعيين كلمة سر جديدة لحماية لوحة التبرعات</p>
                      </div>
                    </div>

                    <form onSubmit={handleChangePassword} className="space-y-3 text-xs">
                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">
                          كلمة المرور الجديدة
                        </label>
                        <input
                          type="password"
                          value={newPassword}
                          onChange={(e) => setNewPassword(e.target.value)}
                          placeholder="4 خانات على الأقل..."
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-slate-300 font-semibold mb-1">
                          تأكيد كلمة المرور الجديدة
                        </label>
                        <input
                          type="password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="أعد كتابة كلمة المرور..."
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                        />
                      </div>

                      {passwordChangeError && (
                        <p className="text-rose-400 text-[11px]">{passwordChangeError}</p>
                      )}
                      {passwordChangeSuccess && (
                        <p className="text-emerald-400 text-[11px] flex items-center gap-1 font-bold">
                          <Check className="w-3.5 h-3.5" />
                          <span>تم تغيير كلمة المرور بنجاح!</span>
                        </p>
                      )}

                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-all shadow-md"
                      >
                        حفظ كلمة المرور الجديدة
                      </button>
                    </form>
                  </div>

                  {/* Reset Defaults Card */}
                  <div className="p-5 rounded-2xl bg-slate-800/70 border border-slate-700/80 space-y-3 text-xs">
                    <div className="flex items-center gap-2 text-amber-300 font-bold">
                      <RotateCcw className="w-4 h-4" />
                      <span>استعادة وسائل التبرع الافتراضية</span>
                    </div>
                    <p className="text-slate-400 text-[11px]">
                      في حال الرغبة بإعادة ضبط حسابات زين كاش وكي كارت وويسترن يونيون وUSDT إلى الإعدادات الأولية.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm('هل ترغب حقاً في إعادة تعيين جميع وسائل التبرع للافتراضي؟')) {
                          onResetChannels();
                          setSaveSuccessMessage('تمت استعادة وسائل التبرع الافتراضية بنجاح');
                          setTimeout(() => setSaveSuccessMessage(null), 3000);
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 font-semibold"
                    >
                      استعادة القائمة الافتراضية
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Edit / Add Channel Sub-Modal */}
      {isAddChannelOpen && editingChannel && (
        <div className="fixed inset-0 z-60 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-150">
          <div 
            className="w-full max-w-lg bg-slate-900 border border-emerald-600/70 rounded-3xl p-5 sm:p-6 shadow-2xl space-y-4 text-slate-100 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h4 className="font-bold text-base font-['Amiri'] text-white">
                {editingChannel.id.includes('chan-') && channels.some(c => c.id === editingChannel.id)
                  ? 'تعديل وسيلة التبرع'
                  : 'إضافة وسيلة تبرع جديدة'}
              </h4>
              <button
                onClick={() => {
                  setIsAddChannelOpen(false);
                  setEditingChannel(null);
                }}
                className="p-1 rounded-lg bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form 
              onSubmit={(e) => {
                e.preventDefault();
                handleSaveChannel(editingChannel);
              }}
              className="space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">النطاق</label>
                  <select
                    value={editingChannel.scope}
                    onChange={(e) => setEditingChannel({ ...editingChannel, scope: e.target.value as any })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                  >
                    <option value="local_iraq">محلي (داخل العراق)</option>
                    <option value="international">دولي (من خارج العراق)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">نوع الوسيلة</label>
                  <select
                    value={editingChannel.type}
                    onChange={(e) => setEditingChannel({ ...editingChannel, type: e.target.value as PaymentMethodType })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                  >
                    <option value="zain_cash">زين كاش (ZainCash)</option>
                    <option value="qi_card">كي كارت (Qi Card)</option>
                    <option value="western_union">Western Union</option>
                    <option value="visa_mastercard">Visa & MasterCard / بنك</option>
                    <option value="usdt_trc20">USDT (TRC-20 Tron)</option>
                    <option value="usdt_erc20">USDT (ERC-20 Ethereum)</option>
                    <option value="bank_transfer">تحويل بنكي عام</option>
                    <option value="other">أخرى</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">عنوان أو اسم الوسيلة الظاهر</label>
                <input
                  type="text"
                  required
                  value={editingChannel.titleAr}
                  onChange={(e) => setEditingChannel({ ...editingChannel, titleAr: e.target.value })}
                  placeholder="مثال: محفظة زين كاش / بطاقة كي كارت..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-medium"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">
                  رقم المحفظة / رقم الحساب أو البطاقة / عنوان محفظة USDT
                </label>
                <input
                  type="text"
                  required
                  value={editingChannel.accountNumber}
                  onChange={(e) => setEditingChannel({ ...editingChannel, accountNumber: e.target.value })}
                  placeholder="مثال: 07801234567 أو الآيبان أو عنوان المحفظة..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-emerald-300 font-mono font-bold"
                  dir="ltr"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-300 font-semibold mb-1">اسم المستفيد الكامل</label>
                  <input
                    type="text"
                    required
                    value={editingChannel.accountHolder}
                    onChange={(e) => setEditingChannel({ ...editingChannel, accountHolder: e.target.value })}
                    placeholder="اسم صاحب الحساب أو المؤسسة"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-semibold mb-1">العملة المقبولة</label>
                  <input
                    type="text"
                    required
                    value={editingChannel.currency}
                    onChange={(e) => setEditingChannel({ ...editingChannel, currency: e.target.value })}
                    placeholder="IQD / USD / USDT"
                    className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">معلومات إضافية (الشبكة، السويفت، المدينة)</label>
                <input
                  type="text"
                  value={editingChannel.secondaryInfo || ''}
                  onChange={(e) => setEditingChannel({ ...editingChannel, secondaryInfo: e.target.value })}
                  placeholder="مثال: شبكة TRC-20 أو كود السويفت أو الدولة والمدينة لويسترن يونيون"
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-semibold mb-1">إرشادات التحويل للمتبرع</label>
                <textarea
                  rows={2}
                  value={editingChannel.instructionsAr || ''}
                  onChange={(e) => setEditingChannel({ ...editingChannel, instructionsAr: e.target.value })}
                  placeholder="خطوات التحويل عبر التطبيق أو المنفذ..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-800 border border-slate-700 text-white"
                />
              </div>

              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="chk-channel-active"
                  checked={editingChannel.isActive}
                  onChange={(e) => setEditingChannel({ ...editingChannel, isActive: e.target.checked })}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <label htmlFor="chk-channel-active" className="text-slate-300 font-semibold cursor-pointer">
                  تفعيل هذه الوسيلة وإظهارها للمتبرعين
                </label>
              </div>

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    setIsAddChannelOpen(false);
                    setEditingChannel(null);
                  }}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700"
                >
                  إلغاء
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md"
                >
                  حفظ التعديلات
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Fullscreen Receipt Image Preview Modal */}
      {previewImage && (
        <div 
          className="fixed inset-0 z-70 flex items-center justify-center p-4 bg-black/95 backdrop-blur-md animate-in fade-in"
          onClick={() => setPreviewImage(null)}
        >
          <div className="relative max-w-3xl max-h-[90vh] flex flex-col items-center">
            <button
              onClick={() => setPreviewImage(null)}
              className="absolute -top-10 right-0 p-2 rounded-full bg-slate-800 text-white hover:bg-slate-700"
            >
              <X className="w-6 h-6" />
            </button>
            <img 
              src={previewImage} 
              alt="صورة وصل التحويل بالحجم الكامل" 
              className="max-w-full max-h-[85vh] object-contain rounded-2xl border border-emerald-500/40 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        </div>
      )}
    </div>
  );
};
