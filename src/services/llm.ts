import { GitHubUser, GitHubRepo, IdealCandidate } from '../types';

const GEMINI_API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent';

console.log('🔑 Environment check:', {
  hasKey: !!GEMINI_API_KEY,
  keyPrefix: GEMINI_API_KEY?.substring(0, 10),
  allEnvKeys: Object.keys(import.meta.env)
});

export interface LLMAnalysis {
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendation: string;
  confidenceScore: number;
  detailedInsights: string;
}

export async function analyzeCandidateWithLLM(
  user: GitHubUser,
  repos: GitHubRepo[],
  idealCandidate: IdealCandidate
): Promise<LLMAnalysis> {
  console.log('Gemini API Key loaded:', GEMINI_API_KEY ? `${GEMINI_API_KEY.substring(0, 10)}...` : 'NOT LOADED');
  
  if (!GEMINI_API_KEY || GEMINI_API_KEY === 'your_gemini_api_key_here') {
    throw new Error('Gemini API key not configured. Please add VITE_GEMINI_API_KEY to your .env file and restart the server');
  }

  // Prepare context for LLM
  const topRepos = repos
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 10);

  const repoSummary = topRepos.map(repo => ({
    name: repo.name,
    description: repo.description || 'No description',
    language: repo.language,
    stars: repo.stargazers_count,
    topics: repo.topics,
  }));

  const languages = [...new Set(repos.map(r => r.language).filter(Boolean))];
  const allTopics = [...new Set(repos.flatMap(r => r.topics))];

  const prompt = `You are an expert technical recruiter analyzing a GitHub profile for a job position.

**Candidate Profile:**
- Name: ${user.name || user.login}
- Bio: ${user.bio || 'No bio provided'}
- Public Repositories: ${user.public_repos}
- Followers: ${user.followers}
- Account Age: ${Math.floor((Date.now() - new Date(user.created_at).getTime()) / (1000 * 60 * 60 * 24 * 365))} years

**Programming Languages Used:** ${languages.join(', ') || 'None detected'}

**Repository Topics:** ${allTopics.slice(0, 20).join(', ') || 'None'}

**Top 10 Repositories:**
${repoSummary.map((r, i) => `${i + 1}. ${r.name} (${r.language || 'N/A'}) - ${r.stars} stars
   Topics: ${r.topics.join(', ') || 'None'}
   Description: ${r.description}`).join('\n\n')}

**Ideal Candidate Requirements:**
- Must Have Skills: ${idealCandidate.mustHave.join(', ')}
- Nice to Have Skills: ${idealCandidate.niceToHave.join(', ')}
- Soft Skills: ${idealCandidate.softSkills.join(', ')}

**Task:**
Analyze this GitHub profile and provide a comprehensive assessment. Consider:
1. Technical skills alignment with requirements
2. Code quality indicators (repo descriptions, documentation, topics)
3. Community engagement (stars, followers, contributions)
4. Project complexity and relevance
5. Soft skills evidence (communication through READMEs, bio)

Respond ONLY with valid JSON in this exact format (no markdown, no extra text):
{
  "summary": "2-3 sentence overall assessment",
  "strengths": ["strength 1", "strength 2", "strength 3"],
  "weaknesses": ["weakness 1", "weakness 2"],
  "recommendation": "STRONG_MATCH | MODERATE_MATCH | WEAK_MATCH",
  "confidenceScore": 0-100,
  "detailedInsights": "Detailed 3-4 paragraph analysis covering technical skills, experience level, code quality, and cultural fit"
}`;

  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are an expert technical recruiter with deep knowledge of software engineering and hiring practices. Provide honest, balanced assessments.\n\n${prompt}`
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 2048,
          responseMimeType: 'application/json'
        }
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || 'Gemini API request failed');
    }

    const data = await response.json();
    const content = data.candidates[0].content.parts[0].text;
    const analysis: LLMAnalysis = JSON.parse(content);

    return analysis;
  } catch (error) {
    console.error('LLM Analysis Error:', error);
    throw error;
  }
}
