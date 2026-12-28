import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import type { adventurers } from "../../utils/types";
import RankDetails from "./rankDetails";
import { getAdventurers } from "../../utils/functions";
import { useAuthStore } from "../../services/authStore";

function RankingList() {
  const [details, setDetails] = useState(false);
  const [advent, setAdvent] = useState<adventurers[] | []>([]);
  const token = useAuthStore((state) => state.token);
  const [selectedAdvent, setSelectedAdvent] = useState<adventurers | null>(
    null,
  );

  const openDetails = (item: adventurers) => {
    setDetails(true);
    setSelectedAdvent(item);
  };

  const closeDetails = () => {
    setDetails(false);
  };

  useEffect(() => {
    const getData = async () => {
      if (!token) {
        return console.log("no token");
      }

      const result = await getAdventurers(token);
      console.log("ranking: ", result.data.data);
      setAdvent(result.data.data);
    };

    getData();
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
      </nav>
      <main className=" flex flex-grow justify-center bg-[#0b0d10]">
        <div className="w-[900px] bg-[#171a20] flex flex-col m-5 border border-[#d4af37] p-10 rounded-lg shadow-lg gap-5">
          <div className="flex items-center justify-around">
            <label className="text-white font-bold">Pic</label>
            <label className="text-white font-bold">Name</label>
            <label className="text-white font-bold">Rank</label>
          </div>
          {Array.isArray(advent) &&
            advent.map((item) => (
              <div
                key={item.id}
                onClick={() => openDetails(item)}
                className="flex items-center justify-around hover:opacity-90 border border-[#d4af37] rounded-xl text-left"
              >
                <img
                  src={`https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${encodeURIComponent(item.full_name.split(" ")[0] || "Adventurer")}`}
                  alt={`${item.full_name}'s avatar`}
                  width={50}
                  height={25}
                  className="rounded-full m-1"
                />
                <span className="font-bold text-white">{item.full_name}</span>
                <span className="text-[#d4af37] font-bold">
                  Rank: {item.rank}
                </span>
              </div>
            ))}
        </div>
        <RankDetails
          token={token ?? ""}
          data={selectedAdvent}
          isOpen={details}
          onClose={closeDetails}
        />
      </main>
    </>
  );
}

export default RankingList;
