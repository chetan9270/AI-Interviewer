export default function InterviewTimer({ seconds, total }) {
  const minutes = Math.floor(seconds / 60);
  const remaining = seconds % 60;
  const progress = Math.min(100, Math.max(0, (seconds / total) * 100));

  return (
    <div className="min-w-24">
      <div className={`text-right font-mono text-lg ${seconds <= 10 ? "text-red-400" : "text-white"}`}>
        {String(minutes).padStart(2, "0")}:
        {String(remaining).padStart(2, "0")}
      </div>
      <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-white/10">
        <div
          className={`h-full rounded-full transition-all ${seconds <= 10 ? "bg-red-400" : "bg-emerald-400"}`}
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}