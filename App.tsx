
import React, { useState } from 'react';
import { Project, User, UserRole, ProjectStatus, ProjectSector, VerificationStatus } from './types';
import { TRANSLATIONS } from './constants';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import ProjectForm from './components/ProjectForm';
import GeminiInsights from './components/GeminiInsights';
import QuickUpdatePanel from './components/QuickUpdatePanel';
import Settings from './components/Settings';

const INITIAL_PROJECTS: Project[] = [
  {
    id: 'p1',
    ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय",
    sector: ProjectSector.IRRIGATION,
    office: "उदयपुर",
    name: "बसाह डिप ट्युबवेल सिंचाई उप-आयोजना चौदण्डी न.पा.३४ (२२० हेक्टर)",
    district: "Udayapur",
    agreementDate: "2079/12/29",
    agreementDuration: "नखुलेको",
    contractDate: "",
    completionDateOriginal: "2083-03-20",
    completionDateExtended: "",
    totalCost: 76081,
    contractAmount: 52262150,
    variationAmount: 0,
    currentFYAllocation: 13500,
    totalExpenditure: 0,
    physicalProgress: 70,
    pid: "PID-81-001",
    address: "चौदण्डी न.पा.३४",
    status: ProjectStatus.IN_PROGRESS,
    verificationStatus: VerificationStatus.PENDING,
    financialProgress: 0,
    updatedAt: new Date().toISOString()
  },
  // ... adding verification status to other projects conceptually
].concat(
  // Map standard fields to original projects array if they were missing verificationStatus
  [
    { id: 'p2', name: "बाहुनडाँगी डिप ट्यूबवेल सिं. आयोजना मेची न.पा. झापा", district: "Jhapa", totalCost: 108437, physicalProgress: 90, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-002", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "झापा", address: "मेची न.पा.", agreementDate: "2079/12/29", agreementDuration: "नखुलेको", contractDate: "", completionDateOriginal: "2083-03-20", completionDateExtended: "", contractAmount: 6550405, variationAmount: 0, currentFYAllocation: 3000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p3', name: "सुकेनिन्दा खोला सिंचाइ योजना रोङ गा.पा.-5 इलाम", district: "Ilam", totalCost: 52046, physicalProgress: 81, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-003", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ईलाम", address: "रोङ गा.पा.-5", agreementDate: "2079/06/12", agreementDuration: "2081/82", contractDate: "2079-06-13", completionDateOriginal: "", completionDateExtended: "", contractAmount: 42920437, variationAmount: 0, currentFYAllocation: 3000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p4', name: "सुपारे खोला ओख्रेनी भिक्षगाउ सि.यो.चम्पादेवी-९ ओखलढुङ्गा", district: "Okhaldhunga", totalCost: 40345, physicalProgress: 50, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-004", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ओखलढुङ्गा", address: "चम्पादेवी-९", agreementDate: "", agreementDuration: "", contractDate: "2080-12-04", completionDateOriginal: "2081-12-04", completionDateExtended: "", contractAmount: 11641451, variationAmount: 0, currentFYAllocation: 3000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p5', name: "पत्ताले खोला मुहान गरी देविटार जाने कुलो मर्मत चम्पादेवी 7 ओखलढुङ्गा", district: "Okhaldhunga", totalCost: 18376, physicalProgress: 95, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-005", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ओखलढुङ्गा", address: "चम्पादेवी 7", agreementDate: "2079/12/29", agreementDuration: "नखुलेको", contractDate: "2081-12-05", completionDateOriginal: "2082-12-05", completionDateExtended: "", contractAmount: 6934247, variationAmount: 0, currentFYAllocation: 1500, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p6', name: "झगरे पुछार सेरावेसी (बगैचा) सिंचाइ योजना लिखु ३ ओखलढुंगा", district: "Okhaldhunga", totalCost: 42024, physicalProgress: 100, status: ProjectStatus.COMPLETED, pid: "PID-81-006", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ओखलढुङ्गा", address: "लिखु ३", agreementDate: "2079/12/29", agreementDuration: "नखुलेको", contractDate: "2080-12-20", completionDateOriginal: "2081-12-20", completionDateExtended: "", contractAmount: 42024000, variationAmount: 0, currentFYAllocation: 1000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p7', name: "सेलेले खोला कुलो निर्माण तथा सिचाइ खिजिदेम्बा गा.पा. २ ओखलढुङगा", district: "Okhaldhunga", totalCost: 32616, physicalProgress: 75, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-007", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ओखलढुङ्गा", address: "खिजिदेम्बा-२", agreementDate: "2079/12/29", agreementDuration: "नखुलेको", contractDate: "2080-12-04", completionDateOriginal: "2081-12-04", completionDateExtended: "", contractAmount: 32616979, variationAmount: 0, currentFYAllocation: 1000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p8', name: "पिंगुवाखोला सिरिसेखोला पञ्चमी डाँडा सिंचाइ योजना लालिगुराँस न.पा.-89 तेह्रथुम", district: "Terhathum", totalCost: 99974, physicalProgress: 85, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-008", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "तेह्रथुम", address: "लालिगुराँस न.पा.", agreementDate: "2079/06/12", agreementDuration: "2082/07/09", contractDate: "2079-11-18", completionDateOriginal: "2082-07-09", completionDateExtended: "", contractAmount: 65051000, variationAmount: 0, currentFYAllocation: 7500, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p9', name: "बोक्रे लिफ्ट सिंचाई योजना छातेढुङ्गा तेह्रथुम", district: "Terhathum", totalCost: 56521, physicalProgress: 95, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-009", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "तेेह्रथुम", address: "छातेढुङ्गा", agreementDate: "2079/12/29", agreementDuration: "नखुलेको", contractDate: "2080-03-22", completionDateOriginal: "2082-07-28", completionDateExtended: "", contractAmount: 33077000, variationAmount: 0, currentFYAllocation: 2500, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p10', name: "सर्दु नदी तटबन्धन तथा कोरिडर सडक निर्माण धरान सुनसरी", district: "Sunsari", totalCost: 250400, physicalProgress: 45, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-010", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "सुनसरी", address: "धरान", agreementDate: "2077/1/24", agreementDuration: "", contractDate: "2078-05-25", completionDateOriginal: "2080-05-25", completionDateExtended: "", contractAmount: 12104459700, variationAmount: 0, currentFYAllocation: 19000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p11', name: "पूरान तिन चौतारे झरना सि.योजना महालक्ष्मी -२ धनकुटा", district: "Dhankuta", totalCost: 34741, physicalProgress: 0, status: ProjectStatus.PROCUREMENT, pid: "PID-81-011", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "धनकुटा", address: "महालक्ष्मी-२", agreementDate: "081/082", agreementDuration: "", contractDate: "", completionDateOriginal: "", completionDateExtended: "", contractAmount: 0, variationAmount: 0, currentFYAllocation: 8000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p12', name: "लेगुवा खोला खाडेप सिंचाई योजना महालक्ष्मी न पा-३४ धनकुटा", district: "Dhankuta", totalCost: 85231, physicalProgress: 20, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-012", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "धनकुटा", address: "महालक्ष्मी-३४", agreementDate: "081/082", agreementDuration: "", contractDate: "2082-01-12", completionDateOriginal: "2084-01-12", completionDateExtended: "", contractAmount: 43695648, variationAmount: 0, currentFYAllocation: 20000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p13', name: "भट्ट कुलो सिंचाइ आयोजना फिदिम ५ पाँचथर", district: "Panchthar", totalCost: 29365, physicalProgress: 0, status: ProjectStatus.PROCUREMENT, pid: "PID-81-013", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "पाँचथर", address: "फिदिम ५", agreementDate: "081/082", agreementDuration: "", contractDate: "", completionDateOriginal: "", completionDateExtended: "", contractAmount: 0, variationAmount: 0, currentFYAllocation: 7000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p14', name: "देउराली सि.यो. सभापोखरी- १ संखुवासभा", district: "Sankhuwasabha", totalCost: 29673, physicalProgress: 20, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-014", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "सुंखुवासभा", address: "सभापोखरी-१", agreementDate: "081/082", agreementDuration: "", contractDate: "2082-01-22", completionDateOriginal: "2084-01-21", completionDateExtended: "", contractAmount: 18137130, variationAmount: 0, currentFYAllocation: 7000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p15', name: "भुस्ने अन्नपुर्ण सिंचाइ योजना त्रिनपा १३ उदयपुर", district: "Udayapur", totalCost: 77139, physicalProgress: 20, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-015", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "उदयपुर", address: "त्रिनपा १३", agreementDate: "081/082", agreementDuration: "", contractDate: "2082-03-17", completionDateOriginal: "2084-03-17", completionDateExtended: "", contractAmount: 4275343553, variationAmount: 0, currentFYAllocation: 15700, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p16', name: "लेटाङ्ग कमलपुर बेलडाङ्गी सिंचाई आयोजना लेटाङ्ग", district: "Morang", totalCost: 64691, physicalProgress: 0, status: ProjectStatus.PROCUREMENT, pid: "PID-81-016", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "मोरङ्ग", address: "लेटाङ्ग", agreementDate: "081/082", agreementDuration: "", contractDate: "", completionDateOriginal: "", completionDateExtended: "", contractAmount: 0, variationAmount: 0, currentFYAllocation: 15000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p17', name: "मौलीवारी बक्राहा सि.यो. पथरी शनिश्चरे ५ मोरङ्ग", district: "Morang", totalCost: 68057, physicalProgress: 0, status: ProjectStatus.PROCUREMENT, pid: "PID-81-017", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "मोरङ्ग", address: "पथरी शनिश्चरे ५", agreementDate: "081/082", agreementDuration: "", contractDate: "", completionDateOriginal: "", completionDateExtended: "", contractAmount: 0, variationAmount: 0, currentFYAllocation: 16000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p18', name: "बुन्धाक तुम्बे नेरा सिंचाइ योजना मैवाखोला 3 ताप्लेजुङ्ग", district: "Taplejung", totalCost: 61070, physicalProgress: 0, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-018", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ताप्लेजुङ्ग", address: "मैवाखोला-३", agreementDate: "", agreementDuration: "", contractDate: "2082-06-02", completionDateOriginal: "2084-06-26", completionDateExtended: "", contractAmount: 30200602, variationAmount: 0, currentFYAllocation: 14000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p19', name: "चुवा खोला गाई तार्ने मुहान भइ पालिका आसपास हुँदै पंचमी कोलचौर सिंचाई आयोजना आठराई त्रिवेणी 3 ताप्लेजुङ्ग", district: "Taplejung", totalCost: 62099, physicalProgress: 10, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-019", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "ताप्लेजुङ्ग", address: "आठराई त्रिवेणी ३", agreementDate: "", agreementDuration: "", contractDate: "2082-06-02", completionDateOriginal: "2084-06-26", completionDateExtended: "", contractAmount: 29183146, variationAmount: 0, currentFYAllocation: 14000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p20', name: "अन्धेरी खोला सिमलबोटे सिसुवा सिंचाइ आयोजना हिलिहाङ्ग गा.पा. 3 र 4", district: "Panchthar", totalCost: 51829, physicalProgress: 0, status: ProjectStatus.PROCUREMENT, pid: "PID-81-020", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "पाँचथर", address: "हिलिहाङ्ग गा.पा.", agreementDate: "081/082", agreementDuration: "", contractDate: "", completionDateOriginal: "", completionDateExtended: "", contractAmount: 0, variationAmount: 0, currentFYAllocation: 12000, totalExpenditure: 0, financialProgress: 0 },
    { id: 'p21', name: "डल्ले खोला टारी कुसुन्खा सिंचाई योजना दिरुम न.पा. १४", district: "Khotang", totalCost: 56186, physicalProgress: 0, status: ProjectStatus.IN_PROGRESS, pid: "PID-81-021", ministry: "खानेपानी सिँचाइ तथा ऊर्जा मन्त्रालय", sector: ProjectSector.IRRIGATION, office: "खोटाङ्ग", address: "दिरुम न.पा. १४", agreementDate: "081/082", agreementDuration: "", contractDate: "2082-08-03", completionDateOriginal: "2084-08-02", completionDateExtended: "", contractAmount: 31690878, variationAmount: 0, currentFYAllocation: 13000, totalExpenditure: 0, financialProgress: 0 },
  ].map(p => ({
    ...p,
    verificationStatus: VerificationStatus.PENDING,
    updatedAt: new Date().toISOString()
  }))
);

const INITIAL_USERS: User[] = [
  { id: '1', username: 'Admin_User', role: UserRole.ADMIN },
  { id: '2', username: 'Approver_User', role: UserRole.APPROVER },
  { id: '3', username: 'Verifier_User', role: UserRole.VERIFIER },
  { id: '4', username: 'Data_Entry_User', role: UserRole.DATA_ENTRY }
];

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);
  const [currentUser, setCurrentUser] = useState<User>(INITIAL_USERS[0]);
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [view, setView] = useState<'dashboard' | 'list' | 'form' | 'insights' | 'quick-update' | 'settings'>('dashboard');
  const [editingProject, setEditingProject] = useState<Project | undefined>(undefined);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const handleSaveProject = (projectData: Omit<Project, 'id' | 'updatedAt'>) => {
    if (editingProject) {
      setProjects(prev => prev.map(p => p.id === editingProject.id ? { 
        ...p, 
        ...projectData, 
        updatedAt: new Date().toISOString() 
      } : p));
    } else {
      const newProject: Project = {
        ...projectData,
        id: Math.random().toString(36).substr(2, 9),
        updatedAt: new Date().toISOString()
      };
      setProjects(prev => [...prev, newProject]);
    }
    setView('list');
    setEditingProject(undefined);
  };

  const handleQuickUpdate = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev => prev.map(p => p.id === projectId ? {
        ...p,
        ...updates,
        updatedAt: new Date().toISOString()
    } : p));
  };

  const handleStatusUpdate = (projectId: string, vStatus: VerificationStatus) => {
    setProjects(prev => prev.map(p => p.id === projectId ? {
      ...p,
      verificationStatus: vStatus,
      updatedAt: new Date().toISOString()
    } : p));
  };

  const handleImportProjects = (newProjects: Project[]) => {
    setProjects(prev => [...prev, ...newProjects]);
  };

  const handleDeleteProject = (id: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
  };

  const handleEditClick = (project: Project) => {
    setEditingProject(project);
    setView('form');
  };

  const handleAddClick = () => {
    setEditingProject(undefined);
    setView('form');
  };

  const handleAddUser = (userData: Omit<User, 'id'>) => {
    const newUser: User = {
      ...userData,
      id: Math.random().toString(36).substr(2, 9)
    };
    setUsers(prev => [...prev, newUser]);
  };

  const handleUpdateUser = (id: string, updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === id ? { ...u, ...updates } : u));
    if (currentUser.id === id) {
      setCurrentUser(prev => ({ ...prev, ...updates }));
    }
  };

  const handleDeleteUser = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  return (
    <div className="min-h-screen flex bg-slate-50">
      {/* Sidebar */}
      <aside className={`fixed lg:relative z-20 h-full bg-white border-r border-slate-100 transition-all duration-300 ${isSidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="p-6 flex items-center gap-3 border-b border-slate-50 overflow-hidden whitespace-nowrap">
          <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white shrink-0">
            <i className="fa-solid fa-briefcase"></i>
          </div>
          <span className={`font-bold text-slate-800 transition-opacity duration-300 ${isSidebarOpen ? 'opacity-100' : 'opacity-0'}`}>
            {TRANSLATIONS.appName}
          </span>
        </div>

        <nav className="p-4 space-y-2">
          <button 
            onClick={() => setView('dashboard')}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'dashboard' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-chart-line w-5"></i>
            <span className={isSidebarOpen ? 'block' : 'hidden'}>{TRANSLATIONS.dashboard}</span>
          </button>
          <button 
            onClick={() => setView('list')}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${['list', 'quick-update'].includes(view) ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-list-check w-5"></i>
            <span className={isSidebarOpen ? 'block' : 'hidden'}>{TRANSLATIONS.projectList}</span>
          </button>
          <button 
            onClick={() => setView('insights')}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'insights' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-sparkles w-5"></i>
            <span className={isSidebarOpen ? 'block' : 'hidden'}>{TRANSLATIONS.insights}</span>
          </button>
          
          {currentUser.role !== UserRole.DATA_ENTRY && (
            <button 
              onClick={() => setView('quick-update')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'quick-update' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <i className="fa-solid fa-rotate w-5"></i>
              <span className={isSidebarOpen ? 'block' : 'hidden'}>{TRANSLATIONS.updateProject}</span>
            </button>
          )}

          <button 
            onClick={handleAddClick}
            className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'form' ? 'bg-emerald-50 text-emerald-700' : 'text-slate-500 hover:bg-slate-50'}`}
          >
            <i className="fa-solid fa-plus w-5"></i>
            <span className={isSidebarOpen ? 'block' : 'hidden'}>{TRANSLATIONS.addProject}</span>
          </button>
        </nav>

        <div className="absolute bottom-0 w-full p-4 border-t border-slate-50 bg-white">
          <div className="mb-4 p-3 bg-slate-50 rounded-xl">
             <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Switch User (Demo)</p>
             <select 
               value={currentUser.id} 
               onChange={(e) => {
                 const user = users.find(u => u.id === e.target.value);
                 if (user) setCurrentUser(user);
               }}
               className="w-full text-[10px] font-bold bg-white border border-slate-200 rounded p-1"
             >
               {users.map(u => <option key={u.id} value={u.id}>{u.username} ({u.role})</option>)}
             </select>
          </div>
          {currentUser.role === UserRole.ADMIN && (
            <button 
              onClick={() => setView('settings')}
              className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${view === 'settings' ? 'bg-slate-800 text-white shadow-lg shadow-slate-200' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <i className="fa-solid fa-gear w-5"></i>
              <span className={isSidebarOpen ? 'block' : 'hidden'}>सेटिङ्हरू</span>
            </button>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-100 px-6 flex items-center justify-between sticky top-0 z-10">
          <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 hover:bg-slate-50 rounded-lg text-slate-500">
            <i className="fa-solid fa-bars"></i>
          </button>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-800">{currentUser.username}</p>
              <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
                {currentUser.role === UserRole.ADMIN && TRANSLATIONS.admin}
                {currentUser.role === UserRole.APPROVER && TRANSLATIONS.approver}
                {currentUser.role === UserRole.VERIFIER && TRANSLATIONS.verifier}
                {currentUser.role === UserRole.DATA_ENTRY && TRANSLATIONS.dataEntry}
              </p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center text-slate-400 border-2 border-slate-50">
              <i className="fa-solid fa-user"></i>
            </div>
          </div>
        </header>

        <div className="p-6 overflow-y-auto">
          {view === 'dashboard' && <Dashboard projects={projects} />}
          {view === 'list' && (
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden animate-fadeIn">
              <ProjectList 
                projects={projects} 
                onEdit={handleEditClick} 
                onDelete={handleDeleteProject}
                onImport={handleImportProjects}
                onAdd={handleAddClick}
                onQuickUpdate={() => setView('quick-update')}
                onStatusUpdate={handleStatusUpdate}
                userRole={currentUser.role}
              />
            </div>
          )}
          {view === 'quick-update' && (
            <QuickUpdatePanel 
                projects={projects}
                onUpdate={handleQuickUpdate}
                onBack={() => setView('list')}
            />
          )}
          {view === 'form' && (
            <ProjectForm 
              project={editingProject} 
              onSave={handleSaveProject} 
              onCancel={() => { setView('list'); setEditingProject(undefined); }}
              userRole={currentUser.role}
            />
          )}
          {view === 'insights' && (
            <div className="space-y-6">
               <GeminiInsights projects={projects} />
               <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <ProjectList projects={projects} userRole={currentUser.role} hideActions />
               </div>
            </div>
          )}
          {view === 'settings' && currentUser.role === UserRole.ADMIN && (
            <Settings 
              currentUser={currentUser} 
              users={users} 
              onAddUser={handleAddUser} 
              onUpdateUser={handleUpdateUser} 
              onDeleteUser={handleDeleteUser}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
