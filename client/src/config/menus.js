import {
  Activity,
  BookOpen,
  Briefcase,
  ClipboardCheck,
  FilePlus2,
  FileSearch,
  FileText,
  FolderOpen,
  History,
  Landmark,
  LayoutDashboard,
  MessageSquare,
  Mic,
  ScanText,
  ShieldCheck,
  UserCircle,
  Users,
} from 'lucide-react';

export const LAWYER_MENU = [
  { label: 'Dashboard', path: '/lawyer/dashboard', icon: LayoutDashboard },
  { label: 'Cases', path: '/lawyer/cases', icon: Briefcase },
  { label: 'Transcription', path: '/lawyer/transcription', icon: Mic },
  { label: 'Documents (OCR)', path: '/lawyer/documents', icon: ScanText },
  { label: 'Summaries', path: '/lawyer/summaries', icon: FileText },
  { label: 'Legal Research', path: '/lawyer/research', icon: BookOpen },
  { label: 'Drafting', path: '/lawyer/drafting', icon: FilePlus2 },
  { label: 'Court Lookup', path: '/lawyer/court-lookup', icon: Landmark },
  { label: 'Profile', path: '/lawyer/profile', icon: UserCircle },
];

export const CITIZEN_MENU = [
  { label: 'Dashboard', path: '/citizen/dashboard', icon: LayoutDashboard },
  { label: 'Legal Assistant', path: '/citizen/assistant', icon: MessageSquare },
  { label: 'Complaint Generator', path: '/citizen/complaints', icon: ClipboardCheck },
  { label: 'Know Your Rights', path: '/citizen/rights', icon: FileSearch },
  { label: 'My Documents', path: '/citizen/documents', icon: FolderOpen },
  { label: 'Chat History', path: '/citizen/history', icon: History },
  { label: 'Profile', path: '/citizen/profile', icon: UserCircle },
];

export const ADMIN_MENU = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Users', path: '/admin/users', icon: Users },
  { label: 'Lawyer Verification', path: '/admin/verification', icon: ShieldCheck },
  { label: 'Activity Logs', path: '/admin/logs', icon: Activity },
];

