import { useEffect, useRef, useState } from "react";
import { FiVideo, FiVideoOff } from "react-icons/fi";

export default function CameraPreview() {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const requestRef = useRef(0);
  const [enabled, setEnabled] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    return () => {
      requestRef.current += 1;
      streamRef.current?.getTracks().forEach((track) => track.stop());
    };
  }, []);

  const toggleCamera = async () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
      setEnabled(false);
      return;
    }

    const request = ++requestRef.current;
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true });
      if (request !== requestRef.current) {
        stream.getTracks().forEach((track) => track.stop());
        return;
      }
      streamRef.current = stream;
      videoRef.current.srcObject = stream;
      setEnabled(true);
      setError("");
    } catch {
      setError("Camera unavailable. Check your browser permissions.");
    }
  };

  return (
    <div>
      <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#080a12]">
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className={`h-full w-full object-cover ${enabled ? "" : "hidden"}`}
        />
        {!enabled && <FiVideoOff size={32} className="text-zinc-500" />}
      </div>
      <button
        type="button"
        onClick={toggleCamera}
        className="mt-3 flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm hover:bg-white/10"
      >
        <FiVideo /> {enabled ? "Turn camera off" : "Turn camera on"}
      </button>
      {error && <p className="mt-2 text-xs text-red-400">{error}</p>}
    </div>
  );
}