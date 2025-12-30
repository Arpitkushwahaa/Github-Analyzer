import { GitHubRepo, GitHubUser, IdealCandidate, AnalysisResult } from '../types';
import { analyzeCandidateWithLLM } from './llm';

export async function analyzeProfile(
  repos: GitHubRepo[],
  bio: string,
  ideal: IdealCandidate,
  user?: GitHubUser
): Promise<AnalysisResult> {
  // Gather all technologies from repos
  const languages = new Set<string>();
  const topics = new Set<string>();
  
  repos.forEach(repo => {
    if (repo.language) {
      languages.add(repo.language.toLowerCase());
    }
    repo.topics.forEach(topic => topics.add(topic.toLowerCase()));
  });

  // Combine all tech mentions
  const allTech = new Set([...languages, ...topics]);
  const bioLower = bio?.toLowerCase() || '';

  // Check Must Have skills
  const mustHaveMatched: string[] = [];
  const mustHaveMissing: string[] = [];
  
  ideal.mustHave.forEach(skill => {
    const skillLower = skill.toLowerCase();
    const isMatch = 
      allTech.has(skillLower) ||
      bioLower.includes(skillLower) ||
      repos.some(repo => 
        repo.description?.toLowerCase().includes(skillLower) ||
        repo.name.toLowerCase().includes(skillLower)
      );
    
    if (isMatch) {
      mustHaveMatched.push(skill);
    } else {
      mustHaveMissing.push(skill);
    }
  });

  // Check Nice to Have skills
  const niceToHaveMatched: string[] = [];
  const niceToHaveMissing: string[] = [];
  
  ideal.niceToHave.forEach(skill => {
    const skillLower = skill.toLowerCase();
    
    // Special handling for different criteria
    if (skillLower.includes('open source')) {
      // Check if user has public repos
      if (repos.length > 5) {
        niceToHaveMatched.push(skill);
      } else {
        niceToHaveMissing.push(skill);
      }
    } else if (skillLower.includes('ai') || skillLower.includes('llm')) {
      const hasAI = 
        allTech.has('ai') ||
        allTech.has('ml') ||
        allTech.has('machine-learning') ||
        bioLower.includes('ai') ||
        bioLower.includes('llm') ||
        bioLower.includes('machine learning') ||
        repos.some(repo => {
          const repoText = `${repo.name} ${repo.description}`.toLowerCase();
          return repoText.includes('ai') || 
                 repoText.includes('llm') || 
                 repoText.includes('gpt') ||
                 repoText.includes('machine learning');
        });
      
      if (hasAI) {
        niceToHaveMatched.push(skill);
      } else {
        niceToHaveMissing.push(skill);
      }
    } else {
      const isMatch = 
        allTech.has(skillLower) ||
        bioLower.includes(skillLower) ||
        repos.some(repo => 
          repo.description?.toLowerCase().includes(skillLower)
        );
      
      if (isMatch) {
        niceToHaveMatched.push(skill);
      } else {
        niceToHaveMissing.push(skill);
      }
    }
  });

  // Check Soft Skills
  const softSkillsMatched: string[] = [];
  const softSkillsMissing: string[] = [];
  
  ideal.softSkills.forEach(skill => {
    const skillLower = skill.toLowerCase();
    
    if (skillLower.includes('documentation')) {
      // Check for README files and good descriptions
      const hasGoodDocs = repos.filter(repo => 
        repo.description && repo.description.length > 20
      ).length > repos.length * 0.5;
      
      if (hasGoodDocs) {
        softSkillsMatched.push(skill);
      } else {
        softSkillsMissing.push(skill);
      }
    } else if (skillLower.includes('communication')) {
      // Check bio length as proxy for communication
      if (bio && bio.length > 30) {
        softSkillsMatched.push(skill);
      } else {
        softSkillsMissing.push(skill);
      }
    } else {
      softSkillsMissing.push(skill);
    }
  });

  // Calculate percentages
  const mustHavePercentage = ideal.mustHave.length > 0
    ? (mustHaveMatched.length / ideal.mustHave.length) * 100
    : 0;
  
  const niceToHavePercentage = ideal.niceToHave.length > 0
    ? (niceToHaveMatched.length / ideal.niceToHave.length) * 100
    : 0;
  
  const softSkillsPercentage = ideal.softSkills.length > 0
    ? (softSkillsMatched.length / ideal.softSkills.length) * 100
    : 0;

  // Calculate overall score (Must Have weighted more heavily)
  const score = Math.round(
    (mustHavePercentage * 0.6) + 
    (niceToHavePercentage * 0.25) + 
    (softSkillsPercentage * 0.15)
  );

  // Determine recommendation
  let recommendation: 'strong' | 'moderate' | 'weak';
  let summary: string;

  if (score >= 80 && mustHavePercentage === 100) {
    recommendation = 'strong';
    summary = 'This candidate is an excellent match! They meet all must-have requirements and show strong alignment with nice-to-have skills.';
  } else if (score >= 60 && mustHavePercentage >= 66) {
    recommendation = 'moderate';
    summary = 'This candidate shows promise. While they may be missing some required skills, they demonstrate relevant experience and could be a good fit with some training.';
  } else {
    recommendation = 'weak';
    summary = 'This candidate may not be the best fit at this time. They are missing several key requirements for this role.';
  }

  const result: AnalysisResult = {
    score,
    mustHaveMatch: {
      matched: mustHaveMatched,
      missing: mustHaveMissing,
      percentage: Math.round(mustHavePercentage),
    },
    niceToHaveMatch: {
      matched: niceToHaveMatched,
      missing: niceToHaveMissing,
      percentage: Math.round(niceToHavePercentage),
    },
    softSkillsMatch: {
      matched: softSkillsMatched,
      missing: softSkillsMissing,
      percentage: Math.round(softSkillsPercentage),
    },
    summary,
    recommendation,
  };

  // Add LLM analysis if user data is available
  if (user) {
    try {
      const llmAnalysis = await analyzeCandidateWithLLM(user, repos, ideal);
      result.llmAnalysis = llmAnalysis;
    } catch (error) {
      console.warn('LLM analysis failed, continuing with rule-based analysis:', error);
      
      // Add a note to the summary about LLM failure
      if (error instanceof Error) {
        if (error.message.includes('quota') || error.message.includes('billing')) {
          result.summary = `⚠️ AI analysis unavailable (no OpenAI credits). ${result.summary}`;
        } else if (error.message.includes('API key')) {
          result.summary = `⚠️ AI analysis unavailable (API key issue). ${result.summary}`;
        }
      }
    }
  }

  return result;
}
