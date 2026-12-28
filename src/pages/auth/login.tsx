import google from "../../assets/search.png";
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useAuthStore } from "../../services/authStore";

function Login() {
  const navigation = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const login = useAuthStore((state) => state.login);
  const loading = useAuthStore((state) => state.loading);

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
            Welcome Back
          </h2>
          <form className="space-y-5 w-full max-w-[500px]">
            <div className="flex flex-col items-start gap-3">
              <label>Email</label>
              <input
                type="email"
                id="regEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                placeholder="e.g. user@example.com"
              />
            </div>
            <div className="flex flex-col items-start gap-3">
              <label>Password</label>
              <input
                type="password"
                id="regPassword"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                placeholder="e.g. your password..."
              />
            </div>
            <div className="flex items-end flex-col">
              <Link to="/forgotpassword">
                <span>Forgot Password?</span>
              </Link>
            </div>
            <button
              onClick={async (e) => {
                e.preventDefault();
                await login(email, password);
                const role = useAuthStore.getState().role;

                if (role === "client") {
                  navigation("/home", { replace: true });
                } else if (role === "adventurer") {
                  navigation("/dashboard", { replace: true });
                }
              }}
              type="submit"
              className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
            >
              <span id="btnText">
                {loading ? "Loading...." : "٩(◕‿◕)۶ Login"}
              </span>
            </button>
            <div className="border border-slate-800/80" />
            <button
              type="submit"
              onClick={() => navigation("/home")}
              className="flex flex-row justify-center items-center gap-5 w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
            >
              <img src={google} className="w-7 h-7" />
              <span id="btnText">google</span>
            </button>

            <div className="flex items-center flex-col">
              <Link to="/signup">
                <span className="text-[#d4af37]">
                  Don't Have An Account, Register
                </span>
              </Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}

export default Login;
