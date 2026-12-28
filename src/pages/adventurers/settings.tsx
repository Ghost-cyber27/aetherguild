import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { terms, termsMetadata } from "../../utils/terms";
import { TbWorldFilled } from "react-icons/tb";
import { IoMdSettings } from "react-icons/io";
import { IoHome } from "react-icons/io5";
import { useAuthStore } from "../../services/authStore";
import {
  changingPassword,
  updateBankInfo,
  updateProfileInfo,
} from "../../utils/functions";
import type { UserInfoUpdate } from "../../utils/types";

function Settings() {
  const navigation = useNavigate();
  const token = useAuthStore((state) => state.token);
  const user = useAuthStore((state) => state.user);
  const logout = useAuthStore((state) => state.logout);
  const [selectView, setSelectView] = useState<number>(0);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [bank, setBank] = useState(user?.user_metadata.bank_name ?? "");
  const [acct, setAcct] = useState(user?.user_metadata.account_number ?? "");
  const [name, setName] = useState(user?.user_metadata.display_name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");

  const skills: string[] = [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Python",
    "SQL",
    "AWS",
    "Docker",
    "Kubernetes",
    "Figma",
    "Java",
    "React Native",
    "Flutter",
    "C++",
    "C#",
    "Go",
    "Rust",
    "Swift",
    "Kotlin",
    "PHP",
    "Next.js",
    "Vue.js",
    "Tailwind",
    "Express.js",
    "Django",
    "Flask",
    "FastAPI",
    "PostgreSQL",
    "Firebase",
    "Supabase",
    "MongoDB",
    "Microsoft Azure",
    "Terraform",
    "Android",
    "iOS",
    "ML",
    "Pentesting",
    "Data Analysis",
  ];

  const toggleSkillsDropdown = () => {
    setIsOpen(!isOpen);
  };

  const toggleSkill = (skill: string) => {
    setSelectedSkills((prev) =>
      prev.includes(skill)
        ? prev.filter((item) => item !== skill)
        : [...prev, skill],
    );
  };

  if (!token || !user) {
    return;
  }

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
      <main className="flex flex-grow bg-[#0b0d10] flex-row justify-center gap-5">
        <section className="flex flex-col justify-between max-h-[300px] max-w-[800px] border border-[#d4af37] m-5 rounded-lg p-5">
          <button onClick={() => setSelectView(0)} className="hover:opacity-90">
            <span
              className={
                selectView == 0
                  ? "text-[#d4af37] transition"
                  : "text-white transition"
              }
            >
              Account Details
            </span>
          </button>
          <button onClick={() => setSelectView(1)} className="hover:opacity-90">
            <span
              className={
                selectView == 1
                  ? "text-[#d4af37] transition"
                  : "text-white transition"
              }
            >
              Password & Security
            </span>
          </button>
          <button onClick={() => setSelectView(2)} className="hover:opacity-90">
            <span
              className={
                selectView == 2
                  ? "text-[#d4af37] transition"
                  : "text-white transition"
              }
            >
              Bank Settings
            </span>
          </button>
          <button onClick={() => setSelectView(3)} className="hover:opacity-90">
            <span
              className={
                selectView == 3
                  ? "text-[#d4af37] transition"
                  : "text-white transition"
              }
            >
              Terms and Conditions
            </span>
          </button>
          <button
            onClick={() => {
              logout();
              navigation("/");
            }}
            className="hover:opacity-90"
          >
            <span className="text-white">Logout</span>
          </button>
        </section>
        <section className="w-[800px] border border-[#d4af37] m-5">
          {selectView == 1 ? (
            <div className="flex flex-col p-5 gap-5">
              <div className="flex flex-col items-start gap-3">
                <label>Old Password</label>
                <input
                  type="text"
                  required
                  onChange={(e) => setOldPass(e.target.value)}
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. Old Password....."
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>New Password</label>
                <input
                  type="text"
                  onChange={(e) => setNewPass(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. New Password...."
                />
              </div>
              <button
                onClick={async () => {
                  alert("Changing Password...");
                  console.log(oldPass);
                  const res = await changingPassword(newPass, token);
                  if (res) {
                    alert(res.message);
                  }
                }}
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
              >
                <span id="btnText">SAVE</span>
              </button>
            </div>
          ) : selectView == 2 ? (
            <div className="flex flex-col p-5 gap-5">
              <div className="flex flex-col items-start gap-3">
                <label>Bank Name</label>
                <input
                  type="text"
                  value={bank}
                  onChange={(e) => setBank(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. First Bank"
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Bank Account Number</label>
                <input
                  type="text"
                  value={acct}
                  onChange={(e) => setAcct(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. xxxxxxxxxx"
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Account Owner's Name </label>
                <input
                  type="text"
                  value={name}
                  disabled
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. John Doe"
                />
              </div>
              <button
                onClick={async () => {
                  alert("Updating Bank Information...");
                  const res = await updateBankInfo(acct, bank, token);

                  if (res) {
                    alert(res.message);
                  }
                }}
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
              >
                <span id="btnText">SAVE</span>
              </button>
            </div>
          ) : selectView == 3 ? (
            <div className="flex flex-col p-5">
              <h1 className="text-white">{termsMetadata.platformName}</h1>
              <span className="text-white">{termsMetadata.documentTitle}</span>
              <p className="mb-8 text-sm text-gray-500">
                Effective: {termsMetadata.effectiveDate}
                {" · "}
                Last updated: {termsMetadata.lastUpdated}{" "}
              </p>
              {terms.map((section) => (
                <section key={section.id} className="mb-8">
                  <h2 className="mb-3 text-xl text-white font-semibold">
                    {section.id}. {section.title}
                  </h2>

                  <div className="space-y-3 leading-7">
                    {section.content.map((paragraph, index) => (
                      <p key={index} className="text-white">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="p-5">
              <div className="flex flex-row gap-10">
                <div className="flex flex-col items-start justify-around p-5">
                  <div className="flex flex-col items-start gap-3">
                    <label>Full Name</label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                      className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                      placeholder="e.g. John Doe"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-3">
                    <label>Job Class / Primary Discipline</label>
                    <input
                      type="text"
                      value={user.user_metadata.job_class}
                      disabled
                      className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex flex-col items-start justify-around p-5">
                  <div className="flex flex-col items-start gap-3">
                    <label>Email</label>
                    <input
                      type="text"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                      placeholder="e.g. example@gmail.com"
                    />
                  </div>
                  <div className="flex flex-col items-start gap-3 relative">
                    <label>Realm Skills</label>
                    <button
                      type="button"
                      onClick={() => toggleSkillsDropdown()}
                      className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-left text-gray-400 focus:border-[#d4af37] focus:outline-none flex items-center justify-between"
                    >
                      <span id="selectedSkillsText">
                        {selectedSkills.length > 0
                          ? selectedSkills.join(", ")
                          : user.user_metadata.skills?.join(", ")}
                      </span>

                      <svg
                        className="w-4 h-4"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          stroke-linecap="round"
                          stroke-linejoin="round"
                          stroke-width="2"
                          d="m19 9-7 7-7-7"
                        />
                      </svg>
                    </button>

                    <div
                      className={
                        isOpen
                          ? "absolute z-50 mt-2 w-64 bg-[#12161c] border border-[#30363d] rounded-xl shadow-2xl p-2 max-h-64 overflow-y-auto"
                          : "hidden absolute z-50 mt-2 w-64 bg-[#12161c] border border-[#30363d] rounded-xl shadow-2xl p-2 max-h-64 overflow-y-auto"
                      }
                    >
                      {skills.map((skill: string) => (
                        <label
                          key={skill}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-[#1b2028] cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            value={skill}
                            className="skill-checkbox accent-[#d4af37]"
                            onClick={() => toggleSkill(skill)}
                          />

                          <span className="text-sm text-gray-300">{skill}</span>
                        </label>
                      ))}
                    </div>

                    <input type="hidden" id="regSkills" name="skills" />
                  </div>
                </div>
              </div>
              <div>
                <h2 className="text-white">Rank</h2>
                <h1 className="text-[#d4af37]">{user.user_metadata.rank}</h1>
              </div>
              <button
                onClick={async () => {
                  alert("Saving Information...");
                  const data: UserInfoUpdate = {
                    email: email,
                    full_name: name,
                    skills: selectedSkills,
                  };
                  const res = await updateProfileInfo(data, token);
                  if (res) alert(res.message);
                }}
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
              >
                <span id="btnText">SAVE</span>
              </button>
            </div>
          )}
        </section>
      </main>
    </>
  );
}

export default Settings;
