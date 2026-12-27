'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, KeyRound, Smartphone } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { requestOtp } from '@/lib/api';

export default function AccountLoginPage() {
  const router = useRouter();
  const { loginDemoCustomer } = useStore();
  const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [statusMsg, setStatusMsg] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^09\d{9}$/.test(mobile.trim())) {
      setStatusMsg('لطفاً شماره موبایل معتبر ۱۱ رقمی (شروع با 09) وارد کنید.');
      return;
    }
    setLoading(true);
    const res = await requestOtp(mobile.trim());
    setLoading(false);
    setStatusMsg(res.message);
    if (res.ok) setStep('otp');
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (otp.trim().length < 4) {
      setStatusMsg('کد تایید ۵ رقمی را وارد کنید (کد آزمایشی: 12345).');
      return;
    }
    loginDemoCustomer(mobile.trim());
    router.push('/account');
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="rounded-[32px] bg-white border border-[#EAE4DC] p-7 sm:p-9 shadow-xl space-y-6">
        <div className="text-center space-y-2">
          <Link href="/" className="inline-flex flex-col items-center leading-none mb-2">
            <span className="font-serif text-3xl font-bold tracking-wider text-[#1A1A1A]">
              VIP
            </span>
            <span className="text-[10px] text-[#666666]">پوشاک مردانه</span>
          </Link>
          <h1 className="text-xl sm:text-2xl font-black text-[#1A1A1A]">
            ورود یا ثبت‌نام سریع
          </h1>
          <p className="text-xs text-[#666666]">
            {step === 'mobile'
              ? 'شماره موبایل خود را وارد کنید تا کد تایید یک‌بارمصرف پیامک شود.'
              : `کد تایید ارسال‌شده به شماره ${mobile} را وارد کنید.`}
          </p>
        </div>

        {step === 'mobile' ? (
          <form onSubmit={handleSendOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] mb-2">شماره موبایل</label>
              <div className="relative">
                <Smartphone className="w-4 h-4 text-[#F26522] absolute right-4 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  dir="ltr"
                  required
                  maxLength={11}
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="09123456789"
                  className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] pr-11 pl-4 py-3.5 text-sm text-left focus:outline-none focus:border-[#F26522]"
                />
              </div>
            </div>

            {statusMsg && <p className="text-xs text-[#F26522] font-medium">{statusMsg}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#F26522] hover:bg-[#D95316] text-white py-3.5 text-sm font-bold shadow-lg shadow-[#F26522]/25 transition-all cursor-pointer disabled:opacity-60"
            >
              <span>{loading ? 'در حال ارسال...' : 'دریافت کد تایید'}</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#1A1A1A] mb-2">کد تایید پیامکی</label>
              <div className="relative">
                <KeyRound className="w-4 h-4 text-[#F26522] absolute right-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  dir="ltr"
                  inputMode="numeric"
                  required
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="12345"
                  className="w-full rounded-2xl bg-[#FBF9F6] border border-[#EAE4DC] pr-11 pl-4 py-3.5 text-center tracking-[0.4em] text-base font-bold focus:outline-none focus:border-[#F26522]"
                />
              </div>
            </div>

            {statusMsg && <p className="text-xs text-emerald-700 font-medium">{statusMsg}</p>}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] hover:bg-[#F26522] text-white py-3.5 text-sm font-bold transition-colors cursor-pointer"
            >
              <span>تایید و ورود به حساب</span>
              <ArrowLeft className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => {
                setStep('mobile');
                setStatusMsg('');
              }}
              className="w-full text-xs text-[#666666] hover:text-[#F26522] cursor-pointer"
            >
              تغییر شماره موبایل
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
