interface LLMInsightsProps {
  llmAnalysis: {
    summary: string;
    strengths: string[];
    weaknesses: string[];
    recommendation: string;
    confidenceScore: number;
    detailedInsights: string;
  };
}

export default function LLMInsights({ llmAnalysis }: LLMInsightsProps) {
  return (
    <div className="bg-gradient-to-br from-purple-50 to-indigo-50 p-8 rounded-xl border-2 border-purple-200">
      <div className="flex items-center gap-3 mb-6">
        <div className="bg-purple-600 text-white p-3 rounded-lg">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
          </svg>
        </div>
        <div>
          <h3 className="text-2xl font-bold text-gray-800">AI-Powered Insights</h3>
          <p className="text-sm text-gray-600">Intelligent analysis by Google Gemini</p>
        </div>
        <div className="ml-auto">
          <span className="px-4 py-2 bg-purple-600 text-white rounded-full font-semibold">
            {llmAnalysis.confidenceScore}% Confidence
          </span>
        </div>
      </div>

      {/* Summary */}
      <div className="mb-6 p-4 bg-white rounded-lg border border-purple-200">
        <h4 className="font-semibold text-purple-900 mb-2">Executive Summary</h4>
        <p className="text-gray-700">{llmAnalysis.summary}</p>
      </div>

      {/* Strengths and Weaknesses */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* Strengths */}
        <div className="p-4 bg-white rounded-lg border border-green-200">
          <h4 className="font-semibold text-green-800 mb-3 flex items-center gap-2">
            <span className="text-xl">💪</span> Key Strengths
          </h4>
          <ul className="space-y-2">
            {llmAnalysis.strengths.map((strength, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-green-600 mt-0.5">✓</span>
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div className="p-4 bg-white rounded-lg border border-red-200">
          <h4 className="font-semibold text-red-800 mb-3 flex items-center gap-2">
            <span className="text-xl">⚠️</span> Areas for Improvement
          </h4>
          <ul className="space-y-2">
            {llmAnalysis.weaknesses.map((weakness, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
                <span className="text-red-600 mt-0.5">!</span>
                <span>{weakness}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Detailed Insights */}
      <div className="p-4 bg-white rounded-lg border border-purple-200">
        <h4 className="font-semibold text-purple-900 mb-3 flex items-center gap-2">
          <span className="text-xl">🔍</span> Detailed Analysis
        </h4>
        <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
          {llmAnalysis.detailedInsights}
        </div>
      </div>

      {/* AI Recommendation */}
      <div className="mt-4 p-4 bg-gradient-to-r from-purple-600 to-indigo-600 text-white rounded-lg">
        <div className="flex items-center gap-3">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm opacity-90">AI Recommendation</p>
            <p className="font-bold text-lg">{llmAnalysis.recommendation.replace(/_/g, ' ')}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
