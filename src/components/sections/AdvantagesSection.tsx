'use client';

import React from 'react';
import { motion } from 'motion/react';
import { AdvantagesSectionContent } from '../../types/landingConfig.types';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
  STRIPE_EASE,
  VIEWPORT_CONFIG,
} from '../motion/MotionPrimitives';

export interface AdvantagesSectionProps {
  content: AdvantagesSectionContent;
}

export const AdvantagesSection: React.FC<AdvantagesSectionProps> = ({ content }) => {
  const steps =
    content.steps && content.steps.length > 0
      ? content.steps
      : [
          {
            step: '01',
            days: 'Ngày 1 - 2',
            title: 'Tiếp Nhận & Lên Khung',
            desc: 'Trao đổi mục tiêu kinh doanh, thống nhất cấu trúc nội dung và phương án triển khai.',
          },
          {
            step: '02',
            days: 'Ngày 3 - 5',
            title: 'Thiết Kế Giao Diện',
            desc: 'Hoàn thiện bản thiết kế theo đúng màu sắc thương hiệu để bạn duyệt trước.',
          },
          {
            step: '03',
            days: 'Ngày 6 - 8',
            title: 'Lập Trình & Tối Ưu',
            desc: 'Xây dựng hệ thống chuẩn mobile, tối ưu tốc độ tải trang và cấu hình SEO.',
          },
          {
            step: '04',
            days: 'Ngày 9 - 10',
            title: 'Nghiệm Thu & Bảo Hành',
            desc: 'Bàn giao toàn bộ tài khoản quản trị, hướng dẫn 1-1 và kích hoạt bảo hành.',
          },
        ];

  return (
    <section
      id="quy-trinh"
      className="bg-[#f6f9fc] py-16 sm:py-20 border-b border-[#e3e8ee] scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal className="max-w-2xl mb-12">
          {content.badge && (
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#533afd] mb-2">
              {content.badge}
            </span>
          )}
          <h2 className="text-2xl sm:text-4xl font-bold text-[#0d253d] tracking-tight">
            {content.title || '4 Bước Triển Khai Rõ Ràng Từ Ý Tưởng Đến Bàn Giao'}
          </h2>
          {content.subtitle && (
            <p className="text-sm sm:text-base text-[#64748d] mt-3 leading-relaxed">
              {content.subtitle}
            </p>
          )}
        </Reveal>

        <div className="relative">
          {/* Animated Desktop Timeline Progress Connector */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[12%] right-[12%] h-[2px] bg-[#e3e8ee] overflow-hidden"
          >
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={VIEWPORT_CONFIG}
              transition={{ duration: 0.9, delay: 0.15, ease: STRIPE_EASE }}
              style={{ transformOrigin: '0% 50%' }}
              className="h-full w-full bg-gradient-to-r from-[#533afd] via-[#0ea5e9] to-[#4434d4]"
            />
          </div>

          <StaggerGroup className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" stagger={0.09}>
            {steps.map((st, idx) => (
              <StaggerItem key={st.step || idx} className="h-full">
                <div className="group h-full bg-white border border-[#e3e8ee] hover:border-[#533afd]/40 rounded-xl p-6 flex flex-col justify-between transition-all duration-200 hover:-translate-y-1 hover:shadow-stripe">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#eef2ff] text-[#4434d4] group-hover:bg-[#533afd] group-hover:text-white group-hover:ring-4 group-hover:ring-[#533afd]/15 text-sm font-bold tabular-nums transition-all duration-200">
                        {st.step || `0${idx + 1}`}
                      </span>
                      {st.days && (
                        <span className="text-xs font-medium text-[#64748d] tabular-nums">
                          {st.days}
                        </span>
                      )}
                    </div>

                    <h3 className="text-base font-semibold text-[#0d253d] group-hover:text-[#4434d4] transition-colors">
                      {st.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64748d] mt-2 leading-relaxed">
                      {st.desc || st.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
};
