import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { TbWorldFilled } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IoHome } from "react-icons/io5";
import { FaArrowDown } from "react-icons/fa";
import { CircularProgress } from "../components/circularProgress";
import type { Contract, SaveData, NotificationCreate } from "../../utils/types";
import { useAuthStore } from "../../services/authStore";
import { gettingContract, addNotification } from "../../utils/functions";
import Delivery from "../components/delivery";

function Dashboard() {
  const [activeUserId, setActiveUserId] = useState<number | null>(null);

  const [contract, setContract] = useState<Contract[]>([]);
  const [save, setSave] = useState<SaveData[]>([]);
  const [count, setCount] = useState<number[]>([]);
  const token = useAuthStore((state) => state.token);
  const [pressed, setPressed] = useState(false);
  const [conId, setConId] = useState(0);
  const [userId, setUserId] = useState("");
  const [reward, setReward] = useState(0);

  const closing = () => {
    setPressed(false);
  };

  const pressBtn = (id: number, index: number, len: number) => {
    console.log("count => ", count);
    setCount((prev) => {
      const updatedCount = [...prev, index];

      return updatedCount;
    });

    setSave((prev) => {
      const existing = prev.find((a) => a.contract_id === id);

      if (existing) {
        return prev.map((a) =>
          a.contract_id === id
            ? {
                ...a,
                count: a.count.includes(index) ? a.count : [...a.count, index],
                milestone_length: len,
              }
            : a,
        );
      }

      return [
        ...prev,
        {
          contract_id: id,
          count: [index],
          milestone_length: len,
        },
      ];
    });

    localStorage.setItem("save", JSON.stringify(save));
  };

  useEffect(() => {
    const getContract = async () => {
      if (!token) {
        return;
      }

      const result = await gettingContract(token);
      console.log("contract: ", result);
      if (result) {
        setContract(result.contracts);
        // local storage
        const res = JSON.parse(localStorage.getItem("save") || "");

        setSave(res);
      } else {
        setContract([]);
        setSave([]);
      }
    };

    getContract();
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
        <section className="flex m-5 justify-around">
          <div className="bg-[#171a20] flex flex-col border border-[#d4af37] rounded-lg p-10">
            <span className="text-[#d4af37] font-bold text-2xl">0</span>
            <span className="text-white font-bold text-2xl">
              Completed Quest
            </span>
          </div>
          <div className="bg-[#171a20] flex flex-col border border-[#d4af37] rounded-lg p-10">
            <span className="text-[#d4af37] font-bold text-2xl">0</span>
            <span className="text-white font-bold text-2xl">Failed Quest</span>
          </div>
          <div className="bg-[#171a20] flex flex-col border border-[#d4af37] rounded-lg p-10">
            <span className="text-[#d4af37] font-bold text-2xl">₦0</span>
            <span className="text-white font-bold text-2xl">Amount Earned</span>
          </div>
          <div className="bg-[#171a20] flex flex-col border border-[#d4af37] rounded-lg p-10">
            <span className="text-[#d4af37] font-bold text-2xl">0</span>
            <span className="text-white font-bold text-2xl">Xp Points</span>
          </div>
        </section>
        {contract.length == 0 ? (
          <section className="m-5 flex flex-col items-center justify-center">
            <div>
              <span className="text-white font-bold text-3xl">
                No Active Quests
              </span>
            </div>
          </section>
        ) : (
          <section className="m-5 flex flex-col items-start">
            <span className="text-white font-bold text-3xl font-serif">
              Active Quest
            </span>
            <div className="flex flex-col max-w w-full">
              {contract.map((item) => {
                const con = save.find((a) => a.contract_id == item.id);

                const completedMilestones = con?.count?.length ?? 0;
                const totalMilestones = item.quest?.quest_milestone.length;

                const progress =
                  totalMilestones === 0
                    ? 0
                    : (completedMilestones / totalMilestones) * 100;
                console.log("progress: ", progress);
                return (
                  <div
                    key={item.id}
                    className=" bg-[#0b0d10]flex border border-[#d4af37] rounded-lg p-5 mt-5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex flex-col items-start">
                        <span className="text-[#ffbf00] font-bold text-xl">
                          Title: {item.quest?.quest_name}
                        </span>
                        <span className="text-[#00d062] text-lg font-semibold">
                          Reward: ₦{item.reward}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="relative h-20 w-20">
                          <CircularProgress progress={progress} />
                        </div>
                        <FaArrowDown
                          color="white"
                          size={24}
                          onClick={() =>
                            setActiveUserId(
                              activeUserId === Number(item.id)
                                ? null
                                : Number(item.id),
                            )
                          }
                        />
                      </div>
                    </div>
                    {activeUserId === Number(item.id) && (
                      <div className="flex flex-col items-start mt-2 gap-2">
                        <p className="text-white text-lg">
                          Description: {item.quest.quest_description}
                        </p>
                        <p className="text-white text-lg">
                          Client: {item.quest.profile_name}
                        </p>
                        <p className="text-[#d4af37] font-bold">
                          Quest Rank: {item.quest.quest_rank}
                        </p>
                        <span className="text-white font-bold">
                          Milestones:
                        </span>
                        {item.quest.quest_milestone.map((x, index) => {
                          const isDone = save.some(
                            (a) =>
                              a.contract_id === item.id &&
                              a.count?.includes(index),
                          );

                          return (
                            <div
                              key={index}
                              className="w-full flex border border-[#FFD900] rounded-lg justify-between p-5"
                            >
                              <p className="text-white text-lg">
                                {">> "} {x.name}
                              </p>
                              <button
                                disabled={isDone}
                                onClick={async () => {
                                  if (isDone) return;

                                  pressBtn(
                                    item.id,
                                    index,
                                    item.quest.quest_milestone.length,
                                  );

                                  const data: NotificationCreate = {
                                    action: "read",
                                    message: `The ${x.name} milestone for ${item.quest.quest_name} have been fulfilled`,
                                    mode: "info",
                                    read: false,
                                    user_id: item.quest.profile_id,
                                  };
                                  // add notification function for updating
                                  await addNotification(data, token ?? "");
                                }}
                                className={`rounded-lg p-2 border ${
                                  isDone
                                    ? "bg-[#A6FF00] rounded-lg p-2 text-black hover:opacity-90"
                                    : "bg-[#022a1b] rounded-lg p-2 border border-[#A6FF00] text-[#A6FF00] hover:opacity-90"
                                }`}
                              >
                                {isDone ? "Done" : "Fulfilled"}
                              </button>
                            </div>
                          );
                          // possibly around here for the delivery button
                        })}
                        <p className="text-white">
                          Deliverables:{" "}
                          {item.quest.quest_deliverables.join(", ")} create a
                          button for it
                        </p>
                        <p className="text-[#D2042D] text-lg">
                          Deadline:{" "}
                          {new Date(item.quest.deadline).toLocaleDateString()}
                        </p>
                        {count.length == item.quest.quest_milestone.length && (
                          <div>
                            <button
                              onClick={() => {
                                setConId(item.id);
                                setUserId(item.quest.profile_id);
                                setReward(item.reward);
                                setPressed(true);
                              }}
                              className="bg-[#A6FF00] rounded-lg p-2 text-black hover:opacity-90"
                            >
                              Deliver
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}
        <Delivery
          id={conId.toString() ?? ""}
          user_id={userId}
          token={token ?? ""}
          reward={reward}
          isOpen={pressed}
          onClose={closing}
        />
      </main>
    </>
  );
}

export default Dashboard;
