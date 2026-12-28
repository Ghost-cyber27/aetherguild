import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuthStore } from "../../services/authStore";

function Signup() {
  const [visible, setVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedSkills, setSelectedSkills] = useState<string[]>([]);
  const navigation = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [job, setJob] = useState<string>("");
  const signup = useAuthStore((state) => state.signUp);
  const signupAd = useAuthStore((state) => state.signUpAdventurer);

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
      <main className="flex-grow bg-[#0b0d10]">
        <div className="m-4 p-4 flex gap-3 mx-auto justify-center items-center">
          <button
            className="w-[500px] bg-transparent border-b border-[#d4af37] text-[#d4af37] font-semibold px-4 py-2 shadow-lg hover:bg-[#d4af37] hover:text-black transition text-sm"
            onClick={() => setVisible(false)}
          >
            Client
          </button>
          <button
            className="w-[500px] bg-transparent border-b border-[#d4af37] text-[#d4af37] font-semibold px-4 py-2 shadow-lg hover:bg-[#d4af37] hover:text-black transition text-sm"
            onClick={() => setVisible(true)}
          >
            Adventurers
          </button>
        </div>
        {visible ? (
          <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col items-center space-y-4 shadow-xl mx-auto gap-5 mt-5">
            <h2 className="text-lg font-bold text-[#bcab82] tracking-wide">
              Welcome Adventurer
            </h2>
            <form className="space-y-5 w-full max-w-[500px]">
              <div className="flex flex-col items-start gap-3">
                <label>Full Name</label>
                <input
                  type="text"
                  id="regName"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Email</label>
                <input
                  type="email"
                  id="regEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. user@example.com"
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Job Class / Primary Discipline</label>
                <select
                  id="regClass"
                  value={job}
                  onChange={(e) => {
                    console.log("job ==> ", e.target.value);
                    setJob(e.target.value);
                  }}
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                >
                  <optgroup label="Spellcasters & Core Architects">
                    <option value="web">
                      Web Rune-Crafters (Frontend & Full-Stack)
                    </option>
                    <option value="backend">
                      Core Alchemists (Backend & APIs)
                    </option>
                    <option value="mobile">
                      Mobile Pathfinders (iOS, Android, React Native)
                    </option>
                    <option value="gamedev">
                      World-Builders (Game Development)
                    </option>
                  </optgroup>

                  <optgroup label="Fortress Wardens & Scribes">
                    <option value="devops">
                      Citadel Engineers (DevOps & CI/CD)
                    </option>
                    <option value="cloud">
                      Sky-Realm Architects (AWS, GCP, Azure)
                    </option>
                    <option value="sre">
                      Shield-Bearer SREs (Reliability & Uptime)
                    </option>
                    <option value="database">
                      Vault Keepers (Database Administration)
                    </option>
                  </optgroup>

                  <optgroup label="Infiltrators & Defense Sentinels">
                    <option value="pentest">
                      Shadow Infiltrators (Penetration Testing)
                    </option>
                    <option value="security">
                      Realm Sentinels (Security Engineering)
                    </option>
                    <option value="appsec">
                      Code Wardens (AppSec & Code Analysis)
                    </option>
                    <option value="forensics">
                      Oracle Trackers (DFIR & Threat Hunting)
                    </option>
                  </optgroup>

                  <optgroup label="Seers & Data Alchemists">
                    <option value="dataeng">
                      Pipeline Navigators (Data Engineering)
                    </option>
                    <option value="datascience">
                      Oracle Diviners (Data Science & Analytics)
                    </option>
                    <option value="aiml">
                      Construct Summoners (AI, ML & LLMs)
                    </option>
                  </optgroup>

                  <optgroup label="Illusionists & Tacticians">
                    <option value="design">
                      Rune & UI Designers (UI/UX & Systems)
                    </option>
                    <option value="brand">
                      Brand Smiths (Visual & Graphic Design)
                    </option>
                    <option value="product">
                      Guild Commanders (Product Management)
                    </option>
                    <option value="techwriter">
                      Lore Masters (Technical Writing & Docs)
                    </option>
                  </optgroup>
                </select>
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
                      : "Select your skills..."}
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

                <p className="text-[10px] text-gray-500 mt-1">
                  Select all skills that apply.
                </p>
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Password</label>
                <input
                  type="password"
                  id="regPassword"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. your password..."
                />
              </div>
              <button
                type="submit"
                onClick={(e) => {
                  e.preventDefault();
                  setLoading(true);
                  console.log(
                    `name: ${name}, email: ${email}, job: ${job}, selectedSkills: ${selectedSkills}, password: ${password}`,
                  );
                  signupAd(name, email, job, selectedSkills, password);
                  setLoading(false);
                  if (!loading) navigation("/verify");
                }}
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
              >
                <span id="btnText">
                  {loading ? "Registering..." : "٩(◕‿◕)۶ Register"}
                </span>
              </button>
              <div className="border border-slate-800/80" />
              <div className="flex items-center flex-col">
                <Link to="/login">
                  <span className="text-[#d4af37]">
                    Already Have An Account, Login
                  </span>
                </Link>
              </div>
            </form>
          </div>
        ) : (
          <div className="w-full max-w-[500px] bg-[#0b0d10]/90 border border-slate-800/80 rounded-2xl p-6 sm:p-7 flex flex-col items-center space-y-4 shadow-xl mx-auto gap-5 mt-5">
            <h2 className="text-lg font-bold text-[#bcab82] tracking-wide">
              Welcome to The Guild
            </h2>
            <form className="space-y-5 w-full max-w-[500px]">
              <div className="flex flex-col items-start gap-3">
                <label>Full Name</label>
                <input
                  type="text"
                  id="regName"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. John Doe"
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Email</label>
                <input
                  type="email"
                  id="regEmail"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. user@example.com"
                />
              </div>
              <div className="flex flex-col items-start gap-3">
                <label>Password</label>
                <input
                  type="password"
                  id="regPassword"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-[#161b22] border border-[#30363d] rounded-xl p-3 text-sm text-white focus:border-[#d4af37] focus:outline-none"
                  placeholder="e.g. your password..."
                />
              </div>
              <button
                onClick={async (e) => {
                  e.preventDefault();
                  setLoading(true);
                  await signup(name, email, password);
                  setLoading(false);
                  if (!loading) navigation("/verify");
                }}
                type="submit"
                className="w-full bg-gradient-to-r from-[#d4af37] to-[#aa8c2c] text-black font-bold py-3.5 rounded-xl transition hover:opacity-90 shadow-lg text-sm uppercase tracking-wider mt-2"
              >
                <span id="btnText">
                  {loading ? "Registering..." : "٩(◕‿◕)۶ Register"}
                </span>
              </button>
              <div className="border border-slate-800/80" />
              <button
                type="submit"
                className="w-full bg-transparent border border-[#d4af37] text-[#d4af37] font-semibold px-4 py-2 rounded-lg shadow-lg hover:bg-[#d4af37] hover:text-black transition text-sm"
              >
                <span id="btnText">Register with Google</span>
              </button>
              <div className="flex items-center flex-col">
                <Link to="/login">
                  <span className="text-[#d4af37]">
                    Already Have An Account, Login
                  </span>
                </Link>
              </div>
            </form>
          </div>
        )}
      </main>
    </>
  );
}

export default Signup;
