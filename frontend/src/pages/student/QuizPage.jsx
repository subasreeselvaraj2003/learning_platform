import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import axiosClient from "../../api/axiosClient";
import questionApi from "../../api/questionApi";
import optionApi from "../../api/optionApi";

export default function QuizPage() {
  const { courseId } = useParams();
  const { userId } = useAuth();
  const [quiz, setQuiz] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [optionsByQuestion, setOptionsByQuestion] = useState({});
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);

  useEffect(() => {
    const load = async () => {
      const quizRes = await axiosClient.get("/api/quizzes");
      const quizzes = quizRes.data.filter(
        (q) => q.courseId === Number(courseId)
      );
      if (quizzes.length === 0) return;
      const qz = quizzes[0];
      setQuiz(qz);

      const qRes = await questionApi.getByQuiz(qz.id);
      const qs = qRes.data;
      setQuestions(qs);

      const opts = {};
      for (const q of qs) {
        const oRes = await optionApi.getByQuestion(q.id);
        opts[q.id] = oRes.data;
      }
      setOptionsByQuestion(opts);
    };
    load();
  }, [courseId]);

  const handleChange = (questionId, optionId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!quiz) return;
    const payload = Object.entries(answers).map(
      ([questionId, selectedOptionId]) => ({
        studentId: userId,
        questionId: Number(questionId),
        selectedOptionId,
      })
    );
    const res = await axiosClient.post(
      `/api/quizzes/${quiz.id}/submit/${userId}`,
      payload
    );
    setResult(res.data); // { score, totalQuestions, ... }
  };

  if (!quiz) {
    return (
      <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🎯</div>
          <h3>Assessing Stream...</h3>
          <p style={{ color: 'var(--text-muted)' }}>Preparing your technical evaluations.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="animate-in" style={{ maxWidth: '900px', margin: '0 auto', padding: '4rem 0 8rem' }}>
      <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
        <span className="badge badge-active" style={{ marginBottom: '1rem' }}>Final Assessment</span>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>{quiz.title}</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
          Real-time engineering verification • {questions.length} Questions
        </p>
      </div>

      {!result ? (
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
          {questions.map((q, index) => (
            <div key={q.id} className="glass-card card-3d animate-in" style={{ padding: '3rem', borderRadius: '24px' }}>
              <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start', marginBottom: '2rem' }}>
                <div style={{ 
                  width: '40px', 
                  height: '40px', 
                  borderRadius: '10px', 
                  background: 'rgba(99, 102, 241, 0.1)', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  fontWeight: 800,
                  color: 'var(--primary)',
                  flexShrink: 0
                }}>
                  {index + 1}
                </div>
                <h3 style={{ margin: 0, fontSize: '1.4rem', lineHeight: '1.4', background: 'none', WebkitTextFillColor: 'white' }}>
                  {q.questionText}
                </h3>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginLeft: '3.5rem' }}>
                {(optionsByQuestion[q.id] || []).map((o) => (
                  <label 
                    key={o.id} 
                    className="glass-card" 
                    style={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: '1rem', 
                      padding: '1.25rem 2rem', 
                      borderRadius: '16px', 
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      border: answers[q.id] === o.id ? '2px solid var(--primary)' : '1px solid var(--border)',
                      background: answers[q.id] === o.id ? 'rgba(99, 102, 241, 0.05)' : 'rgba(255,255,255,0.02)'
                    }}
                  >
                    <input
                      type="radio"
                      name={`q-${q.id}`}
                      value={o.id}
                      checked={answers[q.id] === o.id}
                      onChange={() => handleChange(q.id, o.id)}
                      style={{ 
                        width: '20px', 
                        height: '20px', 
                        accentColor: 'var(--primary)',
                        cursor: 'pointer'
                      }}
                    />
                    <span style={{ fontSize: '1.05rem', color: answers[q.id] === o.id ? 'white' : 'var(--text-muted)' }}>
                      {o.optionText}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          ))}
          
          <div style={{ textAlign: 'center', marginTop: '2rem' }}>
            <button 
              type="submit" 
              className="premium-btn" 
              style={{ padding: '1.5rem 5rem', fontSize: '1.2rem' }}
              disabled={Object.keys(answers).length < questions.length}
            >
              Submit Evaluation 🚀
            </button>
            {Object.keys(answers).length < questions.length && (
              <p style={{ marginTop: '1rem', color: 'var(--accent)', fontSize: '0.9rem' }}>
                Please answer all questions before submitting.
              </p>
            )}
          </div>
        </form>
      ) : (
        <div className="glass-card card-3d animate-in" style={{ padding: '5rem', textAlign: 'center', borderRadius: '40px' }}>
          <div style={{ 
            width: '120px', 
            height: '120px', 
            borderRadius: '60px', 
            background: 'linear-gradient(135deg, #fbbf24, #f59e0b)',
            margin: '0 auto 3rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '4rem',
            boxShadow: '0 0 50px rgba(245, 158, 11, 0.3)'
          }}>
            {result.score / result.totalQuestions >= 0.7 ? '🏆' : '📚'}
          </div>
          
          <h2 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Evaluation Complete</h2>
          <div style={{ fontSize: '4.5rem', fontWeight: 900, color: 'var(--primary)', marginBottom: '1rem' }}>
            {Math.round((result.score / result.totalQuestions) * 100)}%
          </div>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem', marginBottom: '4rem' }}>
            You scored <strong>{result.score}</strong> out of <strong>{result.totalQuestions}</strong> correctly.
          </p>

          <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
            <button onClick={() => window.location.reload()} className="glass-card" style={{ padding: '1.2rem 3rem', borderRadius: '12px', fontWeight: 600 }}>
              Retake Quiz
            </button>
            <Link to={`/student/courses/${courseId}/certificate`} className="premium-btn" style={{ padding: '1.2rem 3rem' }}>
              Claim Certificate 🎓
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
