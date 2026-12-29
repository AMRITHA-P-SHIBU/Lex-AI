import { Clock3, ShieldCheck, XCircle } from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { LAWYER_MENU } from '../../config/menus';
import PageHeader from '../../components/ui/PageHeader';
import { useAuth } from '../../context/authContext';

export default function LawyerDashboard() {
  const { user } = useAuth();
  const status = user?.status || 'pending';
  const rejected = status === 'rejected';

  return (
    <DashboardLayout title="Lawyer Dashboard" menuItems={LAWYER_MENU}>
      <PageHeader title={`Welcome, ${user?.name || 'Counsel'}`} subtitle="Your professional workspace and verification status." badge="Lawyer portal" />
      {status === 'pending' && (
        <section className="glass-card rounded-2xl p-5 sm:p-6 border border-amber-400/30 bg-amber-500/[0.06] flex items-start gap-4">
          <Clock3 className="w-6 h-6 text-amber-300 shrink-0" />
          <div><h2 className="text-lg font-semibold text-white">Pending verification</h2><p className="text-sm text-slate-300 mt-1">Your account is pending verification by the administrator. Lawyer features will be available after approval.</p></div>
        </section>
      )}
      {rejected && (
        <section className="glass-card rounded-2xl p-5 sm:p-6 border border-rose-400/30 bg-rose-500/[0.06] flex items-start gap-4">
          <XCircle className="w-6 h-6 text-rose-300 shrink-0" />
          <div><h2 className="text-lg font-semibold text-white">Verification not approved</h2><p className="text-sm text-slate-300 mt-1">Your lawyer features are unavailable. Review the administrator's note below and contact support if you need help.</p>{user?.lawyerProfile?.verificationNote && <p className="mt-3 rounded-xl bg-black/15 p-3 text-sm text-rose-100">{user.lawyerProfile.verificationNote}</p>}</div>
        </section>
      )}
      {status === 'approved' && (
        <section className="glass-card rounded-2xl p-5 sm:p-6 border border-emerald-400/30 bg-emerald-500/[0.05] flex items-start gap-4">
          <ShieldCheck className="w-6 h-6 text-emerald-300 shrink-0" />
          <div><h2 className="text-lg font-semibold text-white">Your account is approved</h2><p className="text-sm text-slate-300 mt-1">Your professional account has been verified. Lawyer workspace access is enabled.</p></div>
        </section>
      )}
    </DashboardLayout>
  );
}
