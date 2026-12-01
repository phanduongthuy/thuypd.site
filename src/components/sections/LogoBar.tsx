'use client';

import React from 'react';
import { LogoBarContent } from '../../types/landingConfig.types';
import { CountUp } from '../common/CountUp';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/MotionPrimitives';

export interface LogoBarProps {
  content: LogoBarContent;
}

export const LogoBar: React.FC<LogoBarProps> = ({ content }) => {
  const title = content.title || 'Con Số Minh Chứng Năng Lực Triển Khai';
  const items =
    content.items && content.items.length > 0
      ? content.items
      : [
          { number: '150+', label: 'Website đã hoàn thiện' },
          { number: '99.8%', label: 'Khách hàng hài lòng' },
          { number: '3 - 5', label: 'Ngày bàn giao trung bình', suffix: 'ngày' },
          { number: '24/7', label: 'Hỗ trợ kỹ thuật trực tiếp' },
        ];

  return (
    <section className="bg-[#f6f9fc] border-b border-[#e3e8ee] py-10 sm:py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#64748d]">
            {title}
          </p>
          {content.statsText && (
            <p className="text-xs text-[#64748d]">{content.statsText}</p>
          )}
        </Reveal>

        <StaggerGroup className="grid grid-cols-2 lg:grid-cols-4 gap-4" stagger={0.07}>
          {items.map((item, idx) => (
            <StaggerItem key={idx}>
              <div className="group relative overflow-hidden bg-white border border-[#e3e8ee] hover:border-[#533afd]/35 rounded-xl px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-stripe">
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#533afd] to-[#0ea5e9] opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                />
                <div className="text-2xl sm:text-3xl font-bold text-[#0d253d] tabular-nums tracking-tight">
                  {item.number.includes('-') || item.number.includes('/') ? (
                    <span>
                      {item.number}
                      {item.suffix ? ` ${item.suffix}` : ''}
                    </span>
                  ) : (
                    <CountUp value={item.number} />
                  )}
                </div>
                <div className="text-xs sm:text-sm text-[#64748d] mt-1">{item.label}</div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};
