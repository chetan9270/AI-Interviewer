import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBriefcase,
  FiCheck,
} from "react-icons/fi";
import { startInterview } from "../../apis/interview.api";

const features = [
  "Personalized AI questions",
  "Resume-based interview",
  "Detailed performance report",
  "Realistic interview experience",
];

export default function StepOneSetup({ user }) {
  const navigate = useNavigate();
  const [role, setRole] = useState("");
  const [type, setType] = useState("Technical");
  const [useResume, setUseResume] = useState(false);
  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleStart = async (e) => {
    e.preventDefault();
    if (loading || !role.trim()) return;

    setLoading(true);
    setError("");

    try {
      const data = new FormData();
      data.append("role", role.trim());
      data.append("type", type);
      data.append("useResume", String(useResume));

      if (useResume && resume) data.append("resume", resume);

      const result = await startInterview(data);
      const id = result.interview?._id;

      if (!id) throw new Error("Interview ID missing from response.");
      navigate(`/interview/${id}`);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-white p-4 sm:p-8">
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="grid w-full max-w-4xl overflow-hidden rounded-3xl border border-white/10 bg-[#10121e] text-white shadow-2xl lg:grid-cols-[40%_60%]"
      >
        <section className="border-b border-white/10 p-6 lg:border-b-0 lg:border-r lg:p-8">
          <button
            type="button"
            onClick={() => navigate("/dashboard")}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300 hover:bg-white/10"
          >
            <FiArrowLeft /> Back
          </button>

          <h1 className="mt-6 text-2xl font-bold leading-tight">
            Welcome back,<br />
            {user?.name || "Candidate"}
          </h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">
            Practice realistic AI interviews, receive instant feedback,
            and improve before your next job interview.
          </p>

          <div className="mt-6 space-y-3">
            {features.map((feature, i) => (
              <motion.div
                key={feature}
                whileHover={{ x: 4 }}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 p-3 text-sm text-zinc-300"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-white text-black">
                  <FiCheck />
                </span>
                {feature}
              </motion.div>
            ))}
          </div>
        </section>

        <form onSubmit={handleStart} className="p-6 lg:p-8">
          <h2 className="text-xl font-semibold">Start Interview</h2>
          <p className="mt-1 text-sm text-zinc-400">
            Configure your interview preferences.
          </p>

          <label className="mt-6 block text-sm text-zinc-300">
            Target Role
            <div className="relative mt-2">
              <FiBriefcase className="absolute left-4 top-3.5 text-zinc-400" />
              <input
                required
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. Backend Developer"
                className="h-12 w-full rounded-xl border border-white/10 bg-[#0a0c15] pl-11 pr-4 outline-none focus:border-white/40"
              />
            </div>
          </label>

          <p className="mt-5 text-sm text-zinc-300">Interview Type</p>
          <div className="mt-2 flex gap-1 rounded-xl border border-white/10 bg-[#0a0c15] p-1">
            {["Technical", "HR"].map((item) => (
              <button
                type="button"
                key={item}
                onClick={() => setType(item)}
                aria-pressed={type === item}
                className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${
                  type === item
                    ? "bg-white text-black"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="mt-5 rounded-xl border border-white/10 bg-[#0a0c15] p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-medium">Use Resume</p>
                <p className="mt-1 text-xs text-zinc-400">
                  Include your résumé in question generation.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                aria-checked={useResume}
                aria-label="Use resume"
                onClick={() => setUseResume(!useResume)}
                className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                  useResume ? "bg-emerald-500" : "bg-zinc-700"
                }`}
              >
                <span
                  className={`absolute top-1 h-4 w-4 rounded-full bg-white transition-transform ${
                    useResume ? "left-1 translate-x-5" : "left-1"
                  }`}
                />
              </button>
            </div>

            {useResume && (
              <label className="mt-4 block text-sm text-zinc-300">
                Upload a résumé, or use your saved résumé
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResume(e.target.files?.[0] || null)}
                  className="mt-2 block w-full text-xs file:mr-3 file:rounded-lg file:border-0 file:px-3 file:py-2"
                />
              </label>
            )}
          </div>

          {error && <p role="alert" className="mt-3 text-sm text-red-400">{error}</p>}

          <button
            disabled={loading || !role.trim()}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-semibold text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Generating questions..." : "Start Interview"}
            {!loading && <FiArrowRight />}
          </button>
        </form>
      </motion.div>
    </main>
  );
}