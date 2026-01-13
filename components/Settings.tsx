
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { TRANSLATIONS } from '../constants';

interface SettingsProps {
  currentUser: User;
  users: User[];
  onAddUser: (user: Omit<User, 'id'>) => void;
  onUpdateUser: (id: string, updates: Partial<User>) => void;
  onDeleteUser: (id: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ currentUser, users, onAddUser, onUpdateUser, onDeleteUser }) => {
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [editingUserId, setEditingUserId] = useState<string | null>(null);
  const [formData, setFormData] = useState({ username: '', role: UserRole.DATA_ENTRY });

  const handleOpenAdd = () => {
    setFormData({ username: '', role: UserRole.DATA_ENTRY });
    setIsAddingUser(true);
    setEditingUserId(null);
  };

  const handleOpenEdit = (user: User) => {
    setFormData({ username: user.username, role: user.role });
    setEditingUserId(user.id);
    setIsAddingUser(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingUserId) {
      onUpdateUser(editingUserId, formData);
    } else {
      onAddUser(formData);
    }
    setIsAddingUser(false);
  };

  const getRoleLabel = (role: UserRole) => {
    switch(role) {
      case UserRole.ADMIN: return TRANSLATIONS.admin;
      case UserRole.APPROVER: return TRANSLATIONS.approver;
      case UserRole.VERIFIER: return TRANSLATIONS.verifier;
      case UserRole.DATA_ENTRY: return TRANSLATIONS.dataEntry;
      default: return role;
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-fadeIn pb-20">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-black text-slate-800">प्रणाली सेटिङ्हरू</h2>
          <p className="text-slate-500">प्रयोगकर्ता र प्रणाली प्राथमिकताहरू व्यवस्थापन गर्नुहोस्।</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1 space-y-2">
          <button className="w-full text-left px-5 py-3 rounded-2xl bg-emerald-600 text-white font-bold text-sm flex items-center gap-3 shadow-lg shadow-emerald-600/20">
            <i className="fa-solid fa-users-gear"></i> {TRANSLATIONS.userManagement}
          </button>
        </div>

        <div className="lg:col-span-3 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <h3 className="font-bold text-slate-800 text-lg flex items-center gap-2">
                <i className="fa-solid fa-user-group text-emerald-600"></i> सक्रिय प्रयोगकर्ताहरू
              </h3>
              <button 
                onClick={handleOpenAdd}
                className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-900 transition-all flex items-center gap-2 shadow-lg shadow-slate-200"
              >
                <i className="fa-solid fa-plus"></i> नयाँ प्रयोगकर्ता
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 text-slate-400 text-[10px] uppercase tracking-widest font-bold border-b border-slate-100">
                    <th className="px-6 py-4">प्रयोगकर्ता</th>
                    <th className="px-6 py-4">भूमिका (Role)</th>
                    <th className="px-6 py-4 text-right">कार्य</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {users.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50/30 transition-colors group">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold border-2 ${u.id === currentUser.id ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-slate-100 text-slate-500 border-slate-50'}`}>
                            {u.username.charAt(0).toUpperCase()}
                          </div>
                          <p className="font-bold text-slate-800 text-sm">{u.username}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded-lg text-[10px] font-bold bg-blue-50 text-blue-600 border border-blue-100">
                          {getRoleLabel(u.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1 opacity-0 group-hover:opacity-100 transition-all">
                          <button onClick={() => handleOpenEdit(u)} className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg">
                            <i className="fa-solid fa-pen-to-square"></i>
                          </button>
                          {u.id !== currentUser.id && (
                            <button onClick={() => onDeleteUser(u.id)} className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                              <i className="fa-solid fa-trash-can"></i>
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      {isAddingUser && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-[2rem] shadow-2xl p-8 max-w-md w-full border border-slate-100 animate-scaleIn">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-black text-slate-800">
                {editingUserId ? 'प्रयोगकर्ता सम्पादन' : 'नयाँ प्रयोगकर्ता थप्नुहोस्'}
              </h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">प्रयोगकर्ता नाम</label>
                <input 
                  required
                  type="text" 
                  value={formData.username}
                  onChange={(e) => setFormData({...formData, username: e.target.value})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none"
                  placeholder="उदा: ram_bahadur"
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">भूमिका (Role)</label>
                <select 
                  value={formData.role}
                  onChange={(e) => setFormData({...formData, role: e.target.value as UserRole})}
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500/20 outline-none bg-white"
                >
                  <option value={UserRole.DATA_ENTRY}>{TRANSLATIONS.dataEntry}</option>
                  <option value={UserRole.VERIFIER}>{TRANSLATIONS.verifier}</option>
                  <option value={UserRole.APPROVER}>{TRANSLATIONS.approver}</option>
                  <option value={UserRole.ADMIN}>{TRANSLATIONS.admin}</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button type="button" onClick={() => setIsAddingUser(false)} className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 text-sm">रद्द</button>
                <button type="submit" className="flex-1 px-4 py-3 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 text-sm shadow-lg shadow-emerald-600/20">सुरक्षित</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;
