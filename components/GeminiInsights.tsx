
import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { getProjectInsights } from '../services/geminiService';
import { TRANSLATIONS } from '../constants';

interface GeminiInsightsProps {
  projects: Project[];
}

const GeminiInsights: React.FC<GeminiInsightsProps> = ({ projects }) => {
  const [insights, setInsights] = useState<{
    executiveSummary: string;
    riskAlerts: string[];
    recommendations: string[];
  } | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchInsights = async () => {
    setLoading(true);
    const data = await getProjectInsights(projects);
    setInsights(data);
    setLoading(false);
  };

  if (projects.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-6 rounded-3xl border border-blue-100 shadow-sm animate-fadeIn">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white shadow-lg shadow-blue-500/30">
            <i className="fa-solid fa-wand-magic-sparkles"></i>
          </div>
          <h3 className="text-xl font-bold text-slate-800">{TRANSLATIONS.insights}</h3>
        </div>
        <button 
          onClick={fetchInsights}
          disabled={loading}
          className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
            loading 
              ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
              : 'bg-white text-blue-600 shadow-sm hover:shadow-md border border-blue-100'
          }`}
        >
          {loading ? 'प्रशोधन हुँदै...' : 'अन्तर्दृष्टि निकाल्नुहोस्'}
        </button>
      </div>

      {!insights && !loading && (
        <div className="text-center py-8">
          <p className="text-slate-500 italic">आयोजनाको डाटा विश्लेषण गर्न बटन थिच्नुहोस्।</p>
        </div>
      )}

      {loading && (
        <div className="flex flex-col items-center justify-center py-12 space-y-4">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-blue-600 font-medium animate-pulse">Gemini ले आयोजनाहरूको विश्लेषण गर्दैछ...</p>
        </div>
      )}

      {insights && !loading && (
        <div className="space-y-6">
          <div>
            <h4 className="font-bold text-slate-700 flex items-center gap-2 mb-2">
              <i className="fa-solid fa-file-lines text-blue-500"></i> {TRANSLATIONS.summary}
            </h4>
            <p className="text-slate-600 leading-relaxed text-lg">{insights.executiveSummary}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-red-50 p-4 rounded-2xl border border-red-100">
              <h4 className="font-bold text-red-700 flex items-center gap-2 mb-3">
                <i className="fa-solid fa-triangle-exclamation"></i> जोखिम र चेतावनी
              </h4>
              <ul className="space-y-2">
                {insights.riskAlerts.map((risk, i) => (
                  <li key={i} className="text-red-600 text-sm flex gap-2">
                    <span className="shrink-0">•</span>
                    <span>{risk}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-100">
              <h4 className="font-bold text-emerald-700 flex items-center gap-2 mb-3">
                <i className="fa-solid fa-lightbulb"></i> मुख्य सिफारिसहरू
              </h4>
              <ul className="space-y-2">
                {insights.recommendations.map((rec, i) => (
                  <li key={i} className="text-emerald-700 text-sm flex gap-2">
                    <span className="shrink-0">•</span>
                    <span>{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GeminiInsights;
