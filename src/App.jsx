
import { useState } from "react";
import hangul from "./data/hangul.json";
import "./App.css";

const shuffle = () => {
  const items = [...hangul];

  for (let i = items.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [items[i], items[j]] = [items[j], items[i]];
  }

  return items;
};

function App() {
  const [questions, setQuestions] = useState(shuffle);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const normalize = (value) =>
    value.trim().toLowerCase().replace(/\s+/g, "");

  const handleAnswer = (char, value) => {
    setAnswers((prev) => ({
      ...prev,
      [char]: value,
    }));
  };

  const refreshQuestions = () => {
    setQuestions(shuffle());
    setAnswers({});
    setSubmitted(false);
  };

  const handleSubmit = () => {
    setSubmitted(true);
  };

  const score = questions.filter(
    (q) => normalize(answers[q.char] || "") === normalize(q.answer)
  ).length;

  return (
    <div className="app">
      <header>
        <div>
          <h1>한글 Hangul Practice</h1>
          <p>Learn Korean characters, one question at a time.</p>
        </div>

        <button className="refresh-btn" onClick={refreshQuestions}>
          ↻ Refresh Questions
        </button>
      </header>

      <div className="summary">
        <div>
          <span>Total Questions</span>
          <strong>40</strong>
        </div>

        <div>
          <span>Answered</span>
          <strong>
            {Object.values(answers).filter((a) => a.trim()).length}/40
          </strong>
        </div>

        <div>
          <span>Your Score</span>
          <strong>{submitted ? `${score}/40` : "--"}</strong>
        </div>
      </div>

      {submitted && (
        <div className="result">
          <h2>{score === 40 ? "Perfect Score! 🎉" : "Quiz Completed!"}</h2>
          <p>
            You got <strong>{score} out of 40</strong> correct.
          </p>
        </div>
      )}

      <div className="question-grid">
        {questions.map((q, index) => {
          const userAnswer = answers[q.char] || "";
          const isCorrect =
            normalize(userAnswer) === normalize(q.answer);

          return (
            <div
              className={`question-card ${
                submitted ? (isCorrect ? "correct" : "wrong") : ""
              }`}
              key={q.char}
            >
              <span className="number">{index + 1}</span>

              <span className="hangul">{q.char}</span>

              <input
                type="text"
                placeholder="Your answer..."
                value={userAnswer}
                disabled={submitted}
                onChange={(e) =>
                  handleAnswer(q.char, e.target.value)
                }
              />

              {submitted && (
                <div className="feedback">
                  {isCorrect ? (
                    <span>✓ Correct</span>
                  ) : (
                    <span>
                      ✗ Correct answer: <strong>{q.answer}</strong>
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="footer">
        {!submitted ? (
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Answers
          </button>
        ) : (
          <button className="submit-btn" onClick={refreshQuestions}>
            Try Another Round ↻
          </button>
        )}
      </div>
    </div>
  );
}

export default App;
