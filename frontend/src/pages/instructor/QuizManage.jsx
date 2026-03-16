// src/pages/instructor/QuizManage.jsx
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import quizApi from "../../api/quizApi";
import questionApi from "../../api/questionApi";
import optionApi from "../../api/optionApi";

export default function QuizManage() {
  const { courseId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [quizTitle, setQuizTitle] = useState("");
  const [questions, setQuestions] = useState([]);
  const [optionsByQuestion, setOptionsByQuestion] = useState({});
  const [selectedQuestionId, setSelectedQuestionId] = useState(null);
  const [newQuestion, setNewQuestion] = useState("");
  const [newOption, setNewOption] = useState({ text: "", isCorrect: false });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const loadQuizAndQuestions = async () => {
    setLoading(true);
    setMessage("");
    try {
      // get quizzes of this course (filter on frontend)
      const quizzes = await quizApi.getByCourse(courseId);
      if (quizzes.length > 0) {
        const qz = quizzes[0]; // one quiz per course
        setQuiz(qz);

        const qRes = await questionApi.getByQuiz(qz.id);
        const qs = qRes.data || [];
        setQuestions(qs);

        // load options for each question
        const optsMap = {};
        for (const q of qs) {
          const oRes = await optionApi.getByQuestion(q.id);
          optsMap[q.id] = oRes.data || [];
        }
        setOptionsByQuestion(optsMap);
      } else {
        setQuiz(null);
        setQuestions([]);
        setOptionsByQuestion({});
      }
    } catch (e) {
      console.error("Failed to load quiz", e);
      setMessage("Failed to load quiz. Check backend /api/quizzes.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadQuizAndQuestions();
  }, [courseId]);

  const handleCreateQuiz = async (e) => {
    e.preventDefault();
    if (!quizTitle.trim()) return;
    setMessage("");
    try {
      const res = await quizApi.createQuiz({
        title: quizTitle,
        courseId: Number(courseId),
      });
      setQuiz(res.data);
      setQuizTitle("");
      setMessage("Quiz created. Now add questions.");
    } catch (e) {
      console.error("Failed to create quiz", e);
      setMessage("Failed to create quiz.");
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!quiz || !newQuestion.trim()) return;
    try {
      const res = await questionApi.create({
        quizId: quiz.id,
        questionText: newQuestion,
      });
      const saved = res.data;
      setQuestions((prev) => [...prev, saved]);
      setOptionsByQuestion((prev) => ({ ...prev, [saved.id]: [] }));
      setNewQuestion("");
      setMessage("Question added.");
    } catch (e) {
      console.error("Failed to add question", e);
      setMessage("Failed to add question.");
    }
  };

  const handleAddOption = async (e) => {
    e.preventDefault();
    if (!selectedQuestionId || !newOption.text.trim()) return;
    try {
      const res = await optionApi.create({
        questionId: selectedQuestionId,
        optionText: newOption.text,
        isCorrect: newOption.isCorrect,
      });
      const saved = res.data;
      setOptionsByQuestion((prev) => ({
        ...prev,
        [selectedQuestionId]: [
          ...(prev[selectedQuestionId] || []),
          saved,
        ],
      }));
      setNewOption({ text: "", isCorrect: false });
      setMessage("Option added.");
    } catch (e) {
      console.error("Failed to add option", e);
      setMessage("Failed to add option.");
    }
  };

  const handleDeleteQuestion = async (qId) => {
    if (!window.confirm("Remove this question from the bank?")) return;
    try {
      await questionApi.delete(qId);
      setQuestions((prev) => prev.filter((q) => q.id !== qId));
      if (selectedQuestionId === qId) setSelectedQuestionId(null);
      setMessage("Question removed.");
    } catch (e) {
      console.error("Failed to delete question", e);
      setMessage("Failed to delete question.");
    }
  };

  const handleDeleteQuiz = async () => {
    if (!quiz || !window.confirm("Nuclear Option: Delete this entire quiz?")) return;
    try {
      await quizApi.delete(quiz.id);
      setQuiz(null);
      setQuestions([]);
      setOptionsByQuestion({});
      setMessage("Quiz deleted successfully.");
    } catch (e) {
      console.error("Failed to delete quiz", e);
      setMessage("Failed to delete quiz.");
    }
  };

  return (
    <div className="animate-in">
      <div style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Quiz Studio</h1>
          <p style={{ color: 'var(--text-muted)' }}>
            Course ID: {courseId} • {quiz ? `Active: ${quiz.title}` : "System Ready"}
          </p>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {quiz && (
            <button
              onClick={handleDeleteQuiz}
              style={{ padding: '0.6rem 1.2rem', borderRadius: '12px', color: '#f87171', borderColor: 'rgba(239, 68, 68, 0.4)', cursor: 'pointer', background: 'none', border: '1px solid' }}
            >
              🗑️ Delete Quiz
            </button>
          )}
          <button onClick={() => window.history.back()} className="glass-card" style={{ padding: '0.8rem 1.5rem', borderRadius: '12px', fontSize: '0.9rem' }}>
            ← Back
          </button>
        </div>
      </div>

      {loading && (
        <div className="glass-card" style={{ textAlign: 'center', padding: '2rem', marginBottom: '2rem' }}>
          <div className="animate-pulse">Syncing quiz data...</div>
        </div>
      )}

      {message && (
        <div className="glass-card" style={{ borderLeft: '4px solid var(--accent)', marginBottom: '2rem', padding: '1rem 2rem' }}>
          <p style={{ color: 'var(--accent)', margin: 0 }}>{message}</p>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: quiz ? '1.2fr 1fr' : '1fr', gap: '3rem' }}>
        {/* Left Pane: Quiz/Question Creation */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {!quiz ? (
            <section className="glass-card" style={{ padding: '3rem', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Initialize Quiz</h3>
              <form onSubmit={handleCreateQuiz} style={{ display: 'flex', gap: '1rem' }}>
                <input
                  className="premium-input"
                  style={{ flex: 1 }}
                  value={quizTitle}
                  onChange={(e) => setQuizTitle(e.target.value)}
                  placeholder="e.g. Final Assessment: System Design Patterns"
                  required
                />
                <button type="submit" className="premium-btn">Create Quiz 🚀</button>
              </form>
            </section>
          ) : (
            <section className="glass-card" style={{ padding: '3rem', borderRadius: '24px' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <span>❓</span> Add New Question
              </h3>
              <form onSubmit={handleAddQuestion} style={{ display: 'flex', gap: '1rem' }}>
                <input
                  className="premium-input"
                  style={{ flex: 1 }}
                  value={newQuestion}
                  onChange={(e) => setNewQuestion(e.target.value)}
                  placeholder="Ask a technical question..."
                  required
                />
                <button type="submit" className="premium-btn">Add to Bank</button>
              </form>
            </section>
          )}

          {quiz && (
            <section>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem' }}>Question Bank</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {questions.length === 0 ? (
                  <div className="glass-card" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-muted)' }}>
                    Your question bank is empty.
                  </div>
                ) : (
                  questions.map((q, idx) => (
                    <div
                      key={q.id}
                      className={`glass-card card-3d ${selectedQuestionId === q.id ? 'active-question' : ''}`}
                      onClick={() => setSelectedQuestionId(q.id)}
                      style={{
                        padding: '1.5rem 2rem',
                        cursor: 'pointer',
                        borderLeft: selectedQuestionId === q.id ? '4px solid var(--primary)' : '1px solid var(--border)',
                        transition: 'all 0.3s ease'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                          <span style={{ fontWeight: 800, color: 'var(--primary)' }}>Q{idx + 1}</span>
                          <h4 style={{ margin: 0, fontSize: '1.05rem' }}>{q.questionText}</h4>
                        </div>
                        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="badge" style={{ fontSize: '0.65rem' }}>
                            {(optionsByQuestion[q.id] || []).length} Options
                          </span>
                          <button 
                            onClick={(e) => {
                              e.stopPropagation();
                              handleDeleteQuestion(q.id);
                            }}
                            className="badge"
                            style={{ 
                              cursor: 'pointer', 
                              borderColor: 'rgba(239, 68, 68, 0.4)', 
                              color: '#f87171',
                              background: 'none'
                            }}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </section>
          )}
        </div>

        {/* Right Pane: Option Management */}
        {quiz && (
          <aside>
            <div className="glass-card" style={{ position: 'sticky', top: '100px', padding: '2rem', minHeight: '600px', borderRadius: '24px', display: 'flex', flexDirection: 'column' }}>
              <div style={{ marginBottom: '2rem' }}>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>Option Designer</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {selectedQuestionId ? "Configure answers for the active question." : "Select a question to design its options."}
                </p>
              </div>

              {selectedQuestionId ? (
                <>
                  <form onSubmit={handleAddOption} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '3rem' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                      <label className="premium-label">Option Text</label>
                      <input
                        className="premium-input"
                        value={newOption.text}
                        onChange={(e) => setNewOption({ ...newOption, text: e.target.value })}
                        placeholder="Define the answer choice..."
                        required
                      />
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.9rem' }}>
                        <input
                          type="checkbox"
                          style={{ width: '18px', height: '18px' }}
                          checked={newOption.isCorrect}
                          onChange={(e) => setNewOption({ ...newOption, isCorrect: e.target.checked })}
                        />
                        This is a correct answer
                      </label>
                      <button type="submit" className="premium-btn" style={{ marginLeft: 'auto', padding: '0.6rem 1.5rem', fontSize: '0.9rem' }}>
                        Add Option
                      </button>
                    </div>
                  </form>

                  <div style={{ flex: 1 }}>
                    <h5 style={{ fontSize: '0.9rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Configured Options</h5>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                      {(optionsByQuestion[selectedQuestionId] || []).map((o) => (
                        <div key={o.id} style={{
                          padding: '1rem',
                          borderRadius: '12px',
                          background: o.isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(255,255,255,0.02)',
                          border: `1px solid ${o.isCorrect ? 'rgba(16, 185, 129, 0.2)' : 'var(--border)'}`,
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center'
                        }}>
                          <span style={{ fontSize: '0.9rem' }}>{o.optionText}</span>
                          {o.isCorrect && <span className="badge badge-active" style={{ fontSize: '0.6rem', color: '#10b981', borderColor: '#10b981' }}>CORRECT</span>}
                        </div>
                      ))}
                      {(optionsByQuestion[selectedQuestionId] || []).length === 0 && (
                        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                          No options configured yet.
                        </div>
                      )}
                    </div>
                  </div>
                </>
              ) : (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', flexDirection: 'column', gap: '1rem', color: 'var(--text-muted)' }}>
                  <div style={{ fontSize: '3rem' }}>🎯</div>
                  <p>Pick a question from the bank to start designing its options.</p>
                </div>
              )}
            </div>
          </aside>
        )}
      </div>
    </div>
  );
}
