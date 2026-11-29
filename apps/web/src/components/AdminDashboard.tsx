import { useState, useEffect } from 'react';

interface Stats {
  total_people: number;
  living: number;
  deceased: number;
  pending_verification: number;
  branches: number;
  submissions_pending: number;
  matrimony_profiles: number;
  certificates_issued: number;
}

interface Activity {
  id: string;
  user: string;
  action: string;
  target: string;
  time: string;
  type: 'verification' | 'submission' | 'certificate' | 'matrimony' | 'branch';
}

const tabs = [
  { key: 'dashboard', label: 'Dashboard', icon: '📊' },
  { key: 'verification', label: 'Verification Queue', icon: '✅' },
  { key: 'submissions', label: 'Submissions', icon: '📝' },
  { key: 'matrimony', label: 'Matrimony', icon: '💍' },
  { key: 'certificates', label: 'Certificates', icon: '📜' },
  { key: 'branches', label: 'Branches', icon: '🌿' },
  { key: 'users', label: 'Users', icon: '👥' },
  { key: 'audit', label: 'Audit Log', icon: '📋' },
  { key: 'settings', label: 'Settings', icon: '⚙️' },
];

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [activity, setActivity] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    setTimeout(() => {
      setStats({
        total_people: 5673,
        living: 2668,
        deceased: 2450,
        pending_verification: 179,
        branches: 12,
        submissions_pending: 52,
        matrimony_profiles: 147,
        certificates_issued: 1234,
      });
      setActivity([
        { id: '1', user: 'Admin User', action: 'Verified', target: 'Syed Ali Raza (NSP-001234)', time: '5 min ago', type: 'verification' },
        { id: '2', user: 'Moderator', action: 'Approved', target: 'Matrimony profile (NSP-100218)', time: '12 min ago', type: 'matrimony' },
        { id: '3', user: 'Admin User', action: 'Generated', target: 'Certificate SL-2024-001234', time: '25 min ago', type: 'certificate' },
        { id: '4', user: 'Reviewer', action: 'Rejected', target: 'Submission SUB-2024-000567', time: '1 hour ago', type: 'submission' },
        { id: '5', user: 'Admin User', action: 'Created', target: 'Branch NSB-017 (New)', time: '3 hours ago', type: 'branch' },
        { id: '6', user: 'System', action: 'Auto-verified', target: '10 records (batch)', time: '5 hours ago', type: 'verification' },
        { id: '7', user: 'Moderator', action: 'Flagged', target: 'Matrimony profile (NSP-100345)', time: '6 hours ago', type: 'matrimony' },
      ]);
      setLoading(false);
    }, 300);
  }, []);

  if (loading) {
    return <div class="min-h-screen flex items-center justify-center"><div class="animate-spin rounded-full h-12 w-12 border-4 border-olive-primary border-t-transparent"></div></div>;
  }

  return (
    <div class="min-h-screen bg-cream">
      <header class="bg-white border-b border-border-color sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <span class="text-2xl">🛡️</span>
            <h1 class="text-xl font-bold text-olive-dark">Admin Dashboard</h1>
          </div>
          <div class="flex items-center gap-4">
            <span class="text-sm text-olive-mid">Admin</span>
            <div class="w-10 h-10 rounded-full bg-olive-light flex items-center justify-center text-olive-dark font-bold">A</div>
          </div>
        </div>
      </header>

      <div class="max-w-7xl mx-auto px-4 py-8">
        <nav class="flex flex-wrap gap-2 mb-8 border-b border-border-color pb-4" role="tablist">
          {tabs.map(tab => (
            <button
              key={tab.key}
              role="tab"
              aria-selected={activeTab === tab.key}
              onClick={() => setActiveTab(tab.key)}
              class={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${activeTab === tab.key ? 'bg-olive-primary text-white' : 'text-olive-dark hover:bg-olive-light'}`}
            >
              <span>{tab.icon}</span> {tab.label}
            </button>
          ))}
        </nav>

        {activeTab === 'dashboard' && stats && (
          <div role="tabpanel" class="space-y-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <StatCard label="Total People" value={stats.total_people.toLocaleString()} icon="👥" color="primary" />
              <StatCard label="Living" value={stats.living.toLocaleString()} icon="💚" color="green" />
              <StatCard label="Deceased" value={stats.deceased.toLocaleString()} icon="🕊️" color="gray" />
              <StatCard label="Pending Verification" value={stats.pending_verification} icon="⏳" color="yellow" />
              <StatCard label="Branches" value={stats.branches} icon="🌿" color="green" />
              <StatCard label="Pending Submissions" value={stats.submissions_pending} icon="📝" color="blue" />
              <StatCard label="Matrimony Profiles" value={stats.matrimony_profiles} icon="💍" color="pink" />
              <StatCard label="Certificates Issued" value={stats.certificates_issued.toLocaleString()} icon="📜" color="gold" />
            </div>

            <div class="card">
              <div class="p-6 border-b border-border-color flex justify-between items-center">
                <h2 class="text-lg font-semibold text-olive-dark">Recent Activity</h2>
                <a href="/admin/audit" class="text-gold text-sm hover:underline">View All</a>
              </div>
              <div class="divide-y divide-border-color">
                {activity.map((act, i) => (
                  <div key={i} class="p-6 flex items-center gap-4 hover:bg-cream/50">
                    <div class="w-10 h-10 rounded-full flex items-center justify-center text-lg" style={{ backgroundColor: getTypeColor(act.type) }}>
                      {getTypeIcon(act.type)}
                    </div>
                    <div class="flex-1 min-w-0">
                      <p class="font-medium text-olive-dark truncate">{act.action} <span class="font-mono text-olive-dark">{act.target}</span></p>
                      <p class="text-sm text-olive-mid">By {act.user}</p>
                    </div>
                    <span class="text-sm text-olive-mid whitespace-nowrap">{act.time}</span>
                  </div>
                ))}
              </div>
            </div>

            <div class="card p-6">
              <h2 class="text-lg font-semibold text-olive-dark mb-4">Quick Actions</h2>
              <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <a href="/admin/verification" class="card p-4 text-center hover:bg-cream/50">
                  <span class="text-2xl mb-2 block">✅</span>
                  <p class="font-medium text-olive-dark">Verify Records</p>
                  <p class="text-sm text-olive-mid">{stats.pending_verification} pending</p>
                </a>
                <a href="/admin/submissions" class="card p-4 text-center hover:bg-cream/50">
                  <span class="text-2xl mb-2 block">📝</span>
                  <p class="font-medium text-olive-dark">Review Submissions</p>
                  <p class="text-sm text-olive-mid">{stats.submissions_pending} pending</p>
                </a>
                <a href="/admin/matrimony" class="card p-4 text-center hover:bg-cream/50">
                  <span class="text-2xl mb-2 block">💍</span>
                  <p class="font-medium text-olive-dark">Moderate Matrimony</p>
                  <p class="text-sm text-olive-mid">Profiles to review</p>
                </a>
                <a href="/admin/certificates" class="card p-4 text-center hover:bg-cream/50">
                  <span class="text-2xl mb-2 block">📜</span>
                  <p class="font-medium text-olive-dark">Manage Certificates</p>
                  <p class="text-sm text-olive-mid">Issue/Revoke</p>
                </a>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'verification' && <VerificationQueue />}
        {activeTab === 'submissions' && <SubmissionsTable />}
        {activeTab === 'matrimony' && <MatrimonyModeration />}
        {activeTab === 'certificates' && <CertificatesManagement />}
        {activeTab === 'branches' && <BranchesManagement />}
        {activeTab === 'users' && <UsersManagement />}
        {activeTab === 'audit' && <AuditLog />}
        {activeTab === 'settings' && <AdminSettings />}
      </div>
    </div>
  );
}

function StatCard({ label, value, icon, color }: { label: string; value: string | number; icon: string; color: string }) {
  const dotColor: Record<string, string> = { primary: 'bg-olive-primary', green: 'bg-green-500', yellow: 'bg-yellow-500', blue: 'bg-blue-500', gold: 'bg-yellow-500', pink: 'bg-pink-500', gray: 'bg-gray-500' };
  return (
    <div class="card p-6">
      <div class="flex items-center justify-between mb-2">
        <span class="text-2xl">{icon}</span>
        <span class="w-2 h-2 rounded-full {dotColor[color] || 'bg-olive-primary'}"></span>
      </div>
      <p class="text-3xl font-bold text-olive-dark">{value}</p>
      <p class="text-sm text-olive-mid">{label}</p>
    </div>
  );
}

function getTypeColor(type: string): string {
  const colors: Record<string, string> = {
    verification: 'bg-green-100',
    submission: 'bg-blue-100',
    certificate: 'bg-yellow-100',
    matrimony: 'bg-pink-100',
    branch: 'bg-green-100',
  };
  return colors[type] || 'bg-olive-light';
}

function getTypeIcon(type: string): string {
  const icons: Record<string, string> = {
    verification: '✅',
    submission: '📝',
    certificate: '📜',
    matrimony: '💍',
    branch: '🌿',
  };
  return icons[type] || '📋';
}

function VerificationQueue() {
  return (
    <div class="space-y-6" role="tabpanel">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-olive-dark">Verification Queue</h2>
        <div class="flex gap-3">
          <select class="input w-48"><option>All</option><option>Pending</option><option>Approved</option><option>Rejected</option></select>
          <input type="text" placeholder="Search..." class="input w-64" />
        </div>
      </div>
      <div class="card overflow-hidden">
        <table class="w-full">
          <thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">Person</th><th class="p-4">Branch</th><th class="p-4">Submitted</th><th class="p-4">Status</th><th class="p-4">Actions</th></tr></thead>
          <tbody class="divide-y divide-border-color">
            {[
              { id: 1, name: 'Syed Ali Raza', branch: 'Branch 1', date: '2024-01-20', status: 'Pending' },
              { id: 2, name: 'Syeda Fatima', branch: 'Branch 12', date: '2024-02-10', status: 'Pending' },
              { id: 3, name: 'Syed Hassan', branch: 'Branch 1', date: '2024-02-15', status: 'Needs Changes' },
            ].map(r => (
              <tr key={r.id} class="hover:bg-cream/50">
                <td class="p-4 font-medium text-olive-dark">{r.name}</td>
                <td class="p-4 text-olive-mid">{r.branch}</td>
                <td class="p-4 text-olive-mid">{r.date}</td>
                <td class="p-4"><span class="px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">Pending</span></td>
                <td class="p-4"><button class="btn-primary text-sm">Review</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function SubmissionsTable() {
  return (
    <div class="space-y-6" role="tabpanel">
      <h2 class="text-xl font-semibold text-olive-dark">Submissions</h2>
      <div class="card overflow-hidden">
        <table class="w-full">
          <thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">Person</th><th class="p-4">Submitted</th><th class="p-4">Status</th><th class="p-4">Actions</th></tr></thead>
          <tbody class="divide-y divide-border-color">
            {[
              { name: 'Syed Ali Raza', date: '2024-01-20', status: 'Approved' },
              { name: 'Syeda Fatima', date: '2024-02-10', status: 'Pending Review' },
              { name: 'Syed Hassan', date: '2024-02-15', status: 'Needs Changes' },
            ].map((r, i) => (
              <tr key={i} class="hover:bg-cream/50">
                <td class="p-4 font-medium text-olive-dark">{r.name}</td>
                <td class="p-4 text-olive-mid">{r.date}</td>
                <td class="p-4"><span class={`px-3 py-1 rounded-full text-xs font-medium ${r.status === 'Approved' ? 'bg-green-100 text-green-800' : r.status === 'Pending Review' ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}`}>{r.status}</span></td>
                <td class="p-4"><button class="btn-primary text-sm">Review</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function MatrimonyModeration() {
  return (
    <div class="space-y-6" role="tabpanel">
      <h2 class="text-xl font-semibold text-olive-dark">Matrimony Moderation</h2>
      <div class="card overflow-hidden">
        <table class="w-full">
          <thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">Profile</th><th class="p-4">Gender</th><th class="p-4">City</th><th class="p-4">Wali Status</th><th class="p-4">Reported</th><th class="p-4">Actions</th></tr></thead>
          <tbody class="divide-y divide-border-color">
            {[
              { name: 'Syed Zaheen', gender: 'Male', city: 'Lucknow', wali: 'Verified', reported: false },
              { name: 'Syeda Fatima', gender: 'Female', city: 'Karachi', wali: 'Verified', reported: true },
            ].map((r, i) => (
              <tr key={i} class="hover:bg-cream/50">
                <td class="p-4 font-medium text-olive-dark">{r.name}</td>
                <td class="p-4 text-olive-mid">{r.gender}</td>
                <td class="p-4 text-olive-mid">{r.city}</td>
                <td class="p-4"><span class={`px-3 py-1 rounded-full text-xs font-medium ${r.wali === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>{r.wali}</span></td>
                <td class="p-4">{r.reported ? '🚨 Yes' : 'No'}</td>
                <td class="p-4"><button class="btn-primary text-sm">Review</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function CertificatesManagement() {
  return (
    <div class="space-y-6" role="tabpanel">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-olive-dark">Certificates</h2>
        <button class="btn-primary">Issue New Certificate</button>
      </div>
      <div class="card overflow-hidden">
        <table class="w-full">
          <thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">Certificate ID</th><th class="p-4">Person</th><th class="p-4">Issued</th><th class="p-4">Status</th><th class="p-4">Actions</th></tr></thead>
          <tbody class="divide-y divide-border-color">
            {[
              { id: 'SL-2024-001234', person: 'Syed Ali Raza', issued: '2024-01-26', status: 'Verified' },
              { id: 'SL-2024-001235', person: 'Syed Zaheen', issued: '2024-02-01', status: 'Generated' },
            ].map((r, i) => (
              <tr key={i} class="hover:bg-cream/50">
                <td class="p-4 font-mono text-olive-mid">{r.id}</td>
                <td class="p-4 font-medium text-olive-dark">{r.person}</td>
                <td class="p-4 text-olive-mid">{r.issued}</td>
                <td class="p-4"><span class={`px-3 py-1 rounded-full text-xs font-medium ${r.status === 'Verified' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'}`}>{r.status}</span></td>
                <td class="p-4"><button class="btn-primary text-sm">View</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function BranchesManagement() {
  return (
    <div class="space-y-6" role="tabpanel">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-olive-dark">Branches</h2>
        <button class="btn-primary">Add Branch</button>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { code: 'NSB-001', name: 'Aulaad-e-Syed Naseeruddin', ancestor: 'Makhdoom Pir Syed Ahmad', count: 2214, status: 'Published' },
          { code: 'NSB-015', name: 'Aulaad-e-Hazrat Zayd al-Shahid', ancestor: 'Hazrat Zayd al-Shahid', count: 1011, status: 'Published' },
        ].map((b, i) => (
          <div key={i} class="card p-6 hover:bg-cream/50">
            <div class="flex justify-between items-start mb-3">
              <span class="text-xs font-mono bg-olive-light text-olive-dark px-2 py-1 rounded">{b.code}</span>
              <span class={`px-2 py-1 rounded-full text-xs font-medium ${b.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-600'}`}>{b.status}</span>
            </div>
            <h3 class="font-semibold text-olive-dark mb-1">{b.name}</h3>
            <p class="text-sm text-olive-mid mb-3">{b.ancestor}</p>
            <div class="flex justify-between text-sm">
              <span class="text-olive-mid">{b.count.toLocaleString()} persons</span>
              <span class="text-olive-mid">Gen: 1-31</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function UsersManagement() {
  return (
    <div class="space-y-6" role="tabpanel">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-olive-dark">Users & Roles</h2>
        <button class="btn-primary">Add User</button>
      </div>
      <div class="card overflow-hidden">
        <table class="w-full">
          <thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">User</th><th class="p-4">Email</th><th class="p-4">Role</th><th class="p-4">Status</th><th class="p-4">Last Active</th><th class="p-4">Actions</th></tr></thead>
          <tbody class="divide-y divide-border-color">
            {[
              { name: 'Admin User', email: 'admin@sadat.org', role: 'Super Admin', status: 'Active', last: '2 hours ago' },
              { name: 'Reviewer', email: 'reviewer@sadat.org', role: 'Verifier', status: 'Active', last: '1 day ago' },
              { name: 'Moderator', email: 'mod@sadat.org', role: 'Matrimony Mod', status: 'Active', last: '3 hours ago' },
            ].map((u, i) => (
              <tr key={i} class="hover:bg-cream/50">
                <td class="p-4 font-medium text-olive-dark">{u.name}</td>
                <td class="p-4 text-olive-mid">{u.email}</td>
                <td class="p-4"><span class="px-3 py-1 rounded-full text-xs font-medium bg-olive-light text-olive-dark">{u.role}</span></td>
                <td class="p-4"><span class="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">{u.status}</span></td>
                <td class="p-4 text-olive-mid">{u.last}</td>
                <td class="p-4"><button class="text-gold hover:underline text-sm">Edit</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AuditLog() {
  return (
    <div class="space-y-6" role="tabpanel">
      <div class="flex justify-between items-center mb-6">
        <h2 class="text-xl font-semibold text-olive-dark">Audit Log</h2>
        <div class="flex gap-3">
          <select class="input w-48"><option>All Actions</option><option>Verification</option><option>Submission</option><option>Certificate</option><option>Matrimony</option><option>User</option></select>
          <input type="date" class="input w-48" />
        </div>
      </div>
      <div class="card overflow-hidden">
        <table class="w-full">
          <thead class="bg-cream"><tr class="text-left text-sm text-olive-mid"><th class="p-4">Time</th><th class="p-4">User</th><th class="p-4">Action</th><th class="p-4">Target</th><th class="p-4">Details</th><th class="p-4">IP</th></tr></thead>
          <tbody class="divide-y divide-border-color">
            {[
              { time: '2024-01-20 14:32', user: 'Admin User', action: 'Verified', target: 'Syed Ali Raza', details: 'Approved lineage submission', ip: '192.168.1.1' },
              { time: '2024-01-20 12:15', user: 'Reviewer', action: 'Rejected', target: 'Submission SUB-001', details: 'Missing documents', ip: '192.168.1.2' },
              { time: '2024-01-19 09:45', user: 'Moderator', action: 'Flagged', target: 'Profile NSP-100345', details: 'Inappropriate content', ip: '192.168.1.3' },
            ].map((a, i) => (
              <tr key={i} class="hover:bg-cream/50">
                <td class="p-4 text-olive-mid font-mono text-sm">{a.time}</td>
                <td class="p-4 text-olive-dark">{a.user}</td>
                <td class="p-4"><span class="px-3 py-1 rounded-full text-xs font-medium bg-olive-light text-olive-dark">{a.action}</span></td>
                <td class="p-4 text-olive-dark">{a.target}</td>
                <td class="p-4 text-olive-mid">{a.details}</td>
                <td class="p-4 text-olive-mid font-mono text-sm">{a.ip}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function AdminSettings() {
  return (
    <div class="space-y-6" role="tabpanel">
      <h2 class="text-xl font-semibold text-olive-dark">System Settings</h2>
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section class="card p-6">
          <h3 class="text-lg font-semibold text-olive-dark mb-4">General</h3>
          <form class="space-y-4">
            <div><label class="block text-sm font-medium text-olive-mid mb-1">Site Name</label><input type="text" defaultValue="SADAT LINEAGE" class="input" /></div>
            <div><label class="block text-sm font-medium text-olive-mid mb-1">Site Description</label><textarea rows={3} class="input" defaultValue="Shia Sayyid Family Tree, Quran, Toolkit & Matrimony" /></div>
            <div class="flex items-center gap-3"><input type="checkbox" id="maintenance" class="w-5 h-5 rounded border-border-color text-olive-primary" /><label for="maintenance" class="text-sm text-olive-mid">Maintenance Mode</label></div>
            <button type="submit" class="btn-primary">Save General Settings</button>
          </form>
        </section>
        <section class="card p-6">
          <h3 class="text-lg font-semibold text-olive-dark mb-4">Verification Settings</h3>
          <form class="space-y-4">
            <div class="flex items-center gap-3"><input type="checkbox" id="auto_verify" class="w-5 h-5 rounded border-border-color text-olive-primary" /><label for="auto_verify" class="text-sm text-olive-mid">Auto-verify with sufficient sources</label></div>
            <div><label class="block text-sm font-medium text-olive-mid mb-1">Min Sources for Auto-verify</label><input type="number" defaultValue="3" class="input w-24" /></div>
            <div class="flex items-center gap-3"><input type="checkbox" id="require_wali" checked class="w-5 h-5 rounded border-border-color text-olive-primary" /><label for="require_wali" class="text-sm text-olive-mid">Require Wali for female matrimony profiles</label></div>
            <button type="submit" class="btn-primary">Save Verification Settings</button>
          </form>
        </section>
      </div>
    </div>
  );
}
