import React, { useEffect, useState } from "react";
import type { DeliveryModalProps } from "../../utils/types";
import { deliveryOptions, escrowPayment } from "../../utils/functions";

const Delivery: React.FC<DeliveryModalProps> = ({
  token,
  id,
  user_id,
  reward,
  isOpen,
  onClose,
}) => {
  const [pressed, setPressed] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [link, setLink] = useState<string | null>(null);

  // function for sending the finished product
  const sendPacket = async () => {
    // you can create an array of objects for the banks with their respective bank codes
    if (file) {
      const result = await deliveryOptions(id, user_id, token, file, undefined);
      console.log("success: ", result);
      alert(`${result.message} ${"\n"} Transferring your reward`);
      // pass the bank code in the function
      await escrowPayment(reward, token);
    } else if (link) {
      const result = await deliveryOptions(id, user_id, token, undefined, link);
      console.log("success: ", result);
      alert(result.message);
      // pass the bank code in the function
      await escrowPayment(reward, token);
    }
  };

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

  if (!token) return null;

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
            <h1 className="font-serif text-amber-400">Choose your option</h1>
          </div>

          {/* Body Content */}
          <div className="text-left space-y-4 text-sm text-slate-300 leading-relaxed">
            <div className="flex gap-2">
              <button
                onClick={() => setPressed(false)}
                className="w-full border-b border-[#d4af37] text-[#d4af37] font-bold hover:bg-[#d4af37] hover:text-black"
              >
                Link
              </button>
              <button
                onClick={() => setPressed(true)}
                className="w-full border-b border-[#d4af37] text-[#d4af37] font-bold hover:bg-[#d4af37] hover:text-black"
              >
                File
              </button>
            </div>
            <div className="flex-1 mt-3 items-center justify-center p-5 w-full">
              {pressed ? (
                <div>
                  <input
                    type="file"
                    onChange={(e) => {
                      if (e.target.files && e.target.files.length > 0) {
                        setFile(e.target.files[0]);
                      } else {
                        setFile(null);
                      }
                    }}
                    required
                    className="w-full bg-[#161b22] border border-[#d4af37] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                    placeholder="Choose file..."
                  />
                </div>
              ) : (
                <div>
                  <input
                    type="url"
                    onChange={(e) => {
                      setLink(e.target.value);
                    }}
                    className="w-full bg-[#161b22] border border-white rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                    placeholder="Github Link or Any Other Link..."
                  />
                </div>
              )}
            </div>
          </div>

          {/* Actions / Footer */}
          <div className="mt-8 flex items-center justify-end gap-4 border-t border-slate-800/80 pt-4">
            <button
              type="button"
              onClick={async () => {
                alert("Delivering....");
                await sendPacket();
                onClose();
              }}
              className="rounded-lg bg-[#3ad123] from-amber-600 to-amber-500 px-5 py-2.5 text-sm font-semibold text-slate-950 text-white shadow-lg shadow-amber-600/20 hover:from-amber-500 hover:to-amber-400 active:scale-95 transition-all"
            >
              Send
            </button>
          </div>
        </div>
      </div>
    );
  }
};

export default Delivery;
