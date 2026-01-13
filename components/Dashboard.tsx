
import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend, LineChart, Line, AreaChart, Area
} from 'recharts';
import { Project, ProjectStatus, ProjectSector } from '../types';
import { TRANSLATIONS, KOSHI_MINISTRIES, STATUS_MAP, NEPALI_DISTRICTS } from '../constants';

interface DashboardProps {
  projects: Project[];
}

const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444', '#8b5cf6', '#64748b', '#ec4899'];

const Dashboard: React.FC<DashboardProps> = ({ projects }) => {
  // Aggregate stats
  const totalBudget = projects.reduce((acc, p) => acc + p.totalCost, 0);
  const totalSpent = projects.reduce((acc, p) => acc + p.totalExpenditure, 0);
  const totalAllocation = projects.reduce((acc, p) => acc + p.currentFYAllocation, 0);
  const totalProjects = projects.length;
  const completedProjects = projects.filter(p => p.status === ProjectStatus.COMPLETED).length;
  
  const avgPhysicalProgress = projects.length > 0 
    ? projects.reduce((acc, p) => acc + p.physicalProgress, 0) / projects.length 
    : 0;

  const avgFinancialProgress = projects.length > 0 
    ? projects.reduce((acc, p) => acc + p.financialProgress, 0) / projects.length 
    : 0;

  // Status Distribution Data
  const statusData = Object.values(ProjectStatus).map(status => ({
    name: STATUS_MAP[status] || status,
    value: projects.filter(p => p.status === status).length
  })).filter(d => d.value > 0);

  // Sector-wise Data
  const sectorData = Object.values(ProjectSector).map(sector => ({
    name: sector,
    count: projects.filter(p => p.sector === sector).length,
    budget: projects.filter(p => p.sector === sector).reduce((acc, p) => acc + p.totalCost, 0)
  })).filter(d => d.count > 0);

  // District-wise Data
  const districtData = NEPALI_DISTRICTS.map(dist => ({
    name: dist,
    count: projects.filter(p => p.district.toLowerCase() === dist.toLowerCase()).length,
    budget: projects.filter(p => p.district.toLowerCase() === dist.toLowerCase()).reduce((acc, p) => acc + p.totalCost, 0)
  })).filter(d => d.count > 0).sort((a, b) => b.budget - a.budget);

  // Ministry-wise Status Count
  const ministryStatusData = KOSHI_MINISTRIES.map(m => {
    const ministryProjects = projects.filter(p => p.ministry === m);
    return {
      name: m.replace('मन्त्रालय', '').replace('को कार्यालय', '').trim(),
      fullName: m,
      completed: ministryProjects.filter(p => p.status === ProjectStatus.COMPLETED).length,
      inProgress: ministryProjects.filter(p => p.status === ProjectStatus.IN_PROGRESS).length,
      procurement: ministryProjects.filter(p => p.status === ProjectStatus.PROCUREMENT).length,
      total: ministryProjects.length,
      budget: ministryProjects.reduce((acc, p) => acc + p.totalCost, 0)
    };
  }).filter(m => m.total > 0);

  return (
    <div className="space-y-8 animate-fadeIn pb-20">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <i className="fa-solid fa-calculator text-xl"></i>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">कुल लागत</span>
          </div>
          <h3 className="text-2xl font-black text-slate-800">रू. {(totalBudget / 10000).toFixed(2)} करोड</h3>
          <p className="text-xs text-slate-400 mt-1">जम्मा {totalProjects} आयोजनाहरू</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">
              <i className="fa-solid fa-hand-holding-dollar text-xl"></i>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">हालसम्मको खर्च</span>
          </div>
          <h3 className="text-2xl font-black text-blue-600">रू. {(totalSpent / 10000).toFixed(2)} करोड</h3>
          <p className="text-xs text-slate-400 mt-1">कुल बजेटको {((totalSpent / totalBudget) * 100 || 0).toFixed(1)}% खर्च</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center">
              <i className="fa-solid fa-calendar-check text-xl"></i>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">चालु आ.व. विनियोजन</span>
          </div>
          <h3 className="text-2xl font-black text-amber-600">रू. {(totalAllocation / 10000).toFixed(2)} करोड</h3>
          <p className="text-xs text-slate-400 mt-1">बजेट उपयोगिताको लक्ष्य</p>
        </div>

        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-start mb-4">
            <div className="w-12 h-12 rounded-2xl bg-purple-50 text-purple-600 flex items-center justify-center">
              <i className="fa-solid fa-chart-line text-xl"></i>
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">समग्र प्रगति</span>
          </div>
          <h3 className="text-2xl font-black text-purple-600">{avgPhysicalProgress.toFixed(1)}%</h3>
          <p className="text-xs text-slate-400 mt-1">{completedProjects} आयोजना सम्पन्न</p>
        </div>
      </div>

      {/* Main Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* District Breakdown */}
        <div className="lg:col-span-2 bg-white p-6 rounded-3xl shadow-sm border border-slate-100 min-h-[400px]">
          <h4 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
            <i className="fa-solid fa-map-location-dot text-emerald-600"></i>
            जिल्लागत आयोजना र बजेट विवरण
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={districtData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" fontSize={12} tick={{ fill: '#64748b' }} />
                <YAxis fontSize={12} tick={{ fill: '#64748b' }} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                  formatter={(value: any) => [`रू. ${value.toLocaleString()} हजार`, 'बजेट']}
                />
                <Bar dataKey="budget" name="बजेट" fill="#10b981" radius={[6, 6, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Sector Distribution */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col">
          <h4 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
            <i className="fa-solid fa-pie-chart text-blue-600"></i>
            विषय क्षेत्रगत आयोजना (Sector)
          </h4>
          <div className="flex-1 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={sectorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={8}
                  dataKey="count"
                >
                  {sectorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                   contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-slate-50 space-y-2">
            {sectorData.map((s, i) => (
              <div key={i} className="flex justify-between items-center text-sm">
                <span className="text-slate-500 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }}></span>
                  {s.name}
                </span>
                <span className="font-bold text-slate-700">{s.count} आयोजना</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Ministry and Detailed Progress */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
         {/* Ministry Summary */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <h4 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
            <i className="fa-solid fa-building-columns text-emerald-600"></i>
            मन्त्रालयगत कार्यसम्पादन विवरण
          </h4>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-slate-400 font-bold border-b border-slate-100">
                  <th className="text-left py-3">मन्त्रालय</th>
                  <th className="text-center py-3">आयोजना</th>
                  <th className="text-right py-3">बजेट (करोड)</th>
                  <th className="text-right py-3">अवस्था</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {ministryStatusData.map((m, i) => (
                  <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                    <td className="py-4 pr-2">
                      <p className="font-bold text-slate-700">{m.name}</p>
                    </td>
                    <td className="py-4 text-center font-bold text-slate-500">{m.total}</td>
                    <td className="py-4 text-right font-bold text-emerald-600">{(m.budget / 10000).toFixed(2)}</td>
                    <td className="py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                         <div className="w-2 h-2 rounded-full bg-emerald-500" title="Completed"></div>
                         <span className="text-[10px] font-bold text-slate-400">{m.completed}</span>
                         <div className="w-2 h-2 rounded-full bg-blue-500 ml-1" title="In Progress"></div>
                         <span className="text-[10px] font-bold text-slate-400">{m.inProgress}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Financial vs Physical Progress Comparison */}
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-[450px]">
           <h4 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
            <i className="fa-solid fa-scale-balanced text-amber-600"></i>
            भौतिक बनाम वित्तीय प्रगति तुलना
          </h4>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={projects.slice(0, 15)} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorPhys" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorFin" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="pid" fontSize={10} tick={{ fill: '#94a3b8' }} />
                <YAxis fontSize={10} unit="%" />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                />
                <Legend verticalAlign="top" height={36} />
                <Area type="monotone" dataKey="physicalProgress" name="भौतिक प्रगति" stroke="#10b981" fillOpacity={1} fill="url(#colorPhys)" strokeWidth={3} />
                <Area type="monotone" dataKey="financialProgress" name="वित्तीय प्रगति" stroke="#3b82f6" fillOpacity={1} fill="url(#colorFin)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 p-4 bg-amber-50 rounded-2xl border border-amber-100 flex items-start gap-3">
             <i className="fa-solid fa-circle-info text-amber-500 mt-1"></i>
             <p className="text-xs text-amber-800 leading-relaxed font-medium">
               यस ग्राफले आयोजनाको काम (Physical) र खर्च (Financial) को सन्तुलन देखाउँछ। खर्च धेरै र काम कम भएका आयोजनाहरूमा विशेष ध्यान दिनुपर्ने हुन्छ।
             </p>
          </div>
        </div>
      </div>

      {/* Top 5 High Budget Projects */}
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h4 className="font-bold text-slate-800 text-lg mb-6 flex items-center gap-2">
            <i className="fa-solid fa-award text-amber-500"></i>
            उच्च बजेट भएका ५ आयोजनाहरू
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
           {projects.sort((a, b) => b.totalCost - a.totalCost).slice(0, 5).map((p, i) => (
             <div key={i} className="p-4 rounded-2xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                <span className="text-[9px] font-bold text-slate-400 group-hover:text-emerald-600 transition-colors uppercase font-mono">{p.pid}</span>
                <p className="font-bold text-slate-800 text-xs mt-1 line-clamp-2 min-h-[2.5rem]">{p.name}</p>
                <div className="mt-4 flex justify-between items-end">
                   <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">लागत</p>
                      <p className="text-sm font-black text-slate-700">रू. {(p.totalCost / 10000).toFixed(2)} क.</p>
                   </div>
                   <div className="text-right">
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">प्रगति</p>
                      <p className="text-sm font-black text-emerald-600">{p.physicalProgress}%</p>
                   </div>
                </div>
                <div className="mt-3 w-full bg-slate-200 h-1 rounded-full overflow-hidden">
                   <div className="bg-emerald-500 h-full" style={{ width: `${p.physicalProgress}%` }}></div>
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
