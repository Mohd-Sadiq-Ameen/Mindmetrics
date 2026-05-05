import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { test } from '../services/api';
import axios from 'axios';

export default function IQTestPage() {
  const [sessionId, setSessionId] = useState(null);
  const [currentDomain, setCurrentDomain] = useState('');
  const [domainName, setDomainName] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [questionNumber, setQuestionNumber] = useState(0);
  const [totalInDomain, setTotalInDomain] = useState(0);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [domainsOrder, setDomainsOrder] = useState([]);
  const [completedDomains, setCompletedDomains] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    test.start('iq')
      .then(res => {
        setSessionId(res.data.session_id);
        setCurrentDomain(res.data.domain);
        setDomainName(res.data.domain_name);
        setCurrentQuestion(res.data.question);
        setQuestionNumber(res.data.question_number);
        setTotalInDomain(res.data.total_questions_in_domain);
        setDomainsOrder(res.data.domains);
        setCompletedDomains([res.data.domain]);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        alert('Failed to start test');
      });
  }, []);

  const handleAnswerChange = (opt) => {
    setAnswer(opt);
  };

  const handleNext = async () => {
    if (!answer) {
      alert('Please select an answer or click Skip.');
      return;
    }
    setLoading(true);
    try {
      const res = await test.submitAnswer(sessionId, currentQuestion.id, answer, 0);
      if (res.data.is_last_test) {
        // All domains completed – now finalise
        const finishRes = await axios.post('http://localhost:5000/test/finish', { session_id: sessionId });
        navigate(`/results/${sessionId}`, { state: { domainScores: finishRes.data.domain_scores } });
      } else if (res.data.is_last_in_domain) {
        // Move to next domain automatically
        setCurrentDomain(res.data.next_domain);
        setDomainName(res.data.next_domain_name);
        setCurrentQuestion(res.data.question);
        setQuestionNumber(1);
        setTotalInDomain(res.data.total_questions_in_domain);
        setAnswer('');
        setCompletedDomains(prev => [...prev, res.data.next_domain]);
        setLoading(false);
      } else {
        // Next question in same domain
        setCurrentQuestion(res.data.question);
        setQuestionNumber(res.data.question_number);
        setAnswer('');
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert('Error saving answer');
      setLoading(false);
    }
  };

  const handleSkip = async () => {
    setLoading(true);
    try {
      const res = await test.submitAnswer(sessionId, currentQuestion.id, '', 0);
      if (res.data.is_last_test) {
        const finishRes = await axios.post('http://localhost:5000/test/finish', { session_id: sessionId });
        navigate(`/results/${sessionId}`, { state: { domainScores: finishRes.data.domain_scores } });
      } else if (res.data.is_last_in_domain) {
        setCurrentDomain(res.data.next_domain);
        setDomainName(res.data.next_domain_name);
        setCurrentQuestion(res.data.question);
        setQuestionNumber(1);
        setTotalInDomain(res.data.total_questions_in_domain);
        setAnswer('');
        setCompletedDomains(prev => [...prev, res.data.next_domain]);
        setLoading(false);
      } else {
        setCurrentQuestion(res.data.question);
        setQuestionNumber(res.data.question_number);
        setAnswer('');
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert('Error skipping');
      setLoading(false);
    }
  };

  if (loading) return <div className="text-center mt-20">Loading...</div>;
  if (!currentQuestion) return <div className="text-center mt-20">No questions.</div>;

  const options = currentQuestion.options;
  const progress = ((questionNumber - 1) / totalInDomain) * 100;
  const domainIndex = domainsOrder.indexOf(currentDomain);
  const overallProgress = (domainIndex / domainsOrder.length) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 px-4 py-10">
      <div className="max-w-3xl mx-auto">
        {/* Overall progress bar */}
        <div className="mb-2 text-sm text-gray-600">Test Progress: {domainIndex+1} / {domainsOrder.length} domains</div>
        <div className="bg-gray-200 h-2 rounded mb-4">
          <div className="bg-blue-600 h-2 rounded" style={{ width: `${overallProgress}%` }} />
        </div>

        <div className="mb-6">
          <div className="text-sm mb-2">{domainName} – Question {questionNumber} / {totalInDomain}</div>
          <div className="bg-gray-200 h-2 rounded">
            <div className="bg-green-600 h-2 rounded" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-xl font-semibold mb-6">{currentQuestion.text}</h2>
          <div className="space-y-3">
            {options.map((opt, idx) => (
              <label key={idx} className={`block p-4 border rounded-xl mb-3 cursor-pointer ${answer === opt ? 'bg-blue-50 border-blue-600' : ''}`}>
                <input
                  type="radio"
                  name="question"
                  value={opt}
                  checked={answer === opt}
                  onChange={() => handleAnswerChange(opt)}
                  className="mr-3"
                />
                {String.fromCharCode(65+idx)}. {opt}
              </label>
            ))}
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button onClick={handleSkip} className="flex-1 bg-gray-500 text-white py-2 rounded-xl">Skip</button>
          <button onClick={handleNext} className="flex-1 bg-blue-600 text-white py-2 rounded-xl">Next</button>
        </div>
      </div>
    </div>
  );
}