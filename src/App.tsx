import "./App.css";
import Landing from "./pages/auth/landing";
import Login from "./pages/auth/login";
import Signup from "./pages/auth/signup";
import ForgotPassword from "./pages/auth/forgotpassword";
import ResetPassword from "./pages/auth/resetPassword";
import Home from "./pages/client/home";
import Profile from "./pages/client/profile";
import Notification from "./pages/client/notification";
import MyQuest from "./pages/client/myquest";
import Dashboard from "./pages/adventurers/dashboard";
import Settings from "./pages/adventurers/settings";
import RankingList from "./pages/components/rankingList";
import GUildHall from "./pages/adventurers/guildhall";
import VerifyEmail from "./pages/auth/verifyEmail";
import ResetInfo from "./pages/auth/resetInfo";
import Payment from "./pages/components/payment";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { useAuthStore } from "./services/authStore";
import { useAuth } from "./services/useAuth";

function App() {
  const user = useAuthStore((state) => state.user);
  const role = useAuthStore((state) => state.role);
  // const expiresAt = useAuthStore((state) => state.expiresAt);
  // const logout = useAuthStore((state) => state.logout);
  console.log(user, role);

  useAuth();

  // useEffect(() => {
  //   if (!user || !expiresAt) return console.log("no user");

  //   const remainingTime = expiresAt - Date.now();
  //   console.log(Date.now());

  //   if (remainingTime <= 0) {
  //     logout();
  //   }

  //   const timer = setTimeout(() => {
  //     logout();
  //   }, remainingTime);

  //   return () => clearTimeout(timer);
  // }, [user, expiresAt, logout]);

  if (user && !role) {
    return <div>Loading your account...</div>;
  }

  return (
    <BrowserRouter basename="/aetherguild">
      <Routes>
        {!user ? (
          <>
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/verify" element={<VerifyEmail />} />
            <Route path="/forgotpassword" element={<ForgotPassword />} />
            <Route path="/resetpassword" element={<ResetPassword />} />
            <Route path="/reset" element={<ResetInfo />} />
          </>
        ) : role === "client" ? (
          <>
            <Route path="/home" element={<Home />} />
            <Route path="/myquest" element={<MyQuest />} />
            <Route path="/notification" element={<Notification />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/ranking" element={<RankingList />} />
            <Route path="/payment" element={<Payment />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </>
        ) : role === "adventurer" ? (
          <>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/guildhall" element={<GUildHall />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="/ranking" element={<RankingList />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </>
        ) : (
          <Route path="*" element={<Navigate to="/" replace />} />
        )}
      </Routes>
    </BrowserRouter>
  );
}

export default App;

// type TestData = {
//   id: string;
//   name: string;
//   quest: string[];
// };

// type SaveData = {
//   contract_id: string;
//   milestone_length: number;
//   count: number[];
// };

// function App() {
//   const data: TestData[] = [
//     { id: "1", name: "frontend", quest: ["one", "two", "three"] },
//     { id: "2", name: "backend", quest: ["apple", "orange"] },
//     { id: "3", name: "devops", quest: ["Jesus"] },
//   ];
//   const [save, setSave] = useState<SaveData[]>([]);
//   const [count, setCount] = useState<number[]>([]);
//   const totalMilestone = data.reduce(
//     (total, item) => total + item.quest.length,
//     0,
//   );
//   console.log("milestone => ", totalMilestone);
//   const totalCount = count.length;
//   console.log("count => ", totalCount);
//   console.log("saved data => ", save);

//   const pressBtn = (id: string, index: number, len: number) => {
//     setCount((prev) => {
//       const updatedCount = [...prev, index];

//       return updatedCount;
//     });

//     setSave((prev) => {
//       const existing = prev.find((a) => a.contract_id === id);

//       if (existing) {
//         return prev.map((a) =>
//           a.contract_id === id
//             ? {
//                 ...a,
//                 count: a.count.includes(index) ? a.count : [...a.count, index],
//                 milestone_length: len,
//               }
//             : a,
//         );
//       }

//       return [
//         ...prev,
//         {
//           contract_id: id,
//           count: [index],
//           milestone_length: len,
//         },
//       ];
//     });
//   };

//   return (
//     <>
//       <div className="bg-white flex w-full h-full">
//         {data.map((item) => {
//           const contract = save.find((a) => a.contract_id === item.id);

//           const completedMilestones = contract?.count?.length ?? 0;
//           const totalMilestones = item.quest.length;

//           const progress =
//             totalMilestones === 0
//               ? 0
//               : (completedMilestones / totalMilestones) * 100;
//           console.log("progress: ", progress);
//           return (
//             <div key={item.id} className="flex flex-col w-full">
//               <span className="text-2xl">
//                 {" >> "}
//                 {item.name} ({item.quest.length})
//               </span>
//               <div className="w-full bg-gray-200 rounded-full h-3">
//                 <div
//                   className="bg-green-500 h-3 rounded-full transition-all duration-500"
//                   style={{ width: `${progress}%` }}
//                 />
//               </div>

//               {item.quest.map((x, index) => {
//                 const isDone = save.some(
//                   (a) => a.contract_id === item.id && a.count?.includes(index),
//                 );

//                 return (
//                   <div key={index}>
//                     <span className="text-xl">{x}</span>

//                     <button
//                       disabled={isDone}
//                       onClick={() => {
//                         if (isDone) return;

//                         pressBtn(item.id, index, item.quest.length);
//                       }}
//                       className={`rounded-lg p-2 border ${
//                         isDone
//                           ? "bg-gray-500 border-gray-400 text-white cursor-not-allowed"
//                           : "bg-[#022a1b] border-[#A6FF00] text-[#A6FF00] hover:opacity-90"
//                       }`}
//                     >
//                       {isDone ? "done" : "hello"}
//                     </button>
//                   </div>
//                 );
//               })}
//             </div>
//           );
//         })}
//       </div>
//     </>
//   );
// }
