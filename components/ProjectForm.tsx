
import React, { useState, useEffect } from 'react';
import { Project, ProjectStatus, ProjectSector } from '../types';
import { TRANSLATIONS, NEPALI_DISTRICTS, KOSHI_MINISTRIES, STATUS_MAP } from '../constants';
import BSDatePicker from './BSDatePicker';

interface ProjectFormProps {
  project?: Project;
  onSave: (project: Omit<Project, 'id' | 'updatedAt'>) => void;
  onCancel: () => void;
}

// Utility to convert thousands to readable Nepali currency text
const formatToNepaliUnits = (thousands: number) => {
  if (thousands === 0) return 'रु. ०';
  const actualAmount = thousands * 1000;
  if (actualAmount >= 10000000) {
    return `रु. ${(actualAmount / 10000000).toFixed(2)} करोड`;
  } else if (actualAmount >= 100000) {
    return `रु. ${(actualAmount / 100000).toFixed(2)} लाख`;
  } else {
    return `रु. ${actualAmount.toLocaleString()}`;
  }
};

const ProjectForm: React.FC<ProjectFormProps> = ({ project, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    pid: '',
    ministry: "भौतिक पूर्वाधार विकास मन्त्रालय",
    sector: ProjectSector.ROAD,
    office: '',
    agreementDate: '',
    agreementDuration: '',
    contractDate: '',
    completionDateOriginal: '',
    completionDateExtended: '',
    totalCost: 0,
    contractAmount: 0,
    variationAmount: 0,
    currentFYAllocation: 0,
    totalExpenditure: 0,
    physicalProgress: 0,
    financialProgress: 0,
    district: NEPALI_DISTRICTS[0],
    status: ProjectStatus.IN_PROGRESS,
    description: ''
  });

  useEffect(() => {
    if (project) {
      setFormData({
        name: project.name,
        address: project.address,
        pid: project.pid,
        ministry: project.ministry,
        sector: project.sector,
        office: project.office,
        agreementDate: project.agreementDate,
        agreementDuration: project.agreementDuration,
        contractDate: project.contractDate,
        completionDateOriginal: project.completionDateOriginal,
        completionDateExtended: project.completionDateExtended,
        totalCost: project.totalCost,
        contractAmount: project.contractAmount,
        variationAmount: project.variationAmount,
        currentFYAllocation: project.currentFYAllocation,
        totalExpenditure: project.totalExpenditure,
        physicalProgress: project.physicalProgress,
        financialProgress: project.financialProgress,
        district: project.district,
        status: project.status,
        description: project.description || ''
      });
    }
  }, [project]);

  // Auto-calculate financial progress when cost or expenditure changes
  useEffect(() => {
    if (formData.totalCost > 0) {
      const progress = Math.min(100, Math.round((formData.totalExpenditure / formData.totalCost) * 100));
      setFormData(prev => ({ ...prev, financialProgress: progress }));
    } else {
      setFormData(prev => ({ ...prev, financialProgress: 0 }));
    }
  }, [formData.totalCost, formData.totalExpenditure]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'number' ? parseFloat(value) || 0 : value
    }));
  };

  const handleDateChange = (name: string, date: string) => {
    setFormData(prev => ({ ...prev, [name]: date }));
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-10 rounded-3xl shadow-xl border border-slate-100 space-y-8 max-w-6xl mx-auto animate-fadeIn mb-20">
      <div className="flex justify-between items-center border-b border-slate-100 pb-6">
        <div>
          <h2 className="text-3xl font-extrabold text-slate-900 leading-tight">
            {project ? TRANSLATIONS.editProject : TRANSLATIONS.addProject}
          </h2>
          <p className="text-slate-500 mt-1">सबै रकम हजारमा (In Thousands) र मिति वि.सं. मा भर्नुहोस्।</p>
        </div>
        <button type="button" onClick={onCancel} className="p-2 rounded-full hover:bg-slate-50 text-slate-400 hover:text-slate-600 transition-all">
          <i className="fa-solid fa-xmark text-2xl"></i>
        </button>
      </div>

      <div className="space-y-8">
        <section>
          <h3 className="text-lg font-bold text-emerald-700 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-info-circle"></i> सामान्य जानकारी
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.ministry}*</label>
              <select 
                required 
                name="ministry" 
                value={formData.ministry} 
                onChange={handleChange} 
                className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 bg-white"
              >
                <option value="भौतिक पूर्वाधार विकास मन्त्रालय">भौतिक पूर्वाधार विकास मन्त्रालय</option>
                {KOSHI_MINISTRIES.filter(m => m !== "भौतिक पूर्वाधार विकास मन्त्रालय").map(m => <option key={m} value={m}>{m}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.sector}*</label>
              <select name="sector" value={formData.sector} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white">
                {Object.values(ProjectSector).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.office}*</label>
              <input required name="office" value={formData.office} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20" placeholder="कार्यालयको नाम" />
            </div>
            <div className="space-y-1 md:col-span-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.projectName}*</label>
              <input required name="name" value={formData.name} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20" placeholder="आयोजनाको पुरा नाम" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.projectID}*</label>
              <input required name="pid" value={formData.pid} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20" placeholder="उदा: PID-81-001" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.projectAddress}</label>
              <input name="address" value={formData.address} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20" placeholder="ठेगाना" />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.district}*</label>
              <select name="district" value={formData.district} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white">
                {NEPALI_DISTRICTS.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.status}*</label>
              <select name="status" value={formData.status} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 bg-white">
                {Object.entries(ProjectStatus).map(([key, value]) => (
                  <option key={key} value={value}>{STATUS_MAP[value as string] || value}</option>
                ))}
              </select>
            </div>
          </div>
        </section>

        <section>
          <h3 className="text-lg font-bold text-blue-700 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-calendar-days"></i> समय र अवधि विवरण (विक्रम संम्बत)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <BSDatePicker 
              label={TRANSLATIONS.agreementDate}
              value={formData.agreementDate}
              onChange={(date) => handleDateChange('agreementDate', date)}
            />
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.agreementDuration}</label>
              <input name="agreementDuration" value={formData.agreementDuration} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20" placeholder="उदा: ३ बर्ष" />
            </div>
            <BSDatePicker 
              label={TRANSLATIONS.contractDate}
              value={formData.contractDate}
              onChange={(date) => handleDateChange('contractDate', date)}
            />
            <BSDatePicker 
              label={TRANSLATIONS.completionDateOriginal}
              value={formData.completionDateOriginal}
              onChange={(date) => handleDateChange('completionDateOriginal', date)}
            />
            <BSDatePicker 
              label={TRANSLATIONS.completionDateExtended}
              value={formData.completionDateExtended}
              onChange={(date) => handleDateChange('completionDateExtended', date)}
            />
          </div>
        </section>

        <section className="bg-amber-50/30 p-6 rounded-3xl border border-amber-100">
          <h3 className="text-lg font-bold text-amber-700 mb-4 flex items-center gap-2">
            <i className="fa-solid fa-coins"></i> वित्तीय र प्रगति विवरण <span className="text-xs font-normal text-amber-600 bg-amber-100 px-2 py-0.5 rounded-full">(रु. हजारमा भर्नुहोस्)</span>
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.totalCost}*</label>
              <div className="relative group">
                <input type="number" name="totalCost" value={formData.totalCost || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500/20 font-bold" placeholder="0" />
                <p className="text-[10px] mt-1 text-emerald-600 font-bold px-1 transition-all group-focus-within:scale-105 origin-left">
                  {formatToNepaliUnits(formData.totalCost)}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.contractAmount}</label>
              <div className="relative">
                <input type="number" name="contractAmount" value={formData.contractAmount || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500/20" placeholder="0" />
                <p className="text-[10px] mt-1 text-slate-500 font-medium px-1">
                  {formatToNepaliUnits(formData.contractAmount)}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.variationAmount}</label>
              <div className="relative">
                <input type="number" name="variationAmount" value={formData.variationAmount || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500/20" placeholder="0" />
                <p className="text-[10px] mt-1 text-slate-500 font-medium px-1">
                  {formatToNepaliUnits(formData.variationAmount)}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.currentFYAllocation}</label>
              <div className="relative">
                <input type="number" name="currentFYAllocation" value={formData.currentFYAllocation || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500/20" placeholder="0" />
                <p className="text-[10px] mt-1 text-slate-500 font-medium px-1">
                  {formatToNepaliUnits(formData.currentFYAllocation)}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.totalExpenditure}</label>
              <div className="relative">
                <input type="number" name="totalExpenditure" value={formData.totalExpenditure || ''} onChange={handleChange} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-amber-500/20" placeholder="0" />
                <p className="text-[10px] mt-1 text-blue-600 font-bold px-1">
                  {formatToNepaliUnits(formData.totalExpenditure)}
                </p>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.financialProgress} (%)</label>
              <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-200 h-[46px]">
                <div className="flex-1 bg-slate-100 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full transition-all duration-500" style={{ width: `${formData.financialProgress}%` }}></div>
                </div>
                <span className="w-12 text-right font-bold text-blue-600 text-sm">{formData.financialProgress}%</span>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">{TRANSLATIONS.physicalProgress} (%)</label>
              <div className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-slate-200">
                <input type="range" min="0" max="100" name="physicalProgress" value={formData.physicalProgress} onChange={handleChange} className="flex-1 accent-emerald-600" />
                <span className="w-10 text-right font-bold text-emerald-600 text-sm">{formData.physicalProgress}%</span>
              </div>
            </div>
          </div>
        </section>

        <section>
          <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">थप विवरण (Description)</label>
          <textarea name="description" value={formData.description} onChange={handleChange} rows={3} className="w-full px-4 py-2.5 rounded-xl border border-slate-200 focus:ring-2 focus:ring-slate-500/20 mt-1" placeholder="अन्य कुनै महत्वपूर्ण जानकारी भए यहाँ उल्लेख गर्नुहोस्..." />
        </section>
      </div>

      <div className="flex justify-end gap-4 pt-8 border-t border-slate-100">
        <button type="button" onClick={onCancel} className="px-6 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-all uppercase text-sm tracking-widest">
          {TRANSLATIONS.cancel}
        </button>
        <button type="submit" className="px-10 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 shadow-xl shadow-emerald-600/30 transition-all uppercase text-sm tracking-widest flex items-center gap-2">
          <i className="fa-solid fa-save"></i> {TRANSLATIONS.save}
        </button>
      </div>
    </form>
  );
};

export default ProjectForm;
