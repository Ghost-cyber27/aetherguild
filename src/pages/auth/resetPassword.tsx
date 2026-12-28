import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { resetPassword } from "../../utils/functions";

function ResetPassword() {
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const navigation = useNavigate();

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
      </nav>
      <main className="flex-grow bg-[#0b0d10]">
        <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col items-center space-y-4 shadow-xl mx-auto gap-5 mt-5">
          <h2 className="text-lg font-bold text-[#bcab82] tracking-wide">
            Reset Your Password
          </h2>
          <form className="space-y-5 w-full max-w-[500px]">
            <div className="flex flex-col items-start gap-3">
              <label>New Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                placeholder="e.g. user@example.com"
              />
            </div>
            <button
              onChange={async (e) => {
                e.preventDefault();
                setLoading(true);
                const res = await resetPassword(password);

                if (res) {
                  setLoading(false);
                  navigation("/login");
                }
              }}
              type="submit"
              className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
            >
              <span id="btnText">
                {loading ? "Resetting Password..." : "٩(◕‿◕)۶ Reset Password"}
              </span>
            </button>
          </form>
        </div>
      </main>
    </>
  );
}

export default ResetPassword;
