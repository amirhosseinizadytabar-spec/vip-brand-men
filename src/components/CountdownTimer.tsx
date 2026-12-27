'use client';

import React, { useEffect, useState } from 'react';
import { padTwoFa } from '@/lib/format';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const INITIAL_SECONDS = 2 * 86400 + 14 * 3600 + 45 * 60 + 18;

export function CountdownTimer() {
  const [remaining, setRemaining] = useState(INITIAL_SECONDS);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setRemaining((prev) => (prev > 0 ? prev - 1 : INITIAL_SECONDS));
    }, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const timeLeft: TimeLeft = {
    days: Math.floor(remaining / 86400),
    hours: Math.floor((remaining % 86400) / 3600),
    minutes: Math.floor((remaining % 3600) / 60),
    seconds: remaining % 60,
  };

  const blocks = [
    { label: 'ثانیه', value: padTwoFa(timeLeft.seconds) },
    { label: 'دقیقه', value: padTwoFa(timeLeft.minutes) },
    { label: 'ساعت', value: padTwoFa(timeLeft.hours) },
    { label: 'روز', value: padTwoFa(timeLeft.days) },
  ];

  return (
    <div
      className="flex flex-col sm:flex-row items-start sm:items-center gap-2.5 sm:gap-4"
      aria-label="زمان باقی‌مانده پیشنهادهای ویژه"
    >
      <span className="text-xs sm:text-sm font-bold text-[#F26522] flex items-center gap-1.5">
        <span className="w-2 h-2 rounded-full bg-[#F26522] animate-pulse" />
        فرصت محدود
      </span>
      <div className="flex items-center gap-1.5 sm:gap-2" dir="ltr">
        {blocks.map((block, idx) => (
          <React.Fragment key={block.label}>
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-[#141414] text-white flex items-center justify-center text-sm sm:text-lg font-extrabold shadow-md tabular-nums">
                {block.value}
              </div>
              <span className="text-[10px] font-medium text-[#666666] mt-1">{block.label}</span>
            </div>
            {idx < blocks.length - 1 && (
              <span className="text-sm sm:text-base font-black text-[#1A1A1A] -mt-4">:</span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
