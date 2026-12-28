import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TbWorldFilled } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IoHome } from "react-icons/io5";
import { IoPersonCircleSharp } from "react-icons/io5";
import QuestReview from "../components/questReview";
import type { QuestData, adventurers } from "../../utils/types";
import { shorten, getAdventurers, getQuests } from "../../utils/functions";
import RankDetails from "../components/rankDetails";
import { useAuthStore } from "../../services/authStore";

function GUildHall() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedQuest, setSelectedQuest] = useState<QuestData | null>(null);
  const [quest, setQuest] = useState<QuestData[] | []>([]);
  const [details, setDetails] = useState(false);
  //const user = useAuthStore((state) => state.user);
  const token = useAuthStore((state) => state.token);
  const [advent, setAdvent] = useState<adventurers[] | []>([]);
  const [selectedAdvent, setSelectedAdvent] = useState<adventurers | null>(
    null,
  );
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("");
  const [rank, setRank] = useState("");
  const [order, setOrder] = useState("");

  const handleOpenModal = (questData: QuestData | null = null): void => {
    setSelectedQuest(questData);
    setIsModalOpen(true);
  };

  const handleCloseModal = (): void => {
    setIsModalOpen(false);
  };

  const openDetails = (item: adventurers) => {
    setDetails(true);
    setSelectedAdvent(item);
  };

  const closeDetails = () => {
    setDetails(false);
  };

  const filterCategory = (value: string) => {
    setCategory(value);

    if (value != "all") {
      const newQuest = quest.filter((item) => item.quest_category == value);
      setQuest(newQuest);
    }
  };

  const filterRank = (value: string) => {
    setRank(value);

    if (value != "all") {
      const newQuest = quest.filter((item) => item.quest_rank == value);
      setQuest(newQuest);
    }
  };
  // fix
  const filterOrder = (value: string) => {
    setOrder(value);

    if (value == "old") {
      const newQuest = quest.sort(
        (a, b) => b.deadline.getDate() - a.deadline.getDate(),
      );
      setQuest(newQuest);
    }
  };

  useEffect(() => {
    let cancelled = false;
    const requestId = Math.random().toString(36).slice(2, 8);

    const gettingQuest = async () => {
      if (!token) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        console.log(`[${requestId}] REQUEST STARTED`);

        const [first, second] = await Promise.all([
          getQuests(token),
          getAdventurers(token),
        ]);

        console.log(`[${requestId}] QUEST RESPONSE:`, first);
        console.log(`[${requestId}] ADVENTURER RESPONSE:`, second);

        if (cancelled) return;

        setQuest(first.quests || []);
        setAdvent(second.data.data || []);
      } catch (error) {
        console.error(`[${requestId}] ERROR:`, error);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    gettingQuest();

    return () => {
      cancelled = true;
    };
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
          <Link to="/dashboard">
            <div className="flex items-center hover:opacity-90">
              <IoHome size={24} color="#d4af37" />
              <span className=" text-[#d4af37] font-semibold px-3 py-2 transition text-sm">
                Dashboard
              </span>
            </div>
          </Link>
          <Link to="/guildhall">
            <div className="flex items-center hover:opacity-90">
              <TbWorldFilled size={24} color="#d4af37" />
              <span className=" text-[#d4af37] font-semibold px-3 py-2 transition text-sm">
                Guild Hall
              </span>
            </div>
          </Link>
          <Link to="/settings">
            <div className="flex items-center hover:opacity-90">
              <IoMdSettings size={24} color="#d4af37" />
              <span className=" text-[#d4af37] font-semibold px-3 py-2 transition text-sm">
                Settings
              </span>
            </div>
          </Link>
        </div>
      </nav>
      <main className="flex-grow bg-[#0b0d10]">
        <section className="bg-[#171a20] flex flex-row justify-between m-5 border border-[#d4af37] p-10 rounded-lg shadow-lg">
          <div className="flex flex-col items-start">
            <h2 className="text-white text-xl font-bold">Guild Hall</h2>
            <span className="font-serif">
              Welcome to the Guild Hall, Discover contracts tailored to your
              journey across the digital realms.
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
            <section>
              <div className="flex flex-col items-start p-5 gap-3">
                <div className="w-full flex flex-row justify-between">
                  <span className="text-white font-bold">
                    Top Ranking Adventurers
                  </span>
                  <Link to="/ranking">
                    <span className="text-[#d4af37] hover:opacity-90">
                      See All {">"}
                    </span>
                  </Link>
                </div>
                <div className="flex gap-4">
                  {advent.slice(0, 5).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => openDetails(item)}
                      className="w-full bg-[#171a20] flex flex-col gap-2 m-5 border border-[#d4af37] p-3 rounded-lg shadow-lg hover:opacity-90"
                    >
                      <div className="flex flex-row">
                        <img
                          src={`https://api.dicebear.com/10.x/adventurer-neutral/svg?seed=${encodeURIComponent(item.full_name.split(" ")[0])}`}
                          alt={`${item.full_name}'s avatar`}
                          width={50}
                          height={25}
                          className="rounded-full m-1"
                        />
                        <div className="flex flex-col items-start">
                          <span className="bg-[#431b00] border border-[#d4af37] p-1 rounded-lg shadow-lg text-[#d4af37]">
                            Rank {item.rank}
                          </span>
                          <span className="text-white font-serif font-bold">
                            {item.full_name}
                          </span>
                        </div>
                      </div>
                      <div className="flex flex-row">
                        {item.skills.slice(0, 3).map((skill, index) => (
                          <span
                            key={index}
                            className="text-white border border-[#d4af37] m-2 p-1 rounded-lg"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex p-10">
                <span className="text-white font-bold">Quest Board</span>
              </div>
              <div className="flex flex-row m-5 gap-5 justify-between p-5">
                <div className="flex flex-col items-start">
                  <label className="text-white">Category</label>
                  <select
                    value={category}
                    onChange={(e) => {
                      console.log("category => ", e.target.value);
                      filterCategory(e.target.value);
                    }}
                    className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  >
                    <optgroup label="category">
                      <option value="all">All Categories</option>
                      <option value="Spellcasters & Core Architects">
                        Spellcasters & Core Architects
                      </option>
                      <option value="Fortress Wardens & Scribes">
                        Fortress Wardens & Scribes
                      </option>
                      <option value="Infiltrators & Defense Sentinels">
                        Infiltrators & Defense Sentinels
                      </option>
                      <option value="Seers & Data Alchemists">
                        Seers & Data Alchemists
                      </option>
                      <option value="Illusionists & Tacticians">
                        Illusionists & Tacticians
                      </option>
                    </optgroup>
                  </select>
                </div>
                <div className="flex flex-col items-start">
                  <label className="text-white">Rank Required</label>
                  <select
                    value={rank}
                    onChange={(e) => {
                      console.log("rank => ", e.target.value);
                      filterRank(e.target.value);
                    }}
                    className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  >
                    <optgroup>
                      <option value="all">All Guild Ranks (F to S)</option>
                      <option value="f">F</option>
                      <option value="e">E</option>
                      <option value="d">D</option>
                      <option value="c">C</option>
                      <option value="b">B</option>
                      <option value="a">A</option>
                      <option value="s">S</option>
                    </optgroup>
                  </select>
                </div>
                <div className="flex flex-col items-start">
                  <label className="text-white">Sort Order</label>
                  <select
                    value={order}
                    onChange={(e) => {
                      console.log("order => ", e.target.value);
                      filterOrder(e.target.value);
                    }}
                    className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  >
                    <optgroup>
                      <option value="new">Newest Quests</option>
                      <option value="old">Oldest Quests</option>
                    </optgroup>
                  </select>
                </div>
              </div>
              <div className="m-1 grid grid-cols-3 gap-3">
                {quest.map((item, index) => (
                  <div
                    key={index}
                    className="w-full-[570px] bg-[#171a20] flex flex-col items-start gap-1 m-5 border border-[#d4af37] p-10 rounded-lg shadow-lg hover:opacity-90"
                    onClick={() => handleOpenModal(item)}
                  >
                    <div className="w-full flex flex-row justify-between">
                      <span className="bg-[#431b00] border border-[#d4af37] p-1 rounded-lg shadow-lg text-[#d4af37]">
                        Required: {item.quest_rank} Rank
                      </span>
                      <span className="text-[#d4af37] text-lg font-bold">
                        ₦{item.quest_reward}
                      </span>
                    </div>
                    <div className="mt-3">
                      <h2 className="text-[#d4af37] font-bold">
                        {item.quest_name}
                      </h2>
                    </div>
                    <p className="w-full text-left text-white">
                      {shorten(item.quest_description)}
                    </p>
                    <div className="flex flex-row gap-3 flex-wrap m-3">
                      {item.quest_skill.map((skill) => (
                        <div key={skill}>
                          <span className="bg-[#171a20] border border-gray-500 p-2 rounded-lg shadow-lg text-white">
                            {skill}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="w-full flex justify-between">
                      <span className="flex flex-row gap-3 text-white">
                        <IoPersonCircleSharp size={30} color="#d4af37" />
                        {item.profile_name}
                      </span>
                      <p className="text-[#d4af37]">
                        {/*item.deadline.getDate()*/}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <QuestReview
                token={token ?? ""}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                questData={selectedQuest}
              />
              <RankDetails
                token={token ?? ""}
                data={selectedAdvent ?? null}
                isOpen={details}
                onClose={closeDetails}
              />
            </section>
          </>
        )}
      </main>
    </>
  );
}

export default GUildHall;
