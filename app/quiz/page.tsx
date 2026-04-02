"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

const questions = [
  {
    id: 1,
    title: "周末终于空下来时，你更想：",
    options: [
      { text: "一个人安静待着", value: "A" },
      { text: "和熟人轻松见面", value: "B" },
      { text: "出门走走换个环境", value: "C" },
      { text: "在家彻底放空", value: "D" },
    ],
  },
  {
    id: 2,
    title: "心情不太好时，你最需要：",
    options: [
      { text: "独处整理情绪", value: "A" },
      { text: "有人陪你聊聊", value: "B" },
      { text: "出去透气", value: "C" },
      { text: "睡一觉再说", value: "D" },
    ],
  },
  {
    id: 3,
    title: "你更喜欢哪种空间？",
    options: [
      { text: "安静的小角落", value: "A" },
      { text: "有人气但不吵", value: "B" },
      { text: "明亮通风的地方", value: "C" },
      { text: "柔软舒服的房间", value: "D" },
    ],
  },
  {
    id: 4,
    title: "遇到压力时，你通常会：",
    options: [
      { text: "先自己消化", value: "A" },
      { text: "找人倾诉一下", value: "B" },
      { text: "做点别的转移注意力", value: "C" },
      { text: "先暂停，缓一缓", value: "D" },
    ],
  },
  {
    id: 5,
    title: "理想的一天结束方式是：",
    options: [
      { text: "安静地看点东西", value: "A" },
      { text: "和喜欢的人聊聊天", value: "B" },
      { text: "出去散步吹风", value: "C" },
      { text: "洗澡然后躺平", value: "D" },
    ],
  },
  {
    id: 6,
    title: "你最容易被什么治愈？",
    options: [
      { text: "安静和边界感", value: "A" },
      { text: "陪伴和回应", value: "B" },
      { text: "新鲜感和变化", value: "C" },
      { text: "休息和安全感", value: "D" },
    ],
  },
];

function getResultType(answers: string[]) {
  const countMap: Record<string, number> = {
    A: 0,
    B: 0,
    C: 0,
    D: 0,
  };

  answers.forEach((a) => {
    countMap[a] += 1;
  });

  let topKey = "A";
  let topValue = 0;

  for (const key of Object.keys(countMap)) {
    if (countMap[key] > topValue) {
      topValue = countMap[key];
      topKey = key;
    }
  }

  return topKey;
}

export default function QuizPage() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const question = questions[current];
  const progress = useMemo(() => ((current + 1) / questions.length) * 100, [current]);

  function handleChoose(value: string) {
    const nextAnswers = [...answers];
    nextAnswers[current] = value;
    setAnswers(nextAnswers);

    const isLast = current === questions.length - 1;

    if (isLast) {
      const resultType = getResultType(nextAnswers);
      window.location.href = `/result?type=${resultType}`;
      return;
    }

    setCurrent((prev) => prev + 1);
  }

  return (
    <main className="min-h-screen bg-neutral-950 text-white flex justify-center">
      <div className="w-full max-w-[420px] min-h-screen px-5 py-8">
        <div className="flex items-center justify-between mb-6">
          <Link href="/" className="text-sm text-neutral-400">
            返回
          </Link>
          <span className="text-sm text-neutral-400">
            {current + 1} / {questions.length}
          </span>
        </div>

        <div className="mb-6">
          <div className="h-2 w-full rounded-full bg-white/10 overflow-hidden">
            <div
              className="h-full bg-white rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5">
          <p className="text-xs text-neutral-400 mb-3">问题 {question.id}</p>
          <h1 className="text-2xl font-semibold leading-tight mb-6">
            {question.title}
          </h1>

          <div className="space-y-3">
            {question.options.map((option) => (
              <button
                key={option.value}
                onClick={() => handleChoose(option.value)}
                className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-left text-sm hover:bg-white/10 transition"
              >
                {option.text}
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}