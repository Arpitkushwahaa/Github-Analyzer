import { useState } from 'react';
import { IdealCandidate } from '../types';

interface CandidateFormProps {
  onSubmit: (candidate: IdealCandidate) => void;
}

export default function CandidateForm({ onSubmit }: CandidateFormProps) {
  const [mustHave, setMustHave] = useState('React, TypeScript, Tailwind CSS');
  const [niceToHave, setNiceToHave] = useState('AI/LLM integration experience, Open Source contributions');
  const [softSkills, setSoftSkills] = useState('Clear documentation and communication');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const candidate: IdealCandidate = {
      mustHave: mustHave.split(',').map(s => s.trim()).filter(Boolean),
      niceToHave: niceToHave.split(',').map(s => s.trim()).filter(Boolean),
      softSkills: softSkills.split(',').map(s => s.trim()).filter(Boolean),
    };
    
    onSubmit(candidate);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow-md border border-gray-200">
      <h3 className="text-xl font-bold text-gray-800 mb-4">Ideal Candidate Profile</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Must Have Skills (comma-separated)
          </label>
          <input
            type="text"
            value={mustHave}
            onChange={(e) => setMustHave(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="React, TypeScript, Tailwind CSS"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nice to Have Skills (comma-separated)
          </label>
          <input
            type="text"
            value={niceToHave}
            onChange={(e) => setNiceToHave(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="AI/LLM integration, Open Source"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Soft Skills (comma-separated)
          </label>
          <input
            type="text"
            value={softSkills}
            onChange={(e) => setSoftSkills(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Documentation, Communication"
          />
        </div>
        
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
        >
          Analyze Profile
        </button>
      </div>
    </form>
  );
}
