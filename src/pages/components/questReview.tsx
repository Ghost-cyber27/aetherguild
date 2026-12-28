import React, { useEffect } from "react";
import type {
  QuestModalProps,
  UpdateQuest,
  NotificationCreate,
} from "../../utils/types";
import { updateQuestStatus, addNotification } from "../../utils/functions";

const QuestReview: React.FC<QuestModalProps> = ({
  token,
  isOpen,
  onClose,
  questData,
}) => {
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

  if (!isOpen) return null;

  if (!questData) return;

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

          {/* Header */}
          <div className="mb-4 text-left">
            <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              REQUIRED RANK: {questData.quest_rank}
            </span>
            <h2 className="mt-1 text-2xl font-bold font-serif text-slate-100">
              {questData.quest_name}
            </h2>
            <div className="mt-2 text-xl font-extrabold text-amber-400">
              {questData.quest_reward}
            </div>
          </div>

          {/* Body Content */}
          <div className="text-left space-y-4 text-sm text-slate-300 leading-relaxed">
            <p>{questData.quest_description}</p>

            {questData.quest_deliverables.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                  Deliverables
                </h3>
                <ul className="list-disc list-inside space-y-1 text-slate-300">
                  {questData.quest_deliverables.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Actions / Footer */}
          <div className="mt-8 flex items-center justify-end gap-4 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={() => {
                alert("Accepting quest...");
                const data: UpdateQuest = {
                  quest_id: questData.id,
                  reward: questData.quest_reward,
                  status: "pending",
                };

                const notice: NotificationCreate = {
                  message: "Your Quest have been Accepted by an Adventurer",
                  read: false,
                  action: "read",
                  mode: "info",
                };
                updateQuestStatus(data, token);
                addNotification(notice, token);
                onClose();
              }}
              className="rounded-lg bg-[#3ad123] from-amber-600 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 text-white shadow-lg shadow-amber-600/20 hover:from-amber-500 hover:to-amber-400 active:scale-95 transition-all"
            >
              Accept
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default QuestReview;
