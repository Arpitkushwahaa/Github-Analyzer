import { useState } from 'react';
import ProfileCard from './components/ProfileCard';
import CandidateForm from './components/CandidateForm';
import AnalysisReport from './components/AnalysisReport';
import { fetchGitHubUser, fetchGitHubRepos } from './services/github';
import { analyzeProfile } from './services/analyzer';
import { GitHubUser, IdealCandidate, AnalysisResult } from './types';

function App() {
  // Debug: Check if env vars are loaded
  console.log('🔍 App loaded. Env check:', {
    hasGeminiKey: !!import.meta.env.VITE_GEMINI_API_KEY,
    keyPreview: import.meta.env.VITE_GEMINI_API_KEY?.substring(0, 15),
    allEnvKeys: Object.keys(import.meta.env)
  });
  
  const [username, setUsername] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [user, setUser] = useState<GitHubUser | null>(null);
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [, setIdealCandidate] = useState<IdealCandidate>({
    mustHave: ['React', 'TypeScript', 'Tailwind CSS'],
    niceToHave: ['AI/LLM integration experience', 'Open Source contributions'],
    softSkills: ['Clear documentation and communication'],
  });

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!username.trim()) {
      setError('Please enter a GitHub username');
      return;
    }

    setLoading(true);
    setError('');
    setUser(null);
    setAnalysis(null);

    try {
      const userData = await fetchGitHubUser(username);
      setUser(userData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch user data');
    } finally {
      setLoading(false);
    }
  };

  const handleAnalyze = async (candidate: IdealCandidate) => {
    if (!user) return;

    setIdealCandidate(candidate);
    setLoading(true);
    setError('');

    try {
      const repos = await fetchGitHubRepos(user.login);
      const result = await analyzeProfile(repos, user.bio, candidate, user);
      setAnalysis(result);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze profile';
      
      // Check for specific OpenAI errors
      if (errorMessage.includes('quota') || errorMessage.includes('billing')) {
        setError('⚠️ AI API Error: No credits available. Please check your API key billing. The rule-based analysis is still available below.');
      } else if (errorMessage.includes('API key') || errorMessage.includes('Gemini')) {
        setError('⚠️ Gemini API key issue. Check your .env file and get a free key at https://aistudio.google.com/app/apikey');
      } else {
        setError(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            GitHub Profile Analyzer
          </h1>
          <p className="text-xl text-gray-600">
            Analyze GitHub profiles against ideal candidate criteria
          </p>
        </header>

        {/* Search Form */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex gap-4">
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter GitHub username (e.g., octocat)"
                className="flex-1 px-6 py-4 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="submit"
                disabled={loading}
                className="px-8 py-4 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {loading ? 'Loading...' : 'Search'}
              </button>
            </div>
          </form>
        </div>

        {/* Error Message */}
        {error && (
          <div className="max-w-2xl mx-auto mb-8">
            <div className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-lg">
              <p className="font-semibold">Error:</p>
              <p>{error}</p>
            </div>
          </div>
        )}

        {/* User Profile */}
        {user && (
          <div className="space-y-8">
            <ProfileCard user={user} />
            
            {/* Candidate Criteria Form */}
            <CandidateForm onSubmit={handleAnalyze} />
            
            {/* Analysis Results */}
            {analysis && (
              <div>
                <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">
                  Analysis Results
                </h2>
                <AnalysisReport result={analysis} />
              </div>
            )}
          </div>
        )}

        {/* Instructions */}
        {!user && !loading && (
          <div className="max-w-3xl mx-auto mt-12">
            <div className="bg-white p-8 rounded-xl shadow-md border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">How it works</h2>
              <ol className="space-y-3 text-gray-600">
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600">1.</span>
                  <span>Enter a GitHub username to fetch their profile and repositories</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600">2.</span>
                  <span>Review or customize the ideal candidate criteria</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600">3.</span>
                  <span>Click "Analyze Profile" to compare the GitHub profile against the criteria</span>
                </li>
                <li className="flex gap-3">
                  <span className="font-bold text-blue-600">4.</span>
                  <span>Review the detailed analysis including match percentages and recommendations</span>
                </li>
              </ol>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <p className="text-sm text-gray-700">
                  <strong>Note:</strong> The analysis is based on publicly available GitHub data including repositories, languages, topics, and bio information.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
