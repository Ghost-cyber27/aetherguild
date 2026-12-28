import React, { useEffect, useState } from "react";
import type { AddQuestProps, ProposalProps } from "../../utils/types";
import { createQuest } from "../../utils/functions";
import { useAuthStore } from "../../services/authStore";

const AddQuest: React.FC<AddQuestProps> = ({
  isOpen,
  onClose,
  onQuestCreated,
}) => {
  const [opening, setOpening] = useState(false);
  const [desc, setDesc] = useState<string>("");
  const token = useAuthStore((state) => state.token);
  const [props, setProps] = useState<ProposalProps>();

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
  // how do i transfer the data gotten to the home
  const handleproposal = async () => {
    try {
      setOpening(true);
      if (!token) {
        throw new Error("Authentication token missing");
      }

      const result = await createQuest(token, desc);

      if (!result || !result.proposal) {
        throw new Error("Failed to create data");
      }

      // Store the actual proposal in state
      setProps(result.proposal);

      console.log("Generated proposal:", result.proposal);

      // Pass the actual result directly
      onQuestCreated(result.proposal);
    } catch (error) {
      console.error("api error: ", error);
      alert("Error.....");
      if (props) onQuestCreated(props);
      setOpening(false);
      onClose();
    } finally {
      setOpening(false);
      onClose();
    }
  };

  if (!isOpen) return null;

  if (opening) {
    return (
      <>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          {/* Modal Dialog Card */}
          <div className="relative w-full max-w-xl rounded-2xl border border-amber-500/30 bg-[#0d1322] p-6 text-slate-200 shadow-2xl shadow-amber-950/20 animate-scaleIn">
            {/* Header */}
            <div className="text-center py-16 space-y-6">
              <div className="relative w-20 h-20 mx-auto">
                <div className="absolute inset-0 rounded-full border-4 border-[#262b35]"></div>
                <div className="absolute inset-0 rounded-full border-4 border-[#d4af37] border-t-transparent animate-spin"></div>
                <div className="absolute inset-0 flex items-center justify-center font-serif font-bold text-[#d4af37] text-lg">
                  ⚔️
                </div>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white tracking-wider animate-glow">
                  Conjuring Your Quest Proposal...
                </h3>
                <p className="text-gray-400 text-xs mt-2">
                  Creating your quest proposal with help of the elemental tech
                  spirits.
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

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
        <div className="mb-4 flex">
          <span className="text-xs font-semibold font-serif uppercase tracking-wider text-amber-400">
            Post a New Quest Contract
          </span>
        </div>

        {/* Body Content */}
        <div className="flex flex-col space-y-4 text-sm text-slate-300 leading-relaxed">
          <div className="flex flex-col items-start gap-2">
            <label>Quest Description</label>
            <textarea
              required
              onChange={(e) => setDesc(e.target.value)}
              className="w-full min-h-[100px] bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
              placeholder="e.g. Give details of your expectations or what you want for the quest including price if you wish..."
            />
          </div>
        </div>

        {/* Actions / Footer */}
        <div className="mt-8 flex items-center justify-end gap-4 border-t border-slate-800/80 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              handleproposal();
            }}
            className="rounded-lg bg-[#d4af37] from-amber-600 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 shadow-lg shadow-amber-600/20 hover:from-amber-500 hover:to-amber-400 active:scale-95 transition-all"
          >
            Create Proposal
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddQuest;
