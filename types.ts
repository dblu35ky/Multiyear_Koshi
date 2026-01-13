
export enum ProjectStatus {
  IN_PROGRESS = 'In Progress',
  COMPLETED = 'Completed',
  PROCUREMENT = 'Procurement in progress',
  ON_HOLD = 'On Hold',
  CANCELLED = 'Cancelled'
}

export enum UserRole {
  ADMIN = 'Admin',
  APPROVER = 'Approver',
  VERIFIER = 'Verifier',
  DATA_ENTRY = 'Data Entry'
}

export enum VerificationStatus {
  PENDING = 'Pending',
  VERIFIED = 'Verified',
  APPROVED = 'Approved'
}

export enum ProjectSector {
  ROAD = 'सडक',
  BRIDGE = 'पुल',
  IRRIGATION = 'सिँचाई',
  WATER = 'खानेपानी',
  ENTREPRENEURSHIP = 'उद्यमशिलता',
  TOURISM = 'पर्यटन',
  OTHER = 'अन्य'
}

export interface Project {
  id: string;
  name: string;
  address: string;
  pid: string; 
  ministry: string;
  sector: ProjectSector;
  office: string;
  agreementDate: string;
  agreementDuration: string;
  contractDate: string;
  completionDateOriginal: string;
  completionDateExtended: string;
  totalCost: number;
  contractAmount: number; // In thousands
  variationAmount: number; // In thousands
  currentFYAllocation: number; // In thousands
  totalExpenditure: number; // In thousands
  physicalProgress: number; // 0-100
  financialProgress: number; // 0-100
  district: string;
  status: ProjectStatus;
  verificationStatus: VerificationStatus;
  updatedAt: string;
  description?: string;
}

export interface User {
  id: string;
  username: string;
  role: UserRole;
}
