import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { getQuestions, analyzeCareer } from "../services/api";
import LoadingScreen from "../components/LoadingScreen";
import Icon from "../components/Icon";

const OPTION_LABELS = ["A", "B", "C", "D"];

export default function Quiz() {
  const navigate = useNavigate();

  const [questions, setQuestions] = useState([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [error, setError] = useState("");
  const [animKey, setAnimKey] = useState(0);

  useEffect(() => {
    getQuestions()
      .then((res) => {
        setQuestions(res.data.questions);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load questions. Make sure the backend is running.");
        setLoading(false);
      });
  }, []);

  const q = questions[current];
  const selectedOption = answers[q?.id];
  const progress = (current / (questions.length || 10)) * 100;
  const isLast = current === questions.length - 1;

  const goTo = (index) => {
    setAnimKey((k) => k + 1);
    setCurrent(index);
  };

  const handleSelect = (optionId) => {
    setAnswers((prev) => ({ ...prev, [q.id]: optionId }));
  };

  const handleSubmit = async () => {
    const payload = Object.entries(answers).map(([questionId, selectedOptionId]) => ({
      questionId: Number(questionId),
      selectedOption: selectedOptionId,
    }));

    setAnalyzing(true);
    setError("");

    try {
      const res = await analyzeCareer(payload);
      navigate("/results", { state: { careerData: res.data.data } });
    } catch (err) {
      setAnalyzing(false);
      setError(err.response?.data?.error || "Something went wrong. Please try again.");
    }
  };

  const handleNext = () => {
    if (!selectedOption) return;
    if (isLast) handleSubmit();
    else goTo(current + 1);
  };

  const handlePrev = () => {
    if (current > 0) goTo(current - 1);
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (!q) return;
      const keyMap = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
      const idx = keyMap[e.key.toLowerCase()];
      if (idx !== undefined && q.options[idx]) {
        handleSelect(q.options[idx].id);
      }
      if (e.key === "Enter" || e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [q, selectedOption, current]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (analyzing) return <LoadingScreen />;

  if (loading) {
    return (
      <div className="pf-quiz-page pf-quiz-centered">
        <div className="pf-quiz-glow" />
        <div style={{ color: "var(--secondary-foreground)", fontSize: 14 }}>
          Loading questions...
        </div>
      </div>
    );
  }

  if (error && questions.length === 0) {
    return (
      <div className="pf-quiz-page pf-quiz-centered">
        <div className="pf-quiz-glow" />
        <div className="pf-card" style={{ maxWidth: 420, textAlign: "center" }}>
          <Icon icon="lucide:alert-triangle" size={40} color="var(--warning)" />
          <p style={{ fontWeight: 700, color: "var(--destructive)", margin: "16px 0 8px" }}>
            Connection Error
          </p>
          <p style={{ color: "var(--secondary-foreground)", fontSize: 14 }}>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pf-quiz-page">
      <div className="pf-quiz-glow" />

      <div className="pf-quiz-container">
        <div className="quiz-progress-header">
          <div className="quiz-progress-top">
            <span className="quiz-progress-label">
              Question <span>{current + 1}</span>
              <span style={{ color: "var(--muted-foreground)", fontWeight: 500 }}>
                {" "}
                / {questions.length}
              </span>
            </span>
            <span className="quiz-progress-pct">{Math.round(progress)}% done</span>
          </div>
          <div className="quiz-progress-track">
            <div className="quiz-progress-fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div key={animKey} className="quiz-question-card animate-fade-slide-up">
          <div className="quiz-q-badge">
            <Icon icon="lucide:help-circle" size={12} color="#a99fff" />
            Question {current + 1} of {questions.length}
          </div>

          <h2 className="quiz-question-text">{q?.question}</h2>

          <div className="quiz-options">
            {q?.options.map((option, i) => (
              <button
                key={option.id}
                type="button"
                className={`quiz-option${selectedOption === option.id ? " selected" : ""}`}
                onClick={() => handleSelect(option.id)}
              >
                <span className="quiz-option-label">{OPTION_LABELS[i]}</span>
                <span>{option.text}</span>
              </button>
            ))}
          </div>

          <p
            style={{
              marginTop: 20,
              fontSize: 12,
              color: "var(--muted-foreground)",
            }}
          >
            Tip: Press 1–4 or A–D to select quickly
          </p>
        </div>

        {error && <div className="quiz-error">{error}</div>}

        <div className="quiz-nav">
          <button
            type="button"
            className="btn-hero-secondary"
            onClick={handlePrev}
            disabled={current === 0}
            style={{ opacity: current === 0 ? 0.4 : 1, cursor: current === 0 ? "not-allowed" : "pointer" }}
          >
            <Icon icon="lucide:arrow-left" size={16} />
            Previous
          </button>

          <button
            type="button"
            className="btn-hero-primary"
            onClick={handleNext}
            disabled={!selectedOption}
            style={{ flex: 1, justifyContent: "center" }}
          >
            {isLast ? "Analyze My Career Path" : "Next"}
            <Icon icon={isLast ? "lucide:sparkles" : "lucide:arrow-right"} size={18} color="#fff" />
          </button>
        </div>

        <div className="quiz-dots">
          {questions.map((question, i) => (
            <button
              key={question.id}
              type="button"
              className="quiz-dot"
              onClick={() => goTo(i)}
              title={`Question ${i + 1}`}
              style={{
                background: answers[question.id]
                  ? "linear-gradient(90deg, var(--primary), var(--accent))"
                  : i === current
                    ? "rgba(124, 111, 255, 0.5)"
                    : "var(--border)",
                width: i === current ? 24 : 8,
                borderRadius: i === current ? 999 : "50%",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
