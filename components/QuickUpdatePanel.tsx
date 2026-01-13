
import React, { useState, useEffect } from 'react';
import { Project, ProjectStatus } from '../types';
import { TRANSLATIONS, STATUS_MAP } from '../constants';

interface QuickUpdatePanelProps {
  projects: Project[];
  onUpdate: (projectId: string, updates: Partial<Project>) => void;
  onBack: () => void;
}

const QuickUpdatePanel: React.FC<QuickUpdatePanelProps> = ({ projects, onUpdate, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [draft, setDraft] = useState<Partial<Project> | null>(null);

  const filteredProjects = projects.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.pid.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const originalProject = projects.find(p => p.id === selectedId);

  // Initialize draft when a project is selected
  useEffect(() => {
    if (selectedId && originalProject) {
      setDraft({
        physicalProgress: originalProject.physicalProgress,
        totalExpenditure: originalProject.totalExpenditure,
        financialProgress: originalProject.financialProgress,
        status: originalProject.status
      });
    } else {
      setDraft(null);
    }
  }, [selectedId, projects]); // Re-sync if projects array changes externally

  const handleValueChange = (field: keyof Project, value: any) => {
    if (draft) {
      setDraft(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSave = () => {
    if (selectedId && draft) {
      onUpdate(selectedId, draft);
      setSelectedId(null);
      setDraft(null);
    }
  };

  const handleCancel = () => {
    setSelectedId(null);
    setDraft(null);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn pb-20">
      <div className="flex items-center justify-between">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors font-bold uppercase text-xs tracking-widest">
          <i className="fa-solid fa-arrow-left"></i> सूचीमा फर्कनुहोस्
        </button>
        <h2 className="text-2xl font-black text-slate-800">{TRANSLATIONS.updateProject}</h2>
      </div>

      <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm space-y-4">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text"
            placeholder="अद्यावधिक गर्न आयोजनाको नाम वा PID खोज्नुहोस्..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20 focus:border-emerald-500"
          />
        </div>

        {searchTerm && !selectedId && (
          <div className="max-h-60 overflow-y-auto border border-slate-50 rounded-2xl divide-y divide-slate-50">
            {filteredProjects.map(p => (
              <button 
                key={p.id}
                onClick={() => { setSelectedId(p.id); setSearchTerm(''); }}
                className="w-full p-4 text-left hover:bg-slate-50 transition-colors flex justify-between items-center group"
              >
                <div>
                  <p className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{p.name}</p>
                  <p className="text-xs text-slate-400 font-mono uppercase">{p.pid}</p>
                </div>
                <i className="fa-solid fa-chevron-right text-slate-300"></i>
              </button>
            ))}
            {filteredProjects.length === 0 && (
                <div className="p-8 text-center text-slate-400 italic">कुनै आयोजना फेला परेन।</div>
            )}
          </div>
        )}
      </div>

      {originalProject && draft ? (
        <div className="bg-white p-8 rounded-3xl border border-emerald-100 shadow-xl shadow-emerald-500/5 space-y-8 animate-scaleIn">
          <div className="flex justify-between items-start border-b border-slate-50 pb-6">
            <div>
              <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full uppercase tracking-wider">{originalProject.pid}</span>
              <h3 className="text-xl font-black text-slate-800 mt-1">{originalProject.name}</h3>
              <p className="text-sm text-slate-400 mt-1">{originalProject.office}</p>
            </div>
            <button onClick={handleCancel} className="text-slate-300 hover:text-slate-600">
                <i className="fa-solid fa-circle-xmark text-2xl"></i>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-chart-simple text-emerald-500"></i> {TRANSLATIONS.physicalProgress} (%)
              </label>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="flex justify-between items-center mb-4">
                    <span className="text-3xl font-black text-emerald-600">{draft.physicalProgress}%</span>
                    <i className="fa-solid fa-person-digging text-emerald-200 text-3xl"></i>
                </div>
                <input 
                    type="range" 
                    min="0" 
                    max="100" 
                    value={draft.physicalProgress} 
                    onChange={(e) => handleValueChange('physicalProgress', parseInt(e.target.value))}
                    className="w-full accent-emerald-600 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-4">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <i className="fa-solid fa-money-bill-trend-up text-blue-500"></i> {TRANSLATIONS.totalExpenditure} (रु. हजारमा)
              </label>
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
                <div className="relative">
                    <input 
                        type="number"
                        value={draft.totalExpenditure || ''}
                        onChange={(e) => {
                            const val = parseFloat(e.target.value) || 0;
                            const finProg = originalProject.totalCost > 0 ? Math.min(100, Math.round((val / originalProject.totalCost) * 100)) : 0;
                            handleValueChange('totalExpenditure', val);
                            handleValueChange('financialProgress', finProg);
                        }}
                        className="w-full bg-white border border-slate-200 px-4 py-3 rounded-xl font-bold text-blue-600 text-xl focus:ring-2 focus:ring-emerald-500/20"
                    />
                    <div className="mt-2 flex justify-between items-center">
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-tighter">वित्तीय प्रगति: {draft.financialProgress}%</span>
                        <span className="text-[10px] text-slate-500">कुल लागत: {originalProject.totalCost.toLocaleString()}</span>
                    </div>
                </div>
              </div>
            </div>

            <div className="md:col-span-2 space-y-4">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">{TRANSLATIONS.status}</label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2">
                    {Object.entries(ProjectStatus).map(([key, value]) => (
                        <button
                            key={key}
                            onClick={() => handleValueChange('status', value)}
                            className={`px-3 py-3 rounded-xl text-[10px] font-bold border transition-all ${
                                draft.status === value 
                                ? 'bg-slate-800 text-white border-slate-800 shadow-md transform scale-105' 
                                : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                            }`}
                        >
                            {STATUS_MAP[value as string]}
                        </button>
                    ))}
                </div>
            </div>
          </div>

          <div className="flex justify-end gap-4 pt-6 border-t border-slate-100">
            <button 
              onClick={handleCancel} 
              className="px-8 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all uppercase text-xs tracking-widest"
            >
              {TRANSLATIONS.cancel}
            </button>
            <button 
              onClick={handleSave} 
              className="px-10 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 transition-all uppercase text-xs tracking-widest flex items-center gap-2"
            >
              <i className="fa-solid fa-check"></i> {TRANSLATIONS.save}
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-slate-100/50 rounded-3xl p-12 text-center border-2 border-dashed border-slate-200 animate-fadeIn">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm text-slate-300">
                <i className="fa-solid fa-search text-2xl"></i>
            </div>
            <p className="text-slate-500 font-medium">माथिको बाकसमा आयोजना खोजेर विवरण अपडेट गर्न सुरु गर्नुहोस्।</p>
        </div>
      )}
    </div>
  );
};

export default QuickUpdatePanel;
