import { useState } from "react";
import { motion } from "motion/react";
import { RiRobot2Line } from "react-icons/ri";
import {
  HiOutlineMicrophone,
  HiOutlineDocumentText,
  HiOutlineAcademicCap,
  HiOutlineChartBar,
  HiOutlineArrowRight,
} from "react-icons/hi2";

import LoginModal from "../components/LoginModal";
import dashboardImage from "../assets/dashboard.png";

const agents = [
  {
    title: "AI Interviewer",
    description:
      "Practice interviews with an AI interviewer and get questions tailored to your role.",
    icon: HiOutlineMicrophone,
    color: "from-indigo-500 to-violet-500",
  },
  {
    title: "Resume Analyzer",
    description:
      "Review your resume and find ways to improve it for your target role.",
    icon: HiOutlineDocumentText,
    color: "from-blue-500 to-cyan-500",
  },
  {
    title: "Technical Quiz",
    description:
      "Test your technical knowledge with role-based practice questions.",
    icon: HiOutlineAcademicCap,
    color: "from-violet-500 to-pink-500",
  },
  {
    title: "Performance Feedback",
    description:
      "Review your answers and identify what to work on before your next interview.",
    icon: HiOutlineChartBar,
    color: "from-emerald-500 to-teal-500",
  },
];

export default function Home({ onGoogleLogin }) {
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const openLogin = () => setIsLoginOpen(true);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navbar */}
      <motion.nav
        initial={{ opacity: 0, y: -60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed top-0 left-0 z-40 w-full border-b border-white/20 bg-white/80 shadow-sm backdrop-blur-lg"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <a href="#home" className="flex items-center gap-2">
            <RiRobot2Line size={30} className="text-indigo-600" />
            <span className="text-xl font-bold text-slate-900">
              AI-Interviewer
            </span>
          </a>

          <motion.button
            type="button"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={openLogin}
            className="rounded-xl bg-indigo-600 px-6 py-2 font-semibold text-white transition-colors hover:bg-indigo-700"
          >
            Login
          </motion.button>
        </div>
      </motion.nav>

      <main>
        {/* Hero section */}
        <section
          id="home"
          className="relative overflow-hidden bg-gradient-to-b from-indigo-100 via-white to-slate-50 px-6 pt-28 pb-16"
        >
          <div className="mx-auto max-w-7xl">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-3xl text-center"
            >
              <span className="inline-flex rounded-full border border-indigo-200 bg-indigo-50 px-4 py-1.5 text-sm font-semibold text-indigo-700">
                AI-powered interview preparation
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-6xl">
                Practice for your next interview with{" "}
                <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                  AI-Interviewer
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Practice with AI agents, review your resume, test your
                technical skills, and get feedback on your answers.
              </p>

              <motion.button
                type="button"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={openLogin}
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-7 py-3 font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
              >
                Get Started
                <HiOutlineArrowRight size={20} />
              </motion.button>
            </motion.div>

            {/* Dashboard preview */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="mx-auto mt-12 max-w-5xl rounded-2xl border border-indigo-100 bg-white/70 p-2 shadow-2xl shadow-indigo-200/50 sm:p-3"
            >
              <img
                src={dashboardImage}
                alt="AI Interviewer dashboard preview"
                className="w-full rounded-xl"
              />
            </motion.div>
          </div>
        </section>

        {/* AI agents section */}
        <section
          id="agents"
          className="bg-gradient-to-b from-slate-50 to-indigo-50 px-6 py-20"
        >
          <div className="mx-auto max-w-7xl">
            <div className="mb-12 text-center">
              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Explore our AI agents
              </h2>
              <p className="mt-3 text-slate-600">
                Choose a tool to work on a different part of your preparation.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {agents.map((agent, index) => {
                const Icon = agent.icon;

                return (
                  <motion.div
                    key={agent.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: index * 0.1 }}
                    whileHover={{ y: -8 }}
                    className="rounded-2xl border border-white bg-white/70 p-6 shadow-lg shadow-indigo-100/50 backdrop-blur-md"
                  >
                    <div
                      className={`inline-flex rounded-xl bg-gradient-to-br ${agent.color} p-3 text-white shadow-md`}
                    >
                      <Icon size={28} />
                    </div>

                    <h3 className="mt-5 text-xl font-bold">
                      {agent.title}
                    </h3>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {agent.description}
                    </p>

                    <button
                      type="button"
                      onClick={openLogin}
                      className="mt-5 inline-flex items-center gap-1 font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      Get started
                      <HiOutlineArrowRight size={18} />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white px-6 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <div className="flex items-center gap-2">
            <RiRobot2Line size={25} className="text-indigo-600" />
            <span className="font-bold">AI-Interviewer</span>
          </div>

          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} AI-Interviewer
          </p>
        </div>
      </footer>

      {/* Login modal */}
      <LoginModal
        isOpen={isLoginOpen}
        onClose={() => setIsLoginOpen(false)}
        onGoogleLogin={onGoogleLogin}
      />
    </div>
  );
}