import { Link } from "react-router-dom";
function Landing() {
  return (
    <>
      <nav className="sticky top-0 z-50 bg-[#0b0d10] backdrop-blur-md border-b border-[#262b35] px-6 py-4 flex items-center justify-between">
        <Link to="/">
          <div className="flex items-center space-x-2 group">
            <svg
              className="w-8 h-8 text-[#d4af37] group-hover:rotate-12 transition-transform"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              viewBox="0 0 24 24"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M12 2l7 4v6c0 5.25-3.5 10-7 11-3.5-1-7-5.75-7-11V6l7-4z"
              ></path>
            </svg>
            <span className="text-xl font-bold tracking-wider text-white font-serif">
              Aether Guild
            </span>
          </div>
        </Link>
        <div className="flex flex-row gap-4">
          <Link to="/login">
            <div className="flex items-center space-x-4">
              <span className="bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-semibold px-4 py-2 rounded-lg shadow-lg hover:opacity-90 transition text-sm">
                Login
              </span>
            </div>
          </Link>
          <Link to="/signup">
            <div className="flex items-center space-x-4">
              <span className="bg-transparent border border-[#d4af37] text-[#d4af37] font-semibold px-4 py-2 rounded-lg shadow-lg hover:bg-[#d4af37] hover:text-black transition text-sm">
                Register
              </span>
            </div>
          </Link>
        </div>
      </nav>
      <main className="flex-grow bg-[#0b0d10]">
        <section className="relative px-6 py-20 md:py-28 overflow-hidden text-center max-w-5xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#12161c] border border-[#262b35] text-xs font-semibold text-[#d4af37] uppercase tracking-widest mb-6">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            The premiere freelance adventurer marketplace
          </div>
          <h1 className="text-4xl md:text-6xl font-bold font-serif text-white tracking-wide mb-6">
            Where Adventurers Meet Their{" "}
            <span className="text-[#d4af37]">Next</span>
            <br />
            <span className="text-[#aa8c2c]">Quest.</span>
          </h1>
          <p className="text-gray-400 text-lg md:text-xl font-serif mx-auto mb-10">
            Find skilled adventurers for your next Software, Design, or Creative
            Quest - or forge your own path and climb the guild ranks as an elite
            freelancer.
          </p>
          <div className="flex flex-row gap-4 items-center justify-center">
            <Link to="/signup">
              <div className="flex justify-center">
                <span className="bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-semibold px-8 py-3.5 rounded-xl shadow-xl hover:opacity-90 transition text-base">
                  Hire an Adventurer
                </span>
              </div>
            </Link>
            <Link to="/signup">
              <div className="flex justify-center">
                <span className="bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-semibold px-8 py-3.5 rounded-xl shadow-xl hover:opacity-90 transition text-base">
                  Become an Adventurer
                </span>
              </div>
            </Link>
          </div>
        </section>
        <section className="mb-5">
          <div className="w-full max-w-[1500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl py-6 px-4 sm:px-8 shadow-2xl mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-center">
              {/* <!-- Stat 1 --> */}
              <div className="flex flex-col items-center justify-center space-y-1">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#d4af37] tracking-tight">
                  $2.4M+
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-400 tracking-wider uppercase">
                  GOLD ESCROWED
                </span>
              </div>

              {/* <!-- Stat 2 --> */}
              <div className="flex flex-col items-center justify-center space-y-1">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#d4af37] tracking-tight">
                  1,420+
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-400 tracking-wider uppercase">
                  COMPLETED QUESTS
                </span>
              </div>

              {/* <!-- Stat 3 --> */}
              <div className="flex flex-col items-center justify-center space-y-1">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#d4af37] tracking-tight">
                  99.4%
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-400 tracking-wider uppercase">
                  QUEST SUCCESS RATE
                </span>
              </div>

              {/* Stat 4 */}
              <div className="flex flex-col items-center justify-center space-y-1">
                <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#d4af37] tracking-tight">
                  7 Ranks
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-slate-400 tracking-wider uppercase">
                  PROGRESSION HIERARCHY
                </span>
              </div>
            </div>
          </div>
          <div className="m-10">
            <span className="text-3xl md:text-6xl font-bold font-serif text-white tracking-wide mb-6">
              How The Aether Guild System Works
            </span>
            <p className="text-white-400 text-lg md:text-xl font-serif mx-auto mb-10">
              A Battle-Tested Workflow for secure hiring, milestone management
              and freelance progression.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* <!-- Card 1 --> */}
            <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col items-start space-y-4 shadow-xl mx-auto">
              <div className="w-10 h-10 rounded-lg bg-[#431b00]/80 border border-[#d4af37] flex items-center justify-center text-[#d4af37] font-bold text-base shadow-inner">
                1
              </div>
              <h3 className="text-lg font-bold text-[#bcab82] tracking-wide">
                Post or Accept Quests
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Quest Givers post detailed requirements with gold rewards and
                milestone deadlines. Adventurers submit custom proposals
                matching their Guild Rank.
              </p>
            </div>

            {/* <!-- Card 2 --> */}
            <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col items-start space-y-4 shadow-xl mx-auto">
              <div className="w-10 h-10 rounded-lg bg-[#431b00]/80 border border-[#d4af37] flex items-center justify-center text-[#d4af37] font-bold text-base shadow-inner">
                2
              </div>
              <h3 className="text-lg font-bold text-[#bcab82] tracking-wide">
                Guild Escrow Protection
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Funds are deposited into strict Guild Escrow before work begins.
                Payments release automatically as milestones are approved by the
                client.
              </p>
            </div>

            {/* <!-- Card 3 --> */}
            <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col items-start space-y-4 shadow-xl mx-auto">
              <div className="w-10 h-10 rounded-lg bg-[#431b00]/80 border border-[#d4af37] flex items-center justify-center text-[#d4af37] font-bold text-base shadow-inner">
                3
              </div>
              <h3 className="text-lg font-bold text-[#bcab82] tracking-wide">
                Earn XP & Level Up
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed">
                Completing quests on time and earning 5-star ratings awards XP,
                unlocking higher Guild Ranks (F to SS), prestige badges, and
                higher-tier rewards.
              </p>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-[#0b0d10] border-t border-[#262b35] py-8 text-center text-xs text-gray-500">
        &copy; 2026 Aether Guild Freelance Marketplace. All rights reserved
        across the realm.
      </footer>
    </>
  );
}

export default Landing;
