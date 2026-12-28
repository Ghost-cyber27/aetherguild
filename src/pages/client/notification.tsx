import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AiFillContainer } from "react-icons/ai";
import { FaBell } from "react-icons/fa6";
import { IoPersonCircleSharp } from "react-icons/io5";
import { IoHome } from "react-icons/io5";
import type { NotificationData } from "../../utils/types";
import { useAuthStore } from "../../services/authStore";
import { getNotifications, updateNotifcationRead } from "../../utils/functions";

function Notification() {
  const [data, setData] = useState<NotificationData[] | []>([]);
  const [loading, setLoading] = useState(false);
  const token = useAuthStore((state) => state.token);

  //const updating = async() => {}

  useEffect(() => {
    const getting = async () => {
      setLoading(true);
      if (!token) {
        return;
      }
      const result = await getNotifications(token);
      console.log("notification: ", result.notifications.data);
      if (result) {
        setData(result.notifications.data);
        setLoading(false);
        setTimeout(async () => {
          await updateNotifcationRead(token);
        }, 3000);
      } else {
        setData([]);
        setLoading(false);
      }
    };

    getting();
  }, [token]);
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
          <Link to="/home">
            <div className="flex items-center hover:opacity-90">
              <IoHome size={24} color="#d4af37" />
              <span className=" text-[#d4af37] font-semibold px-3 py-2 transition text-sm">
                Home
              </span>
            </div>
          </Link>
          <Link to="/myquest">
            <div className="flex items-center hover:opacity-90">
              <AiFillContainer size={24} color="#d4af37" />
              <span className=" text-[#d4af37] font-semibold px-3 py-2 transition text-sm">
                My Quest
              </span>
            </div>
          </Link>
          <Link to="/notification">
            <div className="flex items-center hover:opacity-90">
              <FaBell size={24} color="#d4af37" />
              <span className="text-[#d4af37] font-semibold px-3 py-2 transition text-sm">
                Notification
              </span>
            </div>
          </Link>
          <Link to="/profile">
            <div className="flex items-center hover:opacity-90">
              <IoPersonCircleSharp size={24} color="#d4af37" />
              <span className="text-[#d4af37] font-semibold px-4 py-2 transition text-sm">
                Profile
              </span>
            </div>
          </Link>
        </div>
      </nav>
      <main className="flex-grow bg-[#0b0d10]">
        <section className="bg-[#171a20] flex flex-row justify-between m-5 border border-[#d4af37] p-10 rounded-lg shadow-lg">
          <div className="flex flex-col items-start">
            <h2 className="text-white text-xl font-bold">Notifications</h2>
            <span className="font-serif">
              All notifications will be laid bare here.
            </span>
          </div>
        </section>
        {loading ? (
          <>
            <div className="relative w-20 h-20 mx-auto">
              <div className="absolute inset-0 rounded-full border-4 border-[#262b35]"></div>
              <div className="absolute inset-0 rounded-full border-4 border-[#d4af37] border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center font-serif font-bold text-[#d4af37] text-lg">
                ⚔️
              </div>
            </div>
          </>
        ) : (
          <>
            <section className="bg-[#171a20] flex m-5 flex-col items-center p-5">
              {data.map((item) => (
                <div
                  key={item.id}
                  className="max-w w-full bg-[#0b0d10] flex flex-col items-start m-5 p-5 gap-3 rounded-lg hover:opacity-90"
                >
                  <div className="w-full flex items-center gap-2 justify-between">
                    <span className="text-white font-bold">Notice</span>
                    {!item.read && (
                      <span className="h-2 w-2 rounded-full bg-green-500"></span>
                    )}
                  </div>
                  <p className="text-white">{item.message}</p>
                  <p className="text-[#d4af37]">
                    {new Date(item.created_at).toLocaleString()}
                  </p>
                  {item.action == "write" && (
                    <div className="flex flex-row justify-end items-end w-full">
                      <button
                        onClick={() => {}}
                        className="rounded-lg bg-green-500 from-amber-600 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 text-white shadow-lg shadow-amber-600/20 hover:from-amber-500 hover:to-amber-400 active:scale-95 transition-all"
                      >
                        {item.mode == "payment"
                          ? "Pay"
                          : item.mode == "refund"
                            ? "Refund"
                            : item.mode == "delivery"
                              ? "View"
                              : item.mode == "repost"
                                ? "Repost"
                                : ""}
                      </button>
                    </div>
                  )}
                </div>
              ))}
            </section>
          </>
        )}
      </main>
    </>
  );
}

export default Notification;
