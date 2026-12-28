import React, { useEffect, useState } from "react";
import type { RankingProps } from "../../utils/types";
import { getAdContract } from "../../utils/functions";

/**
 * data to pass
 * rank
 * name
 * job
 * skill
 * xp
 * FROM CONTRACT
 * contract completed
 * contract failed
 * total reward received
 */

const RankDetails: React.FC<RankingProps> = ({
  token,
  data,
  isOpen,
  onClose,
}) => {
  const [complete, setComplete] = useState<number>(0);
  const [failed, setFailed] = useState<number>(0);
  const [reward, setReward] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  //{"data":{"data":[{"id":1,"quest_id":"4","adventurer_id":"01356ad1-5b9e-4bea-8394-31bd40771e56","status":"pending","reward":200000,"created_at":"2026-11-30T08:40:29.771281+00:00"}],"count":null}}

  useEffect(() => {
    const calculation = async () => {
      if (!data || !token) return;
      console.log("adventurer_id: ", data.supabase_user_id);

      setLoading(true);
      const result = await getAdContract(data.supabase_user_id, token);
      console.log("result => ", result);

      if (result && result.length > 0) {
        const com = result.filter((item) => item.status == "complete");
        const fail = result.filter((item) => item.status == "failed");
        const price = result.reduce((x, y) => {
          if (y.status === "complete") {
            return x + y.reward;
          }

          return x;
        }, 0);

        setComplete(com.length);
        setFailed(fail.length);
        setReward(price);
        setLoading(false);
      } else {
        setLoading(false);
      }
    };

    calculation();
  }, [token, data]);

  if (!isOpen) return null;

  if (!data) {
    return null;
  }
  const total: number = 100000;
  const progress = (data.xp / total) * 100;

  if (isOpen) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
        onClick={onClose}
      >
        {/* Modal Dialog Card */}
        <div
          className="relative w-full max-w-xl rounded-2xl border border-amber-500/30 bg-[#0d1322] p-6 text-slate-200 shadow-2xl shadow-amber-950/20 animate-scaleIn"
          onClick={(e: React.MouseEvent<HTMLDivElement>) => e.stopPropagation()}
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors"
            aria-label="Close modal"
            type="button"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/*first section */}
          <div className="flex gap-2">
            <img
              src={`https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${encodeURIComponent(data.full_name.split(" ")[0])}`}
              alt={`${data.full_name}'s avatar`}
              width={120}
              height={60}
              className="rounded-lg m-1"
            />
            <div className="flex flex-col items-start">
              <span className="bg-[#431b00] border border-[#d4af37] p-1 rounded-lg shadow-lg text-[#d4af37]">
                Rank: {data.rank}
              </span>
              <span className="text-3xl font-serif">{data.full_name}</span>
              <span>{data.job}</span>
              <div className="flex flex-row flex-wrap gap-2">
                {(data?.skills ?? []).slice(0, 3).map((item, index) => (
                  <div
                    key={index}
                    className="border border-[#d4af37] p-2 rounded-lg"
                  >
                    <span className="text-white">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/*second section */}
          <div className="mt-4 gap-2">
            <div className="flex justify-between">
              <span className="text-[#d4af37] font-serif">
                XP Progress: {data.xp}
              </span>
              <span className="text-grey font-serif">Goal: 100,000</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5 mt-2">
              <div
                className={`bg-[#d4af37] h-2.5 rounded-full`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
          </div>

          {/*third section */}
          <div className="flex mt-3 gap-2">
            <div className="flex flex-col w-[200px] border border-[#d4af37] p-2 rounded-lg">
              <span className="font-serif text-xl font-bold text-[#d4af37]">
                {loading ? "Processing.." : complete}
              </span>
              <span>Quest Completed</span>
            </div>
            <div className="flex flex-col w-[200px] border border-[#d4af37] p-2 rounded-lg">
              <span className="font-serif text-xl font-bold text-[#d4af37]">
                {loading ? "Processing.." : failed}
              </span>
              <span>Quest Failed</span>
            </div>
            <div className="flex flex-col w-[200px] border border-[#d4af37] p-2 rounded-lg">
              <span className="font-serif text-xl font-bold text-[#d4af37]">
                {loading ? "Processing.." : "₦" + reward}
              </span>
              <span>Reward</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
};

export default RankDetails;
