import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import {
  FiArrowLeft,
  FiDownload,
  FiCheckCircle,
  FiAlertCircle,
  FiTrendingUp,
} from "react-icons/fi";

function ReportList({ title, items, icon: Icon }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-[#141622] p-5">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Icon /> {title}
      </h2>
      {items?.length ? (
        <ul className="mt-4 space-y-3">
          {items.map((item, i) => (
            <li key={i} className="rounded-xl bg-white/5 p-3 text-sm text-zinc-300">
              {item}
            </li>
          ))}
        </ul>
      ) : (
        <p className="mt-3 text-sm text-zinc-400">No feedback available.</p>
      )}
    </section>
  );
}

export default function StepThreeReport({ report }) {
  const navigate = useNavigate();
  const result = report?.report || report;

  if (!result) return <p className="p-6">Report not available.</p>;

  return (
    <main className="min-h-screen bg-[#0b0d17] p-4 text-white sm:p-8 print:bg-white print:text-black">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-5xl"
      >
        <header className="mb-6 flex flex-wrap items-center justify-between gap-3 print:hidden">
          <button
            onClick={() => navigate("/dashboard")}
            className="flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2"
          >
            <FiArrowLeft /> Dashboard
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 rounded-xl bg-white px-4 py-2 font-medium text-black"
          >
            <FiDownload /> Save as PDF
          </button>
        </header>

        <h1 className="text-3xl font-bold">Interview Report</h1>
        <p className="mt-2 text-zinc-400">Your interview performance and feedback.</p>

        <section className="mt-6 rounded-2xl border border-white/10 bg-[#141622] p-6 print:bg-white">
          <p className="text-sm text-zinc-400">Overall Score</p>
          <p className="mt-2 text-5xl font-bold">
            {result.overallScore ?? result.score ?? "—"}
          </p>
        </section>

        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <ReportList title="Strengths" items={result.strengths} icon={FiCheckCircle} />
          <ReportList title="Weaknesses" items={result.weaknesses} icon={FiAlertCircle} />
        </div>

        <div className="mt-5">
          <ReportList
            title="Recommendations"
            items={result.recommendations}
            icon={FiTrendingUp}
          />
        </div>

        <section className="mt-5 rounded-2xl border border-white/10 bg-[#141622] p-5 print:bg-white">
          <h2 className="text-lg font-semibold">Summary</h2>
          <p className="mt-3 leading-7 text-zinc-300 print:text-black">
            {result.summary || "No summary available."}
          </p>
        </section>
      </motion.div>
    </main>
  );
}