import { Link } from "react-router-dom";
function ResetInfo() {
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
        <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-[#d4af37] rounded-2xl p-6 sm:p-7 flex flex-col items-center space-y-4 shadow-xl mx-auto gap-5 mt-5">
          <h2 className="text-lg font-bold text-[#bcab82] tracking-wide">
            Check Your Email
          </h2>
          <div className="flex flex-col items-start gap-3">
            <span className="text-white font-serif text-xl">
              If an account exists with this email, a password reset link will
              be sent....٩(◕‿◕)۶
            </span>
          </div>
        </div>
      </main>
    </>
  );
}

export default ResetInfo;
