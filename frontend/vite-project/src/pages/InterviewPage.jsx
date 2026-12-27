import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getInterview } from "../apis/interview.api";
import StepTwoInterview from "../components/interview/StepTwoInterview";

export default function InterviewPage({ user }) {
  const { id } = useParams();
  const [interview, setInterview] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getInterview(id)
      .then((data) => {
        if (active) setInterview(data.interview);
      })
      .catch((err) => {
        if (active) setError(err.response?.data?.message || "Failed to load interview.");
      });
    return () => { active = false; };
  }, [id]);

  if (error) return <p role="alert">{error}</p>;
  if (!interview) return <p className="animate-pulse p-6">Loading interview...</p>;

  return <StepTwoInterview interview={interview} user={user} />;
}