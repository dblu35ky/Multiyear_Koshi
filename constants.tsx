
import React from 'react';

export const NEPALI_DISTRICTS = [
  "Bhojpur", "Dhankuta", "Ilam", "Jhapa", "Khotang", "Morang", 
  "Okhaldhunga", "Panchthar", "Sankhuwasabha", "Solukhumbu", 
  "Sunsari", "Taplejung", "Terhathum", "Udayapur"
].sort();

export const KOSHI_MINISTRIES = [
  "मुख्यमन्त्री तथा मन्त्रिपरिषद्को कार्यालय",
  "आर्थिक मामिला तथा योजना मन्त्रालय",
  "आन्तरिक मामिला तथा कानून मन्त्रालय",
  "भौतिक पूर्वाधार विकास मन्त्रालय",
  "स्वास्थ्य मन्त्रालय",
  "सामाजिक विकास मन्त्रालय",
  "पर्यटन, वन तथा वातावरण मन्त्रालय",
  "खानेपानी, सिंचाइ तथा ऊर्जा मन्त्रालय",
  "कृषि तथा पशुपन्छी विकास मन्त्रालय",
  "उद्योग, वाणिज्य तथा आपूर्ति मन्त्रालय",
  "प्रदेश योजना आयोग",
  "प्रदेश लोक सेवा आयोग"
];

export const NEPALI_MONTHS = [
  "बैशाख", "जेठ", "असार", "साउन", "भदौ", "असोज", 
  "कात्तिक", "मंसिर", "पुष", "माघ", "फागुन", "चैत"
];

export const BS_YEARS = Array.from({ length: 31 }, (_, i) => 2070 + i);

export const TRANSLATIONS = {
  appName: "बहुबर्षिय योजना सूचना प्रणाली",
  dashboard: "ड्यासबोर्ड",
  projectList: "आयोजना सूची",
  addProject: "नयाँ आयोजना थप्नुहोस्",
  updateProject: "विवरण अद्यावधिक गर्नुहोस्",
  editProject: "आयोजना सम्पादन",
  projectName: "आयोजनाको नाम",
  projectAddress: "ठेगाना",
  projectID: "आयोजना पहिचान नम्बर (PID)",
  ministry: "मन्त्रालय",
  sector: "आयोजनाको विषय क्षेत्र",
  office: "कार्यालय",
  agreementDate: "बहुबर्षिय श्रोत सहमती लिएको मिति (B.S.)",
  agreementDuration: "श्रोत सहमतिको अवधि",
  contractDate: "आयोजना सम्झौता मिति (B.S.)",
  completionDateOriginal: "सम्पन्न हुने मिति (सम्झौता गर्दाको) (B.S.)",
  completionDateExtended: "म्याद थप पश्चातको अन्तिम मिति (B.S.)",
  totalCost: "आयोजनाको कुल लागत अनुमान",
  contractAmount: "सम्झौता भएको रकम (रु. हजारमा)",
  variationAmount: "भेरिएसन भएको थप रकम (रु. हजारमा)",
  currentFYAllocation: "चालु आ.ब.मा विनियोजन रकम (रु. हजारमा)",
  totalExpenditure: "हालसम्मको खर्च (रु. हजारमा)",
  physicalProgress: "भौतिक प्रगति (%)",
  financialProgress: "वित्तीय प्रगति (%)",
  district: "जिल्ला",
  status: "वर्तमान अवस्था",
  actions: "कार्यहरू",
  save: "सुरक्षित गर्नुहोस्",
  cancel: "रद्द गर्नुहोस्",
  delete: "हटाउनुहोस्",
  admin: "प्रशासक (Admin)",
  approver: "अनुमोदनकर्ता (Approver)",
  verifier: "सत्यापनकर्ता (Verifier)",
  dataEntry: "डाटा प्रविष्टि (Data Entry)",
  logout: "बाहिर निस्कनुहोस्",
  login: "लगइन",
  inProgress: "अगाडि बढिरहेको",
  completed: "सम्पन्न",
  procurement: "खरिद प्रक्रियामा",
  onHold: "रोकिएको",
  cancelled: "रद्द गरिएको",
  insights: "एआई अन्तर्दृष्टि (AI Insights)",
  summary: "सारांश",
  overallProgress: "समग्र भौतिक प्रगति",
  selectProjectToUpdate: "अद्यावधिक गर्न आयोजना रोज्नुहोस्",
  downloadSample: "नमुना फाइल (Sample)",
  userManagement: "प्रयोगकर्ता व्यवस्थापन",
  verify: "सत्यापन (Verify)",
  approve: "अनुमोदन (Approve)",
  pending: "प्रतीक्षारत",
  verified: "सत्यापित",
  approved: "अनुमोदित"
};

export const STATUS_MAP: Record<string, string> = {
  'In Progress': 'अगाडि बढिरहेको',
  'Completed': 'सम्पन्न',
  'Procurement in progress': 'खरिद प्रक्रियामा',
  'On Hold': 'रोकिएको',
  'Cancelled': 'रद्द गरिएको'
};

export const VERIFICATION_STATUS_MAP: Record<string, string> = {
  'Pending': 'प्रतीक्षारत',
  'Verified': 'सत्यापित',
  'Approved': 'अनुमोदित'
};

export const STATUS_COLORS: Record<string, string> = {
  'In Progress': 'bg-blue-100 text-blue-700 border-blue-200',
  'Completed': 'bg-emerald-100 text-emerald-700 border-emerald-200',
  'Procurement in progress': 'bg-amber-100 text-amber-700 border-amber-200',
  'On Hold': 'bg-slate-100 text-slate-700 border-slate-200',
  'Cancelled': 'bg-red-100 text-red-700 border-red-200'
};

export const VERIFICATION_COLORS: Record<string, string> = {
  'Pending': 'bg-slate-100 text-slate-500 border-slate-200',
  'Verified': 'bg-blue-100 text-blue-600 border-blue-200',
  'Approved': 'bg-emerald-100 text-emerald-600 border-emerald-200'
};
