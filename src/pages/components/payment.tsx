import { useSearchParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { verify_payment, addQuests, save_payment } from "../../utils/functions";
import { useDataStore } from "../../services/proposalStore";
import type { QuestCreate, PaymentData } from "../../utils/types";
import { useAuthStore } from "../../services/authStore";

function Payment() {
  console.log("PAYMENT COMPONENT MOUNTED");
  const [searchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);
  const reference = searchParams.get("reference");
  const navigation = useNavigate();
  const data = useDataStore((state) => state.data);
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);

  useEffect(() => {
    const verification = async () => {
      if (!reference || !data || !token || !user) {
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const refined_data: QuestCreate = {
          profile_name: user.user_metadata.display_name,
          profile_id: user.id,
          quest_name: data.title,
          quest_category: data.category,
          quest_rank: data.rank,
          quest_description: data.description,
          quest_skill: data.required_skills,
          quest_complexity: data.complexity,
          quest_milestone: data.milestones,
          quest_deliverables: data.deliverables,
          quest_reward: Number(data.price.replace(/[₦,]/g, "")),
          status: "open",
          deadline: new Date(),
        };

        const payment_data1: PaymentData = {
          note: "Payment for publishing quest successful",
          reference_id: reference,
          status: "success",
          type: "fee",
          user_id: user.id,
        };

        const payment_data2: PaymentData = {
          note: "Payment for publishing quest failed",
          reference_id: reference,
          status: "failed",
          type: "fee",
          user_id: user.id,
        };

        console.log("refined data: ", refined_data);

        console.log("Payment reference:", reference);

        const res = await verify_payment(reference);

        console.log("Verification result:", res);

        if (res.status === "success") {
          const [first, second] = await Promise.all([
            addQuests(refined_data, token),
            save_payment(payment_data1, token),
          ]);
          console.log("quest: ", first, "payment: ", second);

          setTimeout(() => {
            navigation("/home");
          }, 3000);
        } else {
          console.error("Payment verification failed");
          await save_payment(payment_data2, token);
        }
      } catch (error) {
        console.error("Payment verification error:", error);
      } finally {
        setLoading(false);
      }
    };

    verification();
  }, [reference, data, navigation, token, user]);

  if (loading) {
    return (
      <>
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
          {/* Modal Dialog Card */}
          <div className="relative w-full max-w-xl rounded-2xl border border-amber-500/30 bg-[#0d1322] p-6 text-slate-200 shadow-2xl shadow-amber-950/20 animate-scaleIn">
            {/* Header */}
            <div className="text-center py-16 space-y-6">
              <div className="relative w-55 h-20 mx-auto">
                <div className="absolute inset-0 flex items-center justify-center font-serif font-bold text-[#d4af37] text-lg">
                  (づ ◕‿◕ )づ
                </div>
              </div>
              <div>
                <h3 className="text-xl font-serif font-bold text-white tracking-wider animate-glow">
                  Quest Fee Successfull
                </h3>
                <p className="text-gray-400 text-xs mt-2">
                  Thank you for your co-operation!!.
                </p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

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
                Verify Quest Fee...
              </h3>
              <p className="text-gray-400 text-xs mt-2">
                Currently verifying payment made for quest publishing fee, This
                is to discourage quest spamming.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Payment;
