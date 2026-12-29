import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  Check,
  Eye,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import DashboardLayout from '../../components/layout/DashboardLayout';
import { ADMIN_MENU } from '../../config/menus';
import api, { getApiError } from '../../services/api';
import PageHeader from '../../components/ui/PageHeader';
import StatCard from '../../components/ui/StatCard';
import Tabs from '../../components/ui/Tabs';
import StatusBadge from '../../components/ui/StatusBadge';
import Modal from '../../components/ui/Modal';
import ToastContainer from '../../components/ui/Toast';

const EMPTY_STATS = {
  totalLawyers: 0,
  pending: 0,
  approved: 0,
  rejected: 0,
  totalCitizens: 0,
};

const TABS = [
  { id: 'pending', label: 'Pending' },
  { id: 'approved', label: 'Approved' },
  { id: 'rejected', label: 'Rejected' },
  { id: 'all', label: 'All' },
];

function displayDate(value) {
  return value ? new Date(value).toLocaleDateString() : '—';
}

function SkeletonCard() {
  return <div className="h-28 rounded-2xl border border-white/10 bg-white/[0.03]" />;
}

function Detail({ label, value }) {
  return (
    <div className="py-2 border-b border-white/10">
      <dt className="text-[11px] uppercase tracking-wider text-slate-500">{label}</dt>
      <dd className="mt-1 text-sm text-slate-200 break-words">{value || '—'}</dd>
    </div>
  );
}

export default function AdminDashboard() {
  const [stats, setStats] = useState(EMPTY_STATS);
  const [lawyers, setLawyers] = useState([]);
  const [activeTab, setActiveTab] = useState('pending');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedLawyer, setSelectedLawyer] = useState(null);
  const [rejectLawyer, setRejectLawyer] = useState(null);
  const [rejectNote, setRejectNote] = useState('');
  const [actionLoading, setActionLoading] = useState(false);
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, variant = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((current) => [...current, { id, title: variant === 'success' ? 'Updated' : 'Request failed', message, variant }]);
    window.setTimeout(() => setToasts((current) => current.filter((toast) => toast.id !== id)), 4500);
  }, []);

  const loadStats = useCallback(async () => {
    setStatsLoading(true);
    try {
      const { data } = await api.get('/admin/stats');
      setStats(data);
    } catch (requestError) {
      addToast(getApiError(requestError, 'Could not load dashboard statistics.'), 'error');
    } finally {
      setStatsLoading(false);
    }
  }, [addToast]);

  const loadLawyers = useCallback(async (status, query) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.get('/admin/lawyers', {
        params: { status, search: query || undefined },
      });
      setLawyers(data.lawyers);
    } catch (requestError) {
      setError(getApiError(requestError, 'Could not load lawyer registrations.'));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = window.setTimeout(loadStats, 0);
    return () => window.clearTimeout(timer);
  }, [loadStats]);

  useEffect(() => {
    const timer = window.setTimeout(() => loadLawyers(activeTab, search.trim()), 250);
    return () => window.clearTimeout(timer);
  }, [activeTab, loadLawyers, search]);

  const refresh = async () => {
    await Promise.all([loadStats(), loadLawyers(activeTab, search.trim())]);
  };

  const updateStatus = async (lawyer, status, note = '') => {
    setActionLoading(true);
    try {
      const { data } = await api.patch(`/admin/lawyers/${lawyer.id}/status`, { status, note });
      setSelectedLawyer((current) => current?.id === lawyer.id ? data.lawyer : current);
      setRejectLawyer(null);
      setRejectNote('');
      addToast(data.message);
      await refresh();
    } catch (requestError) {
      addToast(getApiError(requestError, 'Could not update lawyer status.'), 'error');
    } finally {
      setActionLoading(false);
    }
  };

  const openDetails = async (lawyer) => {
    setSelectedLawyer(lawyer);
    try {
      const { data } = await api.get(`/admin/lawyers/${lawyer.id}`);
      setSelectedLawyer(data.lawyer);
    } catch (requestError) {
      addToast(getApiError(requestError, 'Could not load lawyer details.'), 'error');
    }
  };

  const tabs = useMemo(
    () => TABS.map((tab) => ({
      ...tab,
      count: tab.id === 'all' ? stats.totalLawyers : stats[tab.id],
    })),
    [stats]
  );

  const statCards = [
    { label: 'Total Lawyers', value: stats.totalLawyers, icon: Briefcase },
    { label: 'Pending', value: stats.pending, icon: ShieldCheck },
    { label: 'Approved', value: stats.approved, icon: Check },
    { label: 'Rejected', value: stats.rejected, icon: X },
    { label: 'Total Citizens', value: stats.totalCitizens, icon: Users },
  ];

  return (
    <DashboardLayout title="Admin Dashboard" menuItems={ADMIN_MENU}>
      <PageHeader title="Lawyer verification" subtitle="Review submitted credentials and manage professional access." badge="Administrator" />
      <section aria-label="Registration statistics" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4 mb-8">
        {statsLoading
          ? statCards.map((card) => <SkeletonCard key={card.label} />)
          : statCards.map((card) => <StatCard key={card.label} {...card} />)}
      </section>

      <section className="glass-card rounded-2xl overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-white/10 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-white">Registered Lawyers</h2>
              <p className="text-xs text-slate-400 mt-1">Search submitted profiles and review each application.</p>
            </div>
            <div className="relative w-full lg:max-w-sm">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search name, email, or bar number" className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-navy-900/90 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-accent" />
            </div>
          </div>
          <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />
        </div>

        {error ? (
          <div role="alert" className="m-5 rounded-xl bg-rose-500/10 border border-rose-400/30 p-4 text-sm text-rose-200">
            {error}
            <button type="button" onClick={() => loadLawyers(activeTab, search.trim())} className="ml-3 text-accent underline">Retry</button>
          </div>
        ) : loading ? (
          <div className="p-5 space-y-3" aria-label="Loading lawyer registrations">
            {[0, 1, 2].map((item) => <div key={item} className="h-16 rounded-xl bg-white/[0.04]" />)}
          </div>
        ) : lawyers.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <Briefcase className="w-8 h-8 mx-auto text-slate-500 mb-3" />
            <h3 className="text-base font-semibold text-white">No {activeTab === 'all' ? '' : activeTab} lawyers found</h3>
            <p className="text-sm text-slate-400 mt-1">{search ? 'Try another search.' : 'There are no registrations in this tab yet.'}</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-white/[0.025] text-[11px] uppercase tracking-wider text-slate-400">
                <tr>{['Lawyer', 'Phone', 'Bar Council No.', 'State Bar Council', 'Practice areas', 'Experience', 'Registered', 'Status', 'Actions'].map((heading) => <th key={heading} className="px-4 py-3.5 whitespace-nowrap">{heading}</th>)}</tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {lawyers.map((lawyer) => (
                  <tr key={lawyer.id} className="hover:bg-white/[0.025]">
                    <td className="px-4 py-3 whitespace-nowrap"><p className="font-semibold text-white">{lawyer.name}</p><p className="text-xs text-slate-400">{lawyer.email}</p></td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{lawyer.phone}</td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{lawyer.lawyerProfile?.barCouncilNumber}</td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{lawyer.lawyerProfile?.stateBarCouncil}</td>
                    <td className="px-4 py-3 text-slate-300 min-w-40">{lawyer.lawyerProfile?.practiceAreas}</td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{lawyer.lawyerProfile?.yearsOfExperience} years</td>
                    <td className="px-4 py-3 text-slate-300 whitespace-nowrap">{displayDate(lawyer.createdAt)}</td>
                    <td className="px-4 py-3"><StatusBadge status={lawyer.status} /></td>
                    <td className="px-4 py-3"><div className="flex items-center gap-1.5">
                      <button type="button" onClick={() => openDetails(lawyer)} title="View details" className="p-2 rounded-lg text-slate-300 hover:text-accent hover:bg-white/5"><Eye className="w-4 h-4" /></button>
                      {lawyer.status !== 'approved' && <button type="button" disabled={actionLoading} onClick={() => updateStatus(lawyer, 'approved')} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-500/15 text-emerald-300 hover:bg-emerald-500/25 disabled:opacity-50">Approve</button>}
                      {lawyer.status !== 'rejected' && <button type="button" disabled={actionLoading} onClick={() => { setRejectLawyer(lawyer); setRejectNote(''); }} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-500/12 text-rose-300 hover:bg-rose-500/20 disabled:opacity-50">Reject</button>}
                      {lawyer.status !== 'pending' && <button type="button" disabled={actionLoading} onClick={() => updateStatus(lawyer, 'pending')} className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-500/12 text-amber-200 hover:bg-amber-500/20 disabled:opacity-50">Move to Pending</button>}
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <Modal isOpen={Boolean(selectedLawyer)} onClose={() => setSelectedLawyer(null)} title="Lawyer application details" subtitle={selectedLawyer?.name} maxWidth="max-w-2xl">
        {selectedLawyer && <div className="grid sm:grid-cols-2 gap-x-6">
          <Detail label="Full name" value={selectedLawyer.name} />
          <Detail label="Email" value={selectedLawyer.email} />
          <Detail label="Phone" value={selectedLawyer.phone} />
          <Detail label="Preferred language" value={selectedLawyer.language} />
          <Detail label="Bar Council number" value={selectedLawyer.lawyerProfile?.barCouncilNumber} />
          <Detail label="State Bar Council" value={selectedLawyer.lawyerProfile?.stateBarCouncil} />
          <Detail label="Practice areas" value={selectedLawyer.lawyerProfile?.practiceAreas} />
          <Detail label="Years of experience" value={selectedLawyer.lawyerProfile?.yearsOfExperience} />
          <Detail label="Registered" value={displayDate(selectedLawyer.createdAt)} />
          <Detail label="Current status" value={<StatusBadge status={selectedLawyer.status} />} />
          <div className="sm:col-span-2 mt-4">
            <h3 className="text-sm font-semibold text-white mb-2">Review history</h3>
            {selectedLawyer.lawyerProfile?.reviewedAt ? (
              <div className="rounded-xl bg-white/[0.03] border border-white/10 p-3 text-xs text-slate-300">
                <p>Reviewed {displayDate(selectedLawyer.lawyerProfile.reviewedAt)} by {selectedLawyer.lawyerProfile.reviewedBy || 'Administrator'}.</p>
                {selectedLawyer.lawyerProfile.verificationNote && <p className="mt-2 text-slate-200">Note: {selectedLawyer.lawyerProfile.verificationNote}</p>}
              </div>
            ) : <p className="text-xs text-slate-400">No reviews have been recorded.</p>}
          </div>
        </div>}
      </Modal>

      <Modal isOpen={Boolean(rejectLawyer)} onClose={() => !actionLoading && setRejectLawyer(null)} title="Reject lawyer application" subtitle="A reason is required and will appear in the lawyer's dashboard.">
        <label htmlFor="rejection-note" className="block text-sm font-medium text-slate-200 mb-2">Reason for rejection</label>
        <textarea id="rejection-note" rows="4" value={rejectNote} onChange={(event) => setRejectNote(event.target.value)} className="w-full resize-y px-4 py-3 rounded-xl bg-navy-950 border border-white/15 text-white placeholder-slate-500 focus:outline-none focus:border-accent" placeholder="Explain what needs to be corrected..." />
        <div className="mt-4 flex justify-end gap-3">
          <button type="button" onClick={() => setRejectLawyer(null)} className="px-4 py-2 rounded-xl border border-white/15 text-slate-300">Cancel</button>
          <button type="button" disabled={!rejectNote.trim() || actionLoading} onClick={() => updateStatus(rejectLawyer, 'rejected', rejectNote.trim())} className="px-4 py-2 rounded-xl bg-rose-500 text-white font-semibold disabled:opacity-50">{actionLoading ? 'Saving...' : 'Confirm rejection'}</button>
        </div>
      </Modal>
      <ToastContainer toasts={toasts} onDismiss={(id) => setToasts((current) => current.filter((toast) => toast.id !== id))} />
    </DashboardLayout>
  );
}
