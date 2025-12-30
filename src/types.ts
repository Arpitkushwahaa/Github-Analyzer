export interface GitHubUser {
  login: string;
  name: string;
  avatar_url: string;
  bio: string;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  html_url: string;
}

export interface GitHubRepo {
  name: string;
  description: string;
  language: string;
  stargazers_count: number;
  topics: string[];
  html_url: string;
}

export interface IdealCandidate {
  mustHave: string[];
  niceToHave: string[];
  softSkills: string[];
}

export interface AnalysisResult {
  score: number;
  mustHaveMatch: {
    matched: string[];
    missing: string[];
    percentage: number;
  };
  niceToHaveMatch: {
    matched: string[];
    missing: string[];
    percentage: number;
  };
  softSkillsMatch: {
    matched: string[];
    missing: string[];
    percentage: number;
  };
  summary: string;
  recommendation: 'strong' | 'moderate' | 'weak';
  llmAnalysis?: {
    summary: string;
    strengths: string[];
    weaknesses: string[];
    recommendation: string;
    confidenceScore: number;
    detailedInsights: string;
  };
}
