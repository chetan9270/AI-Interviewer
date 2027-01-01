# Fresher AI

**AI-powered interview preparation and career development platform**

Fresher AI brings resume analysis, mock interviews, personalized learning roadmaps, and resume building into one platform. It uses a multi-agent architecture to help candidates prepare for technical and HR interviews and understand where they can improve.

## Overview

Preparing for an interview often means switching between resume tools, practice questions, learning resources, and feedback platforms. Fresher AI combines these workflows in a single dashboard, with AI agents supporting each stage of preparation.

## Key Features

### AI Resume Scorer
- Upload and analyze a resume.
- Receive a resume score and identify missing skills.
- Get recommendations to improve the resume.

### AI Mock Interview
- Practice technical and HR interviews.
- Respond using voice or text, with a camera preview available.
- Work on coding questions in an integrated editor with JavaScript execution.
- Answer within the allotted time; answers are submitted when the timer expires.

### Interview Feedback & Reports
- Receive question-wise scores and AI-generated feedback.
- Review suggested improvements and recommended roles.
- Download the interview report as a PDF.
- Track interview performance across correctness, clarity, creativity, problem-solving, and communication.

### Personalized Roadmap Generator
- Generate a learning roadmap based on a target role and salary goal.
- Include resume information to tailor the roadmap.
- View topics, estimated duration, and difficulty level.
- Access YouTube tutorials and reading resources for each topic.
- Revisit generated roadmaps from history.

### Resume Builder
- Create a resume through a guided, multi-step form.
- Add personal information, professional summary, skills, work experience, projects, and education.
- Preview the resume as you edit.
- Export an ATS-oriented resume template as a PDF.

### Dashboard & History
- View interview count, average score, and completed interviews.
- Track technical and HR interview performance.
- Review previous interviews and generated roadmaps.
- View the available interview coin balance.

### Interview Coins & Payments
- New users receive 150 free interview coins.
- Coins are used for platform features.
- Purchase additional coins through Razorpay.
- Payment flow supports Razorpay test mode.

| Feature | Coin cost |
| --- | ---: |
| Resume builder | 10 |
| Resume scoring | 10 |
| Roadmap generation | 20 |
| Mock interview | 50 |
| Interview report PDF | 10 |

## Multi-Agent Architecture

| Agent | Responsibility |
| --- | --- |
| Resume Agent | Analyzes resumes, scores them, and identifies missing skills. |
| Interview Agent | Conducts technical and HR mock interviews. |
| Feedback Agent | Evaluates answers and generates interview feedback and reports. |
| Roadmap Agent | Creates personalized learning roadmaps and recommends resources. |

## Technology Stack

| Layer | Technologies |
| --- | --- |
| Frontend | React.js, JavaScript |
| Backend | Node.js, Express.js, microservices |
| Database | MongoDB |
| AI orchestration | LangGraph, LLM-powered agents |
| Caching | Redis |
| Authentication | Firebase Google authentication |
| Payments | Razorpay |
| Learning resources | YouTube Data API |
| Cloud | AWS |

## Application Workflow

1. Sign in and access the dashboard.
2. Analyze a resume or create one using the resume builder.
3. Choose a technical or HR mock interview.
4. Submit answers and review the AI-generated feedback.
5. Download the interview report and track performance.
6. Generate a personalized roadmap and explore learning resources.
7. Purchase additional coins when needed.

## Project Status

The platform includes the resume scorer, mock interviews, feedback reports, roadmap generator, resume builder, dashboard, and coin payment flow. Razorpay payments are demonstrated in test mode.
