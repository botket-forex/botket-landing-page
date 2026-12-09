
"use client";

const TELEGRAM_LINK = "https://t.me/+VJY9pRj8AlQ3ODc1";

function joinTelegram() {
  if (typeof window !== "undefined") {
    const fbq = (window as any).fbq;
    if (typeof fbq === "function") {
      fbq("track", "Contact");
      fbq("trackCustom", "TelegramJoinClick");
    }
  }
}

function JoinButton({ large = false }: { large?: boolean }) {
  return (
    <a
      href={TELEGRAM_LINK}
      target="_blank"
      rel="noopener noreferrer"
      onClick={joinTelegram}
      className={`inline-flex items-center justify-center gap-3 rounded-xl bg-blue-600 px-7 py-4 font-bold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-1 hover:bg-blue-500 ${
        large ? "w-full text-lg" : "text-sm"
      }`}
    >
      JOIN BOTKET COMMUNITY
      <span>↗</span>
    </a>
  );
}

export default function JoinPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050B18] text-white">

      {/* NAVBAR */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <a href="#home" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-2xl font-black">
            B
          </div>
          <span className="text-2xl font-black tracking-widest">
            BOTKET
          </span>
        </a>

        <a href="#features" className="hidden text-sm text-gray-300 hover:text-blue-400 sm:block">
          Why BOTKET?
        </a>

        <JoinButton />
      </nav>

      {/* HERO */}
      <section id="home" className="relative mx-auto max-w-7xl px-6 pb-24 pt-16">
        <div className="pointer-events-none absolute left-1/2 top-0 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[130px]" />

        <div className="relative mx-auto max-w-4xl text-center">

          <div className="mb-8 inline-flex rounded-full border border-blue-500/30 bg-blue-500/10 px-5 py-2 text-xs font-bold tracking-[0.2em] text-blue-400">
            AUTOMATED TRADING TECHNOLOGY
          </div>

          <h1 className="text-5xl font-black leading-tight tracking-tight sm:text-7xl">
            TRADE SMARTER.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-600 bg-clip-text text-transparent">
              TRADE WITH STRUCTURE.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            Discover BOTKET, an automated trading system built around
            structured execution and individual trade risk management.
          </p>

          <div className="mx-auto mt-10 max-w-sm">
            <JoinButton large />
            <p className="mt-4 text-xs text-gray-500">
              Join our official Telegram community
            </p>
          </div>

          {/* TRADING VISUAL */}
          <div className="mt-16 rounded-3xl border border-white/10 bg-gradient-to-br from-[#101E37] to-[#080F20] p-5 text-left shadow-2xl shadow-blue-900/20 sm:p-9">

            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs tracking-widest text-gray-500">
                  BOTKET TRADING SYSTEM
                </p>
                <h2 className="mt-2 text-xl font-bold">
                  Trading Technology
                </h2>
              </div>
              <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-2 text-xs text-green-400">
                ● SYSTEM OVERVIEW
              </span>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                ["01", "Structured Execution"],
                ["02", "Risk Management"],
                ["03", "Individual SL"],
                ["04", "Individual TP"],
              ].map(([number, title]) => (
                <div key={number} className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-sm font-bold text-blue-400">{number}</p>
                  <p className="mt-3 text-sm font-semibold text-gray-200">{title}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 rounded-xl bg-[#080F20] p-5">
              <div className="mb-4 flex justify-between text-xs text-gray-500">
                <span>BOTKET PHILOSOPHY</span>
                <span>RISK FIRST</span>
              </div>
              <div className="flex h-24 items-end justify-around gap-2">
                {[35, 55, 42, 72, 60, 85, 65, 95, 75, 100, 80, 90].map((height, i) => (
                  <div
                    key={i}
                    style={{ height: `${height}%` }}
                    className="w-full rounded-t-sm bg-gradient-to-t from-blue-700 to-cyan-300 opacity-80"
                  />
                ))}
              </div>
              <p className="mt-4 text-xs text-gray-500">
                Illustrative visual only — not live trading performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" className="border-y border-white/10 bg-[#0A1325] px-6 py-24">
        <div className="mx-auto max-w-7xl">
          <div className="text-center">
            <p className="text-sm font-bold tracking-[0.3em] text-blue-400">
              THE BOTKET DIFFERENCE
            </p>
            <h2 className="mt-5 text-4xl font-black sm:text-5xl">
              Built Around Discipline.
            </h2>
            <p className="mt-5 text-gray-400">
              A clear approach to trade execution and risk management.
            </p>
          </div>

          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["✕", "NO MARTINGALE", "No martingale recovery strategy."],
              ["✕", "NO GRID", "No grid-based trading strategy."],
              ["🛡", "EVERY TRADE HAS SL", "Individual Stop Loss on every trade."],
              ["◎", "EVERY TRADE HAS TP", "Individual Take Profit on every trade."],
            ].map(([icon, title, description]) => (
              <div key={title} className="rounded-2xl border border-white/10 bg-[#101D32] p-7 transition hover:-translate-y-2 hover:border-blue-500/50">
                <div className="text-4xl text-blue-400">{icon}</div>
                <h3 className="mt-6 text-lg font-extrabold">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-400">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="text-center">
          <p className="font-bold tracking-widest text-blue-400">GET STARTED</p>
          <h2 className="mt-4 text-4xl font-black">Discover BOTKET</h2>
        </div>

        <div className="mt-14 grid gap-8 text-center sm:grid-cols-3">
          {[
            ["01", "Join Our Community", "Connect with the official BOTKET Telegram channel."],
            ["02", "Explore The System", "Learn about features, setup and trading technology."],
            ["03", "Get Support", "Find information and assistance from our community."],
          ].map(([number, title, description]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#0D182B] p-8">
              <p className="text-4xl font-black text-blue-500">{number}</p>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-6 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-blue-500/30 bg-gradient-to-br from-blue-950 via-[#10264C] to-[#071426] px-7 py-16 text-center sm:px-16">
          <p className="font-bold tracking-[0.3em] text-blue-400">WELCOME TO BOTKET</p>
          <h2 className="mt-6 text-4xl font-black sm:text-5xl">
            Your Trading Journey Starts Here.
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-gray-300">
            Connect with our community and discover the BOTKET trading system.
          </p>
          <div className="mx-auto mt-9 max-w-sm">
            <JoinButton large />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-9 text-center">
        <p className="text-xl font-black tracking-widest">BOTKET</p>
        <p className="mt-3 text-xs text-gray-500">
          Automated Trading Technology
        </p>
        <p className="mx-auto mt-5 max-w-3xl text-xs leading-6 text-gray-500">
          Trading financial markets involves substantial risk. Individual
          Stop Loss and Take Profit settings do not eliminate the possibility
          of losses. Past performance does not guarantee future results.
          This website does not guarantee profits or trading accuracy.
        </p>
        <p className="mt-6 text-xs text-gray-600">
          © 2026 BOTKET. All rights reserved.
        </p>
      </footer>

    </main>
  );
}
