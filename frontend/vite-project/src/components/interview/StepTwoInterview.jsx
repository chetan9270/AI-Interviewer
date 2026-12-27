import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { FiArrowRight, FiVolume2 } from "react-icons/fi";
import { submitAnswer } from "../../apis/interview.api";
import InterviewTimer from "./InterviewTimer";
import CameraPreview from "./CameraPreview";

export default function StepTwoInterview({ interview, user }) {
  const navigate = useNavigate();
  const [index, setIndex] = useState(interview.currentIndex ?? 0);
  const [question, setQuestion] = useState(
    interview.questions?.[interview.currentIndex ?? 0]
  );
  const [answer, setAnswer] = useState("");
  const [seconds, setSeconds] = useState(question?.timer || 60);
  const [feedback, setFeedback] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const submitting = useRef(false);
  const answerRef = useRef("");

  const speak = (text) => {
    if (!text || !("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  };

  useEffect(() => {
    speak(question?.question);
    return () => window.speechSynthesis?.cancel();
  }, [question]);

  const handleSubmit = async () => {
    if (submitting.current || !question) return;
    submitting.current = true;
    setLoading(true);
    setError("");

    try {
      const result = await submitAnswer({
        interviewId: interview._id,
        answer: answerRef.current,
      });

      if (result.completed) {
        navigate(`/interview/${interview._id}/report`);
        return;
      }

      if (!result.question) throw new Error("Next question missing from response.");

      setFeedback(
        typeof result.feedback === "string"
          ? result.feedback
          : result.feedback?.feedback || ""
      );
      setIndex(result.currentIndex);
      setQuestion(result.question);
      setSeconds(result.question.timer || 60);
      answerRef.current = "";
      setAnswer("");
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    } finally {
      submitting.current = false;
      setLoading(false);
    }
  };

  useEffect(() => {
    if (loading || error || !question || seconds <= 0) return;
    const timer = window.setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [seconds, loading, error, question]);

  useEffect(() => {
    if (seconds === 0 && !loading && !error) handleSubmit();
  }, [seconds, loading, error]);

  if (!question) {
    return <p className="p-6 text-white">No question available.</p>;
  }

  return (
    <main className="min-h-screen bg-[#0b0d17] p-4 text-white sm:p-8">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-[#141622] p-5 shadow-xl sm:p-8"
      >
        <header className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div>
            <h1 className="text-xl font-bold">AI Interview</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Question {index + 1} of {interview.questions?.length || 6}
            </p>
          </div>
          <InterviewTimer seconds={seconds} total={question.timer || 60} />
        </header>

        <div className="mt-6 grid gap-6 md:grid-cols-[1fr_2fr]">
          <aside>
            <CameraPreview />
            <div className="mt-4 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-white/10 font-bold">
                {user?.name?.charAt(0)?.toUpperCase() || "U"}
              </span>
              <span>{user?.name || "Candidate"}</span>
            </div>
          </aside>

          <div>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-zinc-300">
              {question.difficulty || "Technical"}
            </span>

            <div className="mt-4 flex items-start gap-3">
              <h2 className="flex-1 text-xl font-semibold leading-relaxed">
                {question.question}
              </h2>
              <button
                type="button"
                onClick={() => speak(question.question)}
                aria-label="Read question aloud"
                className="rounded-lg border border-white/10 p-2 hover:bg-white/10"
              >
                <FiVolume2 size={20} />
              </button>
            </div>

            {feedback && (
              <div className="mt-4 rounded-xl border border-white/10 bg-white/5 p-4 text-sm text-zinc-300">
                <p className="mb-1 font-semibold text-white">Previous feedback</p>
                {feedback}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
              }}
              className="mt-6"
            >
              <label htmlFor="answer" className="text-sm text-zinc-400">
                Your Answer
              </label>
              <textarea
                id="answer"
                value={answer}
                disabled={loading || seconds === 0}
                onChange={(e) => {
                  setAnswer(e.target.value);
                  answerRef.current = e.target.value;
                }}
                placeholder="Type your answer here..."
                rows={7}
                className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-[#0a0c15] p-4 text-sm outline-none focus:border-white/40"
              />

              {error && <p role="alert" className="mt-2 text-sm text-red-400">{error}</p>}

              <button
                disabled={loading}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3 font-semibold text-black disabled:opacity-50"
              >
                {loading ? "Submitting..." : error ? "Retry submission" : "Submit Answer"}
                {!loading && <FiArrowRight />}
              </button>
            </form>
          </div>
        </div>
      </motion.section>
    </main>
  );
}