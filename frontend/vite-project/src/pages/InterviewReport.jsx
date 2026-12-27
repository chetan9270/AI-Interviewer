import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getInterview } from "../apis/interview.api";
import StepThreeReport from "../components/interview/StepThreeReport";

export default function InterviewReport() {
  const { id } = useParams();
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getInterview(id)
      .then((data) => {
        if (active) setReport(data.interview?.report || null);
        if (active && !data.interview?.report) setError("Report is not ready.");
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || "Failed to load report.");
      });
    return () => { active = false; };
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!report) return <p className="animate-pulse p-6">Loading report...</p>;

  return <StepThreeReport report={report} />;
}