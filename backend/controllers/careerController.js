const { GoogleGenerativeAI } = require("@google/generative-ai");
const questions = require("../data/questions");
const UserResult = require("../models/UserResult");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// GET /api/career/questions
const getQuestions = (req, res) => {
  res.json({ questions });
};

// POST /api/career/analyze
const analyzeCareer = async (req, res) => {
  const { answers } = req.body;

  if (!answers || !Array.isArray(answers) || answers.length < 10) {
    return res.status(400).json({ error: "Please answer all 10 questions." });
  }

  // Build readable Q&A for the prompt
  const formattedAnswers = answers
    .map((ans) => {
      const q = questions.find((q) => q.id === ans.questionId);
      const opt = q?.options.find((o) => o.id === ans.selectedOption);
      return `Q${ans.questionId}: ${q?.question}\nAnswer: "${opt?.text}"`;
    })
    .join("\n\n");

  const systemPrompt = `You are an expert tech career counselor for first-year Computer Science students in India. 
Analyze quiz answers and recommend the single best-fitting tech career path with a detailed, realistic, actionable roadmap.
You MUST respond with ONLY a valid JSON object — no markdown, no code fences, no explanations outside the JSON.`;

  const userPrompt = `Analyze these quiz answers and recommend ONE tech career path:

${formattedAnswers}

Return ONLY a valid JSON object with this exact structure (no markdown, no extra text):

{
  "careerRole": "Full Stack Developer",
  "tagline": "Build complete web apps from pixel to database",
  "matchScore": 87,
  "emoji": "🚀",
  "whyThisFits": "2-3 sentences explaining why this specific person's answers point to this career. Be specific and personal.",
  "personalityType": "The Builder",
  "traits": ["Analytical", "Creative", "Detail-oriented"],
  "roadmap": [
    {
      "phase": 1,
      "title": "CS Foundation",
      "duration": "Months 1–3",
      "colorKey": "violet",
      "skills": ["HTML & CSS", "JavaScript basics", "Git & GitHub", "CLI basics"],
      "milestone": "Deploy a personal portfolio website online",
      "resources": ["freeCodeCamp", "The Odin Project", "MDN Web Docs"]
    },
    {
      "phase": 2,
      "title": "Frontend Mastery",
      "duration": "Months 4–7",
      "colorKey": "blue",
      "skills": ["React.js", "TypeScript", "Tailwind CSS", "REST APIs"],
      "milestone": "Build 3 React projects with live API integration",
      "resources": ["React Official Docs", "Scrimba React Course", "Frontend Mentor"]
    },
    {
      "phase": 3,
      "title": "Backend Development",
      "duration": "Months 8–12",
      "colorKey": "cyan",
      "skills": ["Node.js", "Express.js", "MongoDB", "JWT Auth", "REST API design"],
      "milestone": "Build a full-stack CRUD app with auth",
      "resources": ["Node.js Docs", "MongoDB University (free)", "Roadmap.sh"]
    },
    {
      "phase": 4,
      "title": "Advanced & DevOps",
      "duration": "Months 13–18",
      "colorKey": "green",
      "skills": ["Docker", "AWS/GCP basics", "CI/CD pipelines", "System Design"],
      "milestone": "Deploy a production-grade app on cloud",
      "resources": ["Docker Docs", "AWS Free Tier", "System Design Primer GitHub"]
    },
    {
      "phase": 5,
      "title": "Job Ready",
      "duration": "Months 19–24",
      "colorKey": "gold",
      "skills": ["DSA & LeetCode", "Mock interviews", "Open Source contributions", "Portfolio polish"],
      "milestone": "Land your first software engineering role",
      "resources": ["Striver's A2Z DSA Sheet", "LeetCode", "GitHub (contribute)"]
    }
  ],
  "switchPaths": [
    {
      "fromPhase": 2,
      "role": "UI/UX Designer",
      "emoji": "🎨",
      "description": "After mastering frontend, pivot into user experience and product design.",
      "additionalSkills": ["Figma", "User Research", "Prototyping", "Design Systems"]
    },
    {
      "fromPhase": 3,
      "role": "Backend / API Engineer",
      "emoji": "⚙️",
      "description": "Specialize in high-performance server systems, microservices, and databases.",
      "additionalSkills": ["PostgreSQL", "Redis", "gRPC", "Microservices architecture"]
    },
    {
      "fromPhase": 4,
      "role": "DevOps / Cloud Engineer",
      "emoji": "☁️",
      "description": "Move into infrastructure automation, cloud platforms, and reliability engineering.",
      "additionalSkills": ["Kubernetes", "Terraform", "Prometheus", "Linux administration"]
    }
  ],
  "topCompanies": ["Razorpay", "Flipkart", "Swiggy", "Atlassian", "Thoughtworks"],
  "salaryRange": "₹6–25 LPA (fresher to 5 years exp)",
  "certifications": ["Meta Frontend Developer (Coursera)", "MongoDB Associate Developer", "AWS Cloud Practitioner"]
}

Tailor the roadmap phases, switch paths, companies, and salary range to the specific career role you recommend. Always include exactly 5 roadmap phases and 2-3 switch paths.`;

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
    const result = await model.generateContent(
      systemPrompt + "\n\n" + userPrompt,
    );
    let responseText = result.response.text().trim();

    // Strip markdown fences if model added them
    responseText = responseText
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/\s*```$/i, "")
      .trim();

    const careerData = JSON.parse(responseText);

    // Persist to MongoDB (fire-and-forget, non-fatal)
    try {
      const enrichedAnswers = answers.map((ans) => {
        const q = questions.find((q) => q.id === ans.questionId);
        const opt = q?.options.find((o) => o.id === ans.selectedOption);
        return { ...ans, questionText: q?.question, answerText: opt?.text };
      });
      await UserResult.create({
        answers: enrichedAnswers,
        careerRole: careerData.careerRole,
        matchScore: careerData.matchScore,
        roadmapData: careerData,
      });
    } catch (dbErr) {
      console.log("Note: DB save skipped —", dbErr.message);
    }

    res.json({ success: true, data: careerData });
  } catch (err) {
    console.error("Career analysis error:", err);

    if (err instanceof SyntaxError) {
      return res
        .status(500)
        .json({ error: "AI returned malformed data. Please try again." });
    }
    res
      .status(500)
      .json({ error: err.message || "Failed to analyze career path." });
  }
};

module.exports = { getQuestions, analyzeCareer };
