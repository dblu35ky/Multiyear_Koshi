
import React, { useState, useMemo, useRef } from 'react';
import { Project, UserRole, ProjectStatus, ProjectSector, VerificationStatus } from '../types';
import { TRANSLATIONS, STATUS_MAP, STATUS_COLORS, KOSHI_MINISTRIES, VERIFICATION_STATUS_MAP, VERIFICATION_COLORS } from '../constants';

interface ProjectListProps {
  projects: Project[];
  onEdit?: (project: Project) => void;
  onDelete?: (id: string) => void;
  onImport?: (projects: Project[]) => void;
  onAdd?: () => void;
  onQuickUpdate?: (project: Project) => void;
  onStatusUpdate?: (id: string, status: VerificationStatus) => void;
  userRole: UserRole;
  hideActions?: boolean;
}

const ProjectList: React.FC<ProjectListProps> = ({ projects, onEdit, onDelete, onImport, onAdd, onQuickUpdate, onStatusUpdate, userRole, hideActions }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [ministryFilter, setMinistryFilter] = useState('All');
  const [sectorFilter, setSectorFilter] = useState('All');
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [importPreview, setImportPreview] = useState<Project[] | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter projects based on all criteria
  const filteredProjects = projects.filter(p => {
    const searchString = `${p.name} ${p.pid} ${p.office} ${p.address}`.toLowerCase();
    const matchesSearch = searchString.includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    const matchesMinistry = ministryFilter === 'All' || p.ministry === ministryFilter;
    const matchesSector = sectorFilter === 'All' || p.sector === sectorFilter;
    return matchesSearch && matchesStatus && matchesMinistry && matchesSector;
  });

  // Group projects by ministry
  const groupedProjects = useMemo(() => {
    const groups: Record<string, Project[]> = {};
    filteredProjects.forEach(p => {
      if (!groups[p.ministry]) groups[p.ministry] = [];
      groups[p.ministry].push(p);
    });
    return groups;
  }, [filteredProjects]);

  // Order ministries for consistent display
  const sortedMinistryNames = useMemo(() => {
    return Object.keys(groupedProjects).sort((a, b) => {
      const indexA = KOSHI_MINISTRIES.indexOf(a);
      const indexB = KOSHI_MINISTRIES.indexOf(b);
      if (indexA !== -1 && indexB !== -1) return indexA - indexB;
      return a.localeCompare(b);
    });
  }, [groupedProjects]);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const exportToCSV = () => {
    const headers = [
      "मन्त्रालय", "आयोजनाको विषय क्षेत्र", "कार्यालय", "आयोजनको नाम", "जिल्ला", 
      "PID", "लागत", "खर्च", "भौतिक प्रगति", "अवस्था", "प्रमाणीकरण"
    ];

    const rows = filteredProjects.map(p => [
      `"${p.ministry}"`, `"${p.sector}"`, `"${p.office}"`, `"${p.name.replace(/"/g, '""')}"`, 
      `"${p.district}"`, `"${p.pid}"`, p.totalCost, p.totalExpenditure, p.physicalProgress, 
      `"${p.status}"`, `"${p.verificationStatus}"`
    ]);

    const csvContent = [headers.join(','), ...rows.map(row => row.join(','))].join('\n');
    const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `project_report_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
      // Basic CSV parsing logic here (simplified for space)
      alert("फाइल छनौट भयो। यो फिचर डेमोको लागि मात्र हो।");
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsText(file);
  };

  return (
    <div className="w-full">
      <input type="file" accept=".csv" ref={fileInputRef} onChange={handleFileUpload} className="hidden" />

      {!hideActions && (
        <div className="p-6 border-b border-slate-100 bg-white sticky top-0 z-10 space-y-4">
          <div className="flex flex-col xl:flex-row gap-4 items-center justify-between">
            <div className="relative w-full xl:w-96">
              <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
              <input 
                type="text"
                placeholder="आयोजना, PID वा कार्यालय खोज्नुहोस्..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-4 py-2.5 rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-2 w-full xl:w-auto justify-end">
               {(userRole !== UserRole.VERIFIER && userRole !== UserRole.APPROVER) && onAdd && (
                  <button onClick={onAdd} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20">
                    <i className="fa-solid fa-plus"></i> {TRANSLATIONS.addProject}
                  </button>
               )}
               <button onClick={handleImportClick} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-bold hover:bg-slate-200 transition-all border border-slate-200">
                 <i className="fa-solid fa-file-import"></i> आयात
               </button>
               <button onClick={exportToCSV} className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 text-white text-sm font-bold hover:bg-slate-900 transition-all shadow-lg shadow-slate-200">
                 <i className="fa-solid fa-file-export"></i> निर्यात
               </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">मन्त्रालय:</span>
              <select 
                value={ministryFilter} 
                onChange={(e) => setMinistryFilter(e.target.value)}
                className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-emerald-500"
              >
                <option value="All">सबै मन्त्रालय</option>
                {KOSHI_MINISTRIES.map(m => (
                  <option key={m} value={m}>{m.replace('मन्त्रालय', '').trim()}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">क्षेत्र:</span>
              <select 
                value={sectorFilter} 
                onChange={(e) => setSectorFilter(e.target.value)}
                className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-emerald-500"
              >
                <option value="All">सबै क्षेत्र</option>
                {Object.values(ProjectSector).map(s => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">अवस्था:</span>
              <select 
                value={statusFilter} 
                onChange={(e) => setStatusFilter(e.target.value)}
                className="text-xs font-bold bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 outline-none focus:border-emerald-500"
              >
                <option value="All">सबै अवस्था</option>
                {Object.values(ProjectStatus).map(s => (
                  <option key={s} value={s}>{STATUS_MAP[s]}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-8 p-0 sm:p-2">
        {sortedMinistryNames.map((ministry) => (
          <div key={ministry} className="bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm animate-fadeIn">
            <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <i className="fa-solid fa-building-columns text-sm"></i>
                </div>
                <h3 className="font-bold text-slate-800 text-lg">{ministry}</h3>
              </div>
              <span className="bg-white px-3 py-1 rounded-full border border-slate-200 text-xs font-bold text-slate-500">
                {groupedProjects[ministry].length} आयोजनाहरू
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-white/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold border-b border-slate-50">
                    <th className="px-6 py-3">{TRANSLATIONS.projectName}</th>
                    <th className="px-6 py-3">{TRANSLATIONS.sector} / {TRANSLATIONS.office}</th>
                    <th className="px-6 py-3">{TRANSLATIONS.totalCost}</th>
                    <th className="px-6 py-3">{TRANSLATIONS.physicalProgress}</th>
                    <th className="px-6 py-3">{TRANSLATIONS.status}</th>
                    <th className="px-6 py-3">प्रमाणीकरण</th>
                    {!hideActions && <th className="px-6 py-3 text-right">{TRANSLATIONS.actions}</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {groupedProjects[ministry].map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <p className="font-bold text-slate-800 text-sm leading-tight">{p.name}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[9px] bg-slate-100 px-1.5 py-0.5 rounded font-mono text-slate-500 uppercase">{p.pid}</span>
                            <span className="text-[9px] text-slate-400">
                              <i className="fa-solid fa-location-dot mr-1"></i>{p.district}
                            </span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 w-fit px-2 py-0.5 rounded-md mb-0.5">{p.sector}</span>
                          <span className="text-[10px] text-slate-600 font-medium">{p.office}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <p className="font-bold text-slate-700 text-xs">रू. {(p.totalCost / 10000).toFixed(2)} करोड</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="w-20">
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-[10px] font-bold text-slate-500">{p.physicalProgress}%</span>
                          </div>
                          <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
                            <div className="bg-emerald-500 h-full transition-all duration-500" style={{ width: `${p.physicalProgress}%` }}></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${STATUS_COLORS[p.status]}`}>
                          {STATUS_MAP[p.status]}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold border ${VERIFICATION_COLORS[p.verificationStatus]}`}>
                          {VERIFICATION_STATUS_MAP[p.verificationStatus]}
                        </span>
                      </td>
                      {!hideActions && (
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {userRole === UserRole.VERIFIER && p.verificationStatus === VerificationStatus.PENDING && (
                              <button onClick={() => onStatusUpdate?.(p.id, VerificationStatus.VERIFIED)} className="px-3 py-1 bg-blue-600 text-white rounded-lg text-[10px] font-bold hover:bg-blue-700">
                                <i className="fa-solid fa-check-double mr-1"></i> {TRANSLATIONS.verify}
                              </button>
                            )}
                            {userRole === UserRole.APPROVER && p.verificationStatus !== VerificationStatus.APPROVED && (
                              <button onClick={() => onStatusUpdate?.(p.id, VerificationStatus.APPROVED)} className="px-3 py-1 bg-emerald-600 text-white rounded-lg text-[10px] font-bold hover:bg-emerald-700">
                                <i className="fa-solid fa-stamp mr-1"></i> {TRANSLATIONS.approve}
                              </button>
                            )}
                            {(userRole === UserRole.ADMIN || userRole === UserRole.APPROVER || userRole === UserRole.VERIFIER) && (
                              <button onClick={() => onEdit?.(p)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg">
                                <i className="fa-solid fa-pen-to-square"></i>
                              </button>
                            )}
                            {userRole === UserRole.ADMIN && (
                              <button onClick={() => onDelete?.(p.id)} className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg">
                                <i className="fa-solid fa-trash-can"></i>
                              </button>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectList;
