import { AnalysisResult } from '../types';
import LLMInsights from './LLMInsights';

interface AnalysisReportProps {
  result: AnalysisResult;
}

export default function AnalysisReport({ result }: AnalysisReportProps) {
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-green-600';
    if (score >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getRecommendationBadge = () => {
    const badges = {
      strong: 'bg-green-100 text-green-800 border-green-200',
      moderate: 'bg-yellow-100 text-yellow-800 border-yellow-200',
      weak: 'bg-red-100 text-red-800 border-red-200',
    };

    const labels = {
      strong: '✅ Strong Match',
      moderate: '⚠️ Moderate Match',
      weak: '❌ Weak Match',
    };

    return (
      <span className={`px-4 py-2 rounded-full border-2 font-semibold ${badges[result.recommendation]}`}>
        {labels[result.recommendation]}
      </span>
    );
  };

  const SkillSection = ({ 
    title, 
    matched, 
    missing, 
    percentage 
  }: { 
    title: string; 
    matched: string[]; 
    missing: string[]; 
    percentage: number;
  }) => (
    <div className="bg-white p-6 rounded-lg border border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
        <span className={`text-2xl font-bold ${getScoreColor(percentage)}`}>
          {percentage}%
        </span>
      </div>
      
      {matched.length > 0 && (
        <div className="mb-3">
          <p className="text-sm font-medium text-green-700 mb-2">✓ Matched:</p>
          <div className="flex flex-wrap gap-2">
            {matched.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-green-50 text-green-700 rounded-full text-sm border border-green-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
      
      {missing.length > 0 && (
        <div>
          <p className="text-sm font-medium text-red-700 mb-2">✗ Missing:</p>
          <div className="flex flex-wrap gap-2">
            {missing.map((skill, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-red-50 text-red-700 rounded-full text-sm border border-red-200"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="space-y-6">
      {/* LLM Insights - Show first if available */}
      {result.llmAnalysis && (
        <LLMInsights llmAnalysis={result.llmAnalysis} />
      )}

      {/* Overall Score */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-8 rounded-xl border border-blue-200">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Overall Match Score</h2>
          <div className={`text-6xl font-bold mb-4 ${getScoreColor(result.score)}`}>
            {result.score}%
          </div>
          <div className="mb-4">{getRecommendationBadge()}</div>
          <p className="text-gray-700 max-w-2xl mx-auto">{result.summary}</p>
        </div>
      </div>

      {/* Detailed Breakdown */}
      <div className="space-y-4">
        <SkillSection
          title="Must Have Skills"
          matched={result.mustHaveMatch.matched}
          missing={result.mustHaveMatch.missing}
          percentage={result.mustHaveMatch.percentage}
        />
        
        <SkillSection
          title="Nice to Have Skills"
          matched={result.niceToHaveMatch.matched}
          missing={result.niceToHaveMatch.missing}
          percentage={result.niceToHaveMatch.percentage}
        />
        
        <SkillSection
          title="Soft Skills"
          matched={result.softSkillsMatch.matched}
          missing={result.softSkillsMatch.missing}
          percentage={result.softSkillsMatch.percentage}
        />
      </div>
    </div>
  );
}
