"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";

const resultMap: Record<
  string,
  {
    emoji: string;
    title: string;
    summary: string;
  }
> = {
  A: {
    emoji: "🌙",
    title: "月光型恢复人格",
    summary:
      "你更适合在安静、低刺激、有边界感的环境里慢慢恢复能量。你的情绪修复往往来自独处、整理和安静的节奏。",
  },
  B: {
    emoji: "💌",
    title: "陪伴型恢复人格",
    summary:
      "你会从回应、理解和有人在身边的感觉里恢复状态。你并不一定需要热闹，但需要连接感。",
  },
  C: {
    emoji: "🌊",
    title: "流动型恢复人格",
    summary:
      "你的能量恢复更依赖变化、风景和空间切换。新的环境、新的路径，都会让你重新找回流动感。",
  },
  D: {
    emoji: "☁️",
    title: "巢居型恢复人格",
    summary:
      "你恢复情绪的方式很温柔，偏向休息、安全感和慢节奏。你不是偷懒，而是在用自己的方式重建内在秩序。",
  },
};

export default function ResultPage() {
  const searchParams = useSearchParams();
  const type = searchParams.get("type") || "A";
  const result = resultMap[type] || resultMap.A;

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex justify-center">
      <div className="w-full max-w-[420px] min-h-screen px-5 py-8">
        <div className="mb-6">
          <Link href="/" className="text-sm text-neutral-400">
            返回首页
          </Link>
        </div>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5 mb-4">
          <p className="text-sm text-neutral-400 mb-3">测试结果</p>
          <div className="text-4xl mb-3">{result.emoji}</div>
          <h1 className="text-2xl font-semibold mb-3">{result.title}</h1>
          <p className="text-sm text-neutral-300 leading-6">{result.summary}</p>
        </section>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-sm font-medium mb-2">先收集朋友反馈</p>
          <p className="text-sm text-neutral-400 leading-6">
            这一版先验证流程和体验：题目是否愿意做完、结果是否有意思、手机端是否顺手。
          </p>
        </section>
      </div>
    </main>
  );
}