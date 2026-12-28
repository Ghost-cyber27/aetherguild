import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { AiFillContainer } from "react-icons/ai";
import { FaBell } from "react-icons/fa6";
import { IoPersonCircleSharp } from "react-icons/io5";
import { IoHome } from "react-icons/io5";
import type { QuestData } from "../../utils/types";
import QuestDetails from "../components/questDetails";
import { shorten, getMyQuests } from "../../utils/functions";
import { useAuthStore } from "../../services/authStore";

function MyQuest() {
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [selectedQuest, setSelectedQuest] = useState<QuestData | null>(null);
  const [quest, setQuest] = useState<QuestData[] | []>([]);
  const token = useAuthStore((state) => state.token);
  const [loading, setLoading] = useState(true);

  const handleOpenModal = (questData: QuestData | null = null): void => {
    setSelectedQuest(questData);
    setIsModalOpen(true);
  };

  const handleCloseModal = (): void => {
    setIsModalOpen(false);
  };

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      if (!token) {
        return;
      }
      const result = await getMyQuests(token);
      console.log("my quest: ", result.quests);
      setQuest(result.quests);
      setLoading(false);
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
            <h2 className="text-white text-xl font-bold">My Quest Board</h2>
            <span className="font-serif">
              Discover contracts tailored to your journey and meet fellow
              adventurers across the digital realms.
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
              {!Array.isArray(quest) || quest.length === 0 ? (
                <div className="w-full p-20">
                  <span className="text-white text-3xl font-serif font-bold">
                    You have no quest of your own
                  </span>
                </div>
              ) : (
                <>
                  <div className="m-3 grid grid-cols-3 gap-3">
                    {Array.isArray(quest) &&
                      quest.map((item, index) => (
                        <div
                          key={index}
                          className="max-w w-full-[570px] bg-[#171a20] flex flex-col items-start gap-1 m-5 border border-[#d4af37] p-10 rounded-lg shadow-lg hover:opacity-90"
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
                            {item.quest_skill.map((skill: string) => (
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
                              {new Date(item.deadline).toLocaleDateString()}
                            </p>
                          </div>
                        </div>
                      ))}
                  </div>
                </>
              )}
              <QuestDetails
                token={token ?? ""}
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                questData={selectedQuest}
              />
            </section>
          </>
        )}
      </main>
    </>
  );
}

export default MyQuest;
