import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { test } from '../services/api';

export default function DomainTestPage() {
  const { domain } = useParams();
  const [sessionId, setSessionId] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answer, setAnswer] = useState('');
  const [questionNumber, setQuestionNumber] = useState(1);
  const [totalQuestions, setTotalQuestions] = useState(0);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    test.startDomain(domain)
      .then(res => {
        setSessionId(res.data.session_id);
        setCurrentQuestion(res.data.question);
        setTotalQuestions(res.data.total_questions || 5);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        alert('Failed to start test');
        navigate('/dashboard');
      });
  }, [domain, navigate]);

  const saveAnswerAndMove = async (selectedAnswer) => {
    if (!currentQuestion) return;
    setLoading(true);
    try {
      // ✅ IMPORTANT: include 'domain' in the request
      const res = await test.submitAnswer(
        sessionId,
        currentQuestion.id,
        selectedAnswer,
        0,
        domain   // <-- domain parameter added here
      );
      if (res.data.is_last) {
        await test.finishDomain(sessionId);
        navigate('/dashboard');
      } else {
        setCurrentQuestion(res.data.next_question);
        setAnswer('');
        setQuestionNumber(prev => prev + 1);
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert('Error saving answer');
      setLoading(false);
    }
  };

  const handleNext = () => {
    if (!answer) {
      alert('Please select an answer or click Skip.');
      return;
    }
    saveAnswerAndMove(answer);
  };

  const handleSkip = () => {
    saveAnswerAndMove('');
  };

  const handleFinishEarly = async () => {
    if (submitting) return;
    setSubmitting(true);
    if (answer) {
      await test.submitAnswer(sessionId, currentQuestion.id, answer, 0, domain);
    }
    await test.finishDomain(sessionId);
    navigate('/dashboard');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl px-8 py-6 shadow-lg">
          <p className="text-lg text-gray-700">Loading your test...</p>
          <div className="mt-4 w-48 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div className="w-1/3 h-full bg-blue-500 rounded-full animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500">No questions available for this domain.</p>
      </div>
    );
  }

  const options = currentQuestion.options;
  const progressPercent = (questionNumber / totalQuestions) * 100;

  // Capitalize domain name for display
  const domainDisplay = domain.charAt(0).toUpperCase() + domain.slice(1);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-white to-blue-100 py-12 px-4">
      <div className="max-w-3xl mx-auto">
        {/* Card Header with Domain & Progress */}
        <div className="mb-8 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2">
            {domainDisplay} Test
          </h1>
          <p className="text-gray-500">Question {questionNumber} of {totalQuestions}</p>
          <div className="w-full h-3 bg-gray-200 rounded-full mt-4 overflow-hidden shadow-inner">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100 transform transition hover:shadow-2xl">
          <h2 className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed mb-6">
            {currentQuestion.text}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {options.map((opt, idx) => (
              <label
                key={idx}
                className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-150 ${
                  answer === opt
                    ? 'bg-blue-50 border-blue-500 shadow-md'
                    : 'bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name="question"
                  value={opt}
                  checked={answer === opt}
                  onChange={() => setAnswer(opt)}
                  className="w-5 h-5 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-gray-700 font-medium">
                  {String.fromCharCode(65 + idx)}. {opt}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 grid grid-cols-3 gap-4">
          <button
            onClick={handleSkip}
            className="py-3 rounded-xl font-semibold bg-gray-200 text-gray-700 hover:bg-gray-300 transition-colors shadow-sm"
          >
            Skip
          </button>
          <button
            onClick={handleNext}
            className="py-3 rounded-xl font-semibold bg-blue-600 text-white hover:bg-blue-700 transition-colors shadow-md"
          >
            Next
          </button>
          <button
            onClick={handleFinishEarly}
            disabled={submitting}
            className="py-3 rounded-xl font-semibold bg-green-600 text-white hover:bg-green-700 transition-colors shadow-md disabled:opacity-50"
          >
            {submitting ? 'Finishing...' : 'Finish Early'}
          </button>
        </div>

        {/* Help hint */}
        <p className="text-center text-gray-400 text-sm mt-6">
          ⚡ Unanswered questions are marked incorrect. You can come back later to retake any domain.
        </p>
      </div>
    </div>
  );
}