import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    degree: String,
    institution: String,
    year: String,
    cgpa: String,
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    techStack: { type: [String], default: [] },
  },
  { _id: false }
);

const experienceSchema = new mongoose.Schema(
  {
    role: String,
    company: String,
    duration: String,
    responsibilities: { type: [String], default: [] },
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      unique: true,
      index: true,
    },
    extractedText: {
      type: String,
      required: true,
    },
    score: { type: Number, default: 0 },
    summary: { type: String, default: "" },
    name: { type: String, default: "" },
    email: { type: String, default: "" },
    phone: { type: String, default: "" },

    education: [{ degree: String, institution: String, year: String, cgpa: String }],
    projects: [{ name: String, description: String, techStack: [String] }],
    experience: [{ role: String, company: String, duration: String, responsibilities: [String] }],
    skills: { type: [String], default: [] },

    strengths: { type: [String], default: [] },
    weaknesses: { type: [String], default: [] },
    missingSkills: { type: [String], default: [] },
    suggestedRole: { type: String, default: "" },
    recommendations: { type: [String], default: [] },
  },
  { timestamps: true }
);

const Resume = mongoose.model("Resume", resumeSchema);

export default Resume;