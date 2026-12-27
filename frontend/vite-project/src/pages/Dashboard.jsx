import { useState } from "react";
import { motion } from "motion/react";
import { FiVideo, FiFileText, FiMap, FiArrowRight } from "react-icons/fi";
import Sidebar from "../components/Sidebar";

const cards = [
  {
    title: "Mock Interview",
    description: "Practice interview questions and improve your answers.",
    icon: FiVideo,
    page: "Interviews",
    color: "bg-violet-100 text-violet-700",
  },
  {
    title: "Resume Builder",
    description: "Create a professional resume with AI assistance.",
    icon: FiFileText,
    page: "Resume Builder",
    color: "bg-blue-100 text-blue-700",
  },
  {
    title: "Resume Scorer",
    description: "evaluate your resume from ai and get score",
    icon: FiMap,
    page: "Resume scorer",
    color: "bg-emerald-100 text-emerald-700",
  },

  {
    title: "Roadmap Builder",
    description: "Build a learning roadmap for your career goals.",
    icon: FiMap,
    page: "Roadmap Builder",
    color: "bg-emerald-100 text-emerald-700",
  },


  
];

export default function Dashboard({ user, onLogout, onNewInterview }) {
  const [active, setActive] = useState("Overview");
  const firstName = user?.name?.split(" ")[0] || "User";

  return (
    <div className="flex min-h-screen bg-gray-50 text-gray-900">
      <Sidebar
        user={user}
        active={active}
        onNavigate={setActive}
        onNewInterview={onNewInterview}
        onLogout={onLogout}
      />

      <main className="min-w-0 flex-1 overflow-y-auto px-5 pb-10 pt-20 md:p-8">
        {active === "Overview" ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-6xl"
          >
            <p className="text-sm font-medium text-violet-600">Overview</p>
            <h1 className="mt-2 text-3xl font-bold md:text-4xl">
              Hi, {firstName} 👋
            </h1>
            <p className="mt-2 text-gray-500">
              Welcome to your AI interview preparation dashboard.
            </p>

            <div className="mt-8 rounded-2xl border border-violet-100 bg-violet-50 p-6">
              <h2 className="text-xl font-semibold">Ready to practice?</h2>
              <p className="mt-2 text-gray-600">
                Start a new mock interview and get feedback on your performance.
              </p>
              <button
                onClick={onNewInterview}
                className="mt-4 rounded-xl bg-violet-600 px-5 py-3 font-medium text-white hover:bg-violet-700"
              >
                New Interview
              </button>
            </div>

            <h2 className="mb-4 mt-10 text-xl font-semibold">AI Agents</h2>
            <div className="grid gap-4 lg:grid-cols-3">
              {cards.map(({ title, description, icon: Icon, page, color }) => (
                <motion.button
                  key={title}
                  whileHover={{ y: -4 }}
                  onClick={() => setActive(page)}
                  className="rounded-2xl border border-gray-200 bg-white p-5 text-left shadow-sm"
                >
                  <span className={`inline-flex rounded-xl p-3 ${color}`}>
                    <Icon size={24} />
                  </span>
                  <h3 className="mt-4 font-semibold">{title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{description}</p>
                  <span className="mt-4 flex items-center gap-2 text-sm text-violet-600">
                    Open <FiArrowRight />
                  </span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        ) : (
          <h1 className="text-2xl font-bold">{active}</h1>
        )}
      </main>
    </div>
  );
}