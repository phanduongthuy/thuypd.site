'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Gauge, ShieldCheck, Globe } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSectionContent } from '../../types/landingConfig.types';
import { CountUp } from '../common/CountUp';
import { STRIPE_EASE } from '../motion/MotionPrimitives';

export interface HeroSectionProps {
  content: HeroSectionContent;
}

interface LighthouseRingProps {
  score: number;
  label: string;
  sublabel: string;
  icon: React.ReactNode;
  strokeColor: string;
  delay?: number;
}

const LighthouseRing: React.FC<LighthouseRingProps> = ({
  score,
  label,
  sublabel,
  icon,
  strokeColor,
  delay = 0.25,
}) => {
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const targetOffset = circumference * (1 - score / 100);

  return (
    <div className="p-3.5 rounded-xl bg-[#f6f9fc] border border-[#e3e8ee] transition-colors hover:border-[#533afd]/30">
      <div className="flex items-center justify-between text-xs text-[#64748d]">
        <span>{label}</span>
        {icon}
      </div>

      <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-3 mt-2.5">
        <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke="#e3e8ee"
              strokeWidth="4"
            />
            <motion.circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              stroke={strokeColor}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              animate={{ strokeDashoffset: targetOffset }}
              transition={{ duration: 1.2, delay, ease: STRIPE_EASE }}
            />
          </svg>
          <span className="absolute text-xs font-bold text-[#0d253d] tabular-nums">
            <CountUp value={score} duration={1.1} />
          </span>
        </div>

        <div className="min-w-0">
          <div className="text-lg font-bold text-[#0d253d] tabular-nums leading-none">
            <CountUp value={score} duration={1.1} />
            <span className="text-xs font-normal text-[#64748d]">/100</span>
          </div>
          <div className="text-[11px] font-medium text-emerald-600 mt-1 leading-snug">
            {sublabel}
          </div>
        </div>
      </div>
    </div>
  );
};

export const HeroSection: React.FC<HeroSectionProps> = ({ content }) => {
  const badgeText =
    content.badgeText || 'Thiết kế website theo yêu cầu · Chuẩn SEO Google · Bàn giao 100%';
  const headlineMain = content.headlineMain || 'Thiết Kế Website Chuyên Nghiệp,';
  const headlineHighlight = content.headlineHighlight || 'Tối Ưu Tốc Độ & Chuyển Đổi';
  const description =
    content.description ||
    'Xây dựng website độc bản theo nhận diện thương hiệu của bạn, tải trang dưới 1 giây, chuẩn SEO Google và bàn giao toàn quyền quản trị không chi phí ẩn.';
  const ctaPrimaryText = content.ctaPrimaryText || 'Xem Bảng Giá Trọn Gói';
  const ctaPrimaryLink =
    !content.ctaPrimaryLink || content.ctaPrimaryLink === '#pricing'
      ? '#bang-gia'
      : content.ctaPrimaryLink;
  const ctaSecondaryText = content.ctaSecondaryText || 'Khám Phá Kho Mẫu';
  const ctaSecondaryLink = content.ctaSecondaryLink || '#kho-giao-dien';
  const pillars =
    content.pillars && content.pillars.length > 0
      ? content.pillars
      : [
          { id: 'p1', value: '150+', title: 'Dự án bàn giao', desc: 'Đa dạng ngành nghề' },
          { id: 'p2', value: '< 0.8s', title: 'Tốc độ tải trang', desc: 'Chuẩn Google Core Vitals' },
          { id: 'p3', value: '100%', title: 'Toàn quyền sở hữu', desc: 'Bàn giao mã nguồn & domain' },
        ];

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section className="stripe-hero-mesh relative overflow-hidden border-b border-[#e3e8ee] pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
      <div className="stripe-grid-pattern pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: STRIPE_EASE }}
              className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/90 border border-[#e3e8ee] shadow-sm text-xs font-medium text-[#4434d4]"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#533afd] opacity-55" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#533afd]" />
              </span>
              <span>{badgeText}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.06, ease: STRIPE_EASE }}
              className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0d253d] leading-[1.12]"
            >
              {headlineMain}{' '}
              <span className="stripe-shimmer-text">{headlineHighlight}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.12, ease: STRIPE_EASE }}
              className="text-base sm:text-lg text-[#273951] leading-relaxed max-w-2xl"
            >
              {description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.18, ease: STRIPE_EASE }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href={ctaPrimaryLink}
                onClick={(e) => handleAnchor(e, ctaPrimaryLink)}
                className="group inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#533afd] hover:bg-[#4434d4] active:bg-[#2e2b8c] text-white text-sm font-medium transition-all duration-200 shadow-sm hover:shadow-stripe hover:-translate-y-0.5"
              >
                <span>{ctaPrimaryText}</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </a>

              <a
                href={ctaSecondaryLink}
                onClick={(e) => handleAnchor(e, ctaSecondaryLink)}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-white hover:bg-[#f6f9fc] text-[#0d253d] border border-[#e3e8ee] hover:border-[#a8c3de] text-sm font-medium transition-all duration-200 hover:-translate-y-0.5"
              >
                <span>{ctaSecondaryText}</span>
              </a>
            </motion.div>

            {/* Compact Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24, ease: STRIPE_EASE }}
              className="grid grid-cols-3 gap-4 pt-6 border-t border-[#e3e8ee]"
            >
              {pillars.slice(0, 3).map((p) => (
                <div key={p.id}>
                  <div className="text-xl sm:text-2xl font-bold text-[#0d253d] tabular-nums">
                    <CountUp value={p.value} duration={1.4} />
                  </div>
                  <div className="text-xs sm:text-sm font-semibold text-[#273951] mt-0.5">
                    {p.title}
                  </div>
                  <div className="text-xs text-[#64748d] hidden sm:block mt-0.5">{p.desc}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Composited Product Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.56, delay: 0.16, ease: STRIPE_EASE }}
            className="lg:col-span-5"
          >
            <div className="stripe-card rounded-2xl p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2 pb-3.5 border-b border-[#e3e8ee]">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70 shrink-0" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70 shrink-0" />
                  <span className="ml-1 text-xs font-mono text-[#64748d] truncate">
                    lighthouse-report
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#eef2ff] text-[#4434d4] text-[11px] font-semibold whitespace-nowrap shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Chuẩn Production
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <LighthouseRing
                  score={99}
                  label="Hiệu năng"
                  sublabel="Tải trang < 0.8s"
                  icon={<Gauge className="w-4 h-4 text-[#533afd]" />}
                  strokeColor="#10b981"
                  delay={0.28}
                />
                <LighthouseRing
                  score={100}
                  label="Chuẩn SEO"
                  sublabel="Schema & OpenGraph"
                  icon={<Globe className="w-4 h-4 text-[#533afd]" />}
                  strokeColor="#533afd"
                  delay={0.36}
                />
              </div>

              <div className="p-4 rounded-xl bg-[#f6f9fc] border border-[#e3e8ee] space-y-2.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#0d253d]">
                    Tiêu chuẩn bàn giao trọn gói
                  </span>
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                </div>
                {[
                  'Giao diện thiết kế riêng, chuẩn Mobile & Desktop',
                  'Trang quản trị tiếng Việt trực quan, dễ tự sửa',
                  'Tặng tên miền, hosting năm đầu & SSL bảo mật',
                ].map((item, idx) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.35 + idx * 0.08, ease: STRIPE_EASE }}
                    className="flex items-center gap-2 text-xs text-[#273951]"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#533afd] shrink-0" />
                    <span>{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
