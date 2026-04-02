export default function HomePage() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white flex justify-center">
      <div className="w-full max-w-[420px] min-h-screen px-5 py-8">
        <div className="pt-6 pb-8">
          <p className="text-sm text-neutral-400 mb-3">Psych Quiz Lab</p>
          <h1 className="text-3xl font-semibold leading-tight">
            测测你的隐藏人格
          </h1>
          <p className="text-sm text-neutral-400 mt-3 leading-6">
            一个适合手机端的小测试网站雏形。先把流程跑通，再慢慢优化题目、支付和分享。
          </p>
        </div>

        <section className="rounded-3xl border border-white/10 bg-white/5 p-5 mb-5">
          <p className="text-xs text-neutral-400 mb-2">本期测试</p>
          <h2 className="text-xl font-medium mb-2">你的情绪恢复方式是什么？</h2>
          <p className="text-sm text-neutral-300 leading-6 mb-5">
            6 个问题，30 秒完成。结果偏娱乐和自我探索，不构成专业建议。
          </p>

          <a
            href="/quiz"
            className="block w-full rounded-2xl bg-white text-black text-center py-3 font-medium"
          >
            开始测试
          </a>
        </section>

        <section className="space-y-3">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-medium mb-1">为什么先做这个版本？</p>
            <p className="text-sm text-neutral-400 leading-6">
              因为你现在最重要的不是域名，也不是支付，而是先把“首页 → 测试 → 结果”这条链路跑通。
            </p>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-medium mb-1">适合分享给朋友测试</p>
            <p className="text-sm text-neutral-400 leading-6">
              跑起来之后，你就可以把链接发给朋友，看他们会不会愿意点进去、做完、看结果。
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}