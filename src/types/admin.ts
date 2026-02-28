export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: 'admin' | 'editor' | 'viewer';
  createdAt: Date;
  lastLogin?: Date;
}

export interface AdminDashboard {
  totalProperties: number;
  totalBlogs: number;
  totalLeads: number;
  totalJobs: number;
  recentLeads: Array<{
    id: string;
    name: string;
    email: string;
    createdAt: Date;
  }>;
  recentActivity: Array<{
    id: string;
    action: string;
    user: string;
    timestamp: Date;
  }>;
}

export interface AdminLog {
  id: string;
  action: string;
  userId: string;
  userName: string;
  resource: string;
  changes: Record<string, any>;
  timestamp: Date;
  status: 'success' | 'error';
}

export interface AdminResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export type AdminActionType = 
  | 'CREATE'
  | 'UPDATE'
  | 'DELETE'
  | 'VIEW'
  | 'PUBLISH'
  | 'ARCHIVE'
  | 'EXPORT';
