"use client";

import Link from "next/link";
import { Menu, Search, X } from "lucide-react";
import { useState } from "react";
import { QiheLogo } from "@/components/brand";
import { HomeIndicator, PhoneFrame, StatusBar } from "@/components/mobile-shell";
import { historyItems } from "@/data/mock";
import { cn } from "@/lib/utils";

export default function Home() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  return (
    <PhoneFrame>
      <StatusBar />
      <div className="relative flex min-h-0 flex-1 flex-col">
        <header className="flex h-16 items-center px-8">
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="打开历史对话"
            className="grid h-11 w-11 place-items-center rounded-full text-slate-950"
          >
            <Menu size={34} strokeWidth={2.2} />
          </button>
        </header>

        <section className="flex flex-1 flex-col px-8">
          <div className="mt-24 flex flex-col items-center">
            <QiheLogo />
            <p className="mt-7 text-base font-medium text-slate-500">
              AI 租房合同助手
            </p>
          </div>

          <div className="mt-16 grid grid-cols-2 gap-3">
            <FeatureCard href="/generate" title="合同生成" tint="blue" />
            <FeatureCard href="/review" title="合同审查" tint="green" />
          </div>


        </section>

        <HomeIndicator />
        <HistoryDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      </div>
    </PhoneFrame>
  );
}

function FeatureCard({
  href,
  title,
  tint,
}: {
  href: string;
  title: string;
  tint: "blue" | "green";
}) {
  const iconSvg =
    tint === "blue" ? (
      <svg viewBox="0 0 64 64" fill="none" className="h-[42px] w-[42px]">
        <rect x="14" y="8" width="36" height="48" rx="9" fill="url(#blueGrad)" />
        <rect x="23" y="20" width="24" height="5" rx="2.5" fill="white" />
        <rect x="23" y="32" width="14" height="5" rx="2.5" fill="white" />
        <path d="M40 44L52 32L58 38L46 50L38 52L40 44Z" fill="url(#blueGrad)" stroke="white" strokeWidth="4" />
        <defs>
          <linearGradient id="blueGrad" x1="14" y1="8" x2="52" y2="58">
            <stop stopColor="#3B82F6" />
            <stop offset="1" stopColor="#1D4ED8" />
          </linearGradient>
        </defs>
      </svg>
    ) : (
      <svg viewBox="0 0 64 64" fill="none" className="h-[42px] w-[42px]">
        <rect x="14" y="8" width="36" height="48" rx="9" fill="url(#greenGrad)" />
        <rect x="23" y="20" width="24" height="5" rx="2.5" fill="white" />
        <rect x="23" y="32" width="14" height="5" rx="2.5" fill="white" />
        <circle cx="44" cy="42" r="13" fill="url(#greenGrad)" stroke="white" strokeWidth="5" />
        <path d="M53 51L60 58" stroke="url(#greenGrad)" strokeWidth="6" strokeLinecap="round" />
        <defs>
          <linearGradient id="greenGrad" x1="14" y1="8" x2="52" y2="58">
            <stop stopColor="#34D399" />
            <stop offset="1" stopColor="#10B981" />
          </linearGradient>
        </defs>
      </svg>
    );

  return (
    <Link
      href={href}
      className="group flex flex-col items-center justify-center gap-[18px] rounded-[28px] border border-slate-200/90 bg-white py-5 shadow-[0_12px_30px_rgba(15,23,42,0.08)]"
    >
      <span
        className={cn(
          "flex h-[72px] w-[72px] items-center justify-center rounded-full transition-transform duration-200 group-hover:-translate-y-1 group-hover:scale-105",
          tint === "blue"
            ? "bg-linear-to-br from-[#eef5ff] to-[#f8fbff]"
            : "bg-linear-to-br from-[#eafff4] to-[#f8fffb]",
        )}
      >
        {iconSvg}
      </span>
      <span className="text-lg font-extrabold tracking-wide text-[#071024]">{title}</span>
    </Link>
  );
}

function HistoryDrawer({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  return (
    <aside
      className={cn(
        "absolute inset-0 z-20 bg-white transition-transform duration-300",
        open ? "translate-x-0" : "-translate-x-full",
      )}
      aria-hidden={!open}
    >
      <div className="flex items-start justify-between px-8 pt-6">
        <div className="flex items-center gap-4">
          <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-50 text-2xl font-semibold text-[#2563EB] ring-1 ring-blue-200">
            契
          </div>
          <div>
            <div className="flex items-center gap-1 text-2xl font-medium text-slate-950">
              qihe_user
              <span className="text-lg text-slate-500">›</span>
            </div>
            <p className="mt-1 text-sm text-slate-500">租房合同生成与审查</p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="关闭历史对话"
          className="grid h-10 w-10 place-items-center rounded-full text-[#F59E0B]"
        >
          <X size={22} />
        </button>
      </div>

      <div className="px-8 pt-20">
        <div className="mb-10 flex items-center justify-between">
          <h2 className="text-3xl font-bold text-slate-950">历史对话</h2>
        </div>

        <div className="mb-8 flex h-12 items-center gap-3 rounded-xl bg-slate-50 px-4">
          <Search size={18} strokeWidth={1.7} className="shrink-0 text-slate-400" />
          <input
            type="text"
            placeholder="搜索对话"
            className="flex-1 bg-transparent text-sm text-slate-800 placeholder-slate-400 outline-none"
          />
        </div>

        <div className="space-y-5">
          {historyItems.map((item) => (
            <button
              key={item.title}
              type="button"
              className="w-full rounded-2xl border border-slate-200 bg-white px-5 py-4 text-left shadow-sm"
            >
              <p className="text-lg font-medium text-slate-800">{item.title}</p>
              <p className="mt-2 text-sm text-slate-500">{item.subtitle}</p>
            </button>
          ))}
        </div>

        <p className="mt-36 text-center text-sm text-slate-300">
          下半部分保持空白
        </p>
      </div>
    </aside>
  );
}
