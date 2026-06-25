import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const stats = [
  { label: 'Total Users', value: '10,234', change: '+12%', color: '#38bdf8' },
  { label: 'Active Projects', value: '456', change: '+8%', color: '#22c55e' },
  { label: 'Exchanges', value: '1,234', change: '+15%', color: '#fb7185' },
  { label: 'Reports', value: '12', change: '-5%', color: '#f97316' },
];

const recentUsers = [
  { name: 'Hana', email: 'hana@impactlink.ai', joined: '2 hours ago', status: 'Active' },
  { name: 'Arjun', email: 'arjun@impactlink.ai', joined: '5 hours ago', status: 'Active' },
  { name: 'Dhanalakshmi', email: 'dhanalakshmi@impactlink.ai', joined: '1 day ago', status: 'Active' },
  { name: 'Krish', email: 'krish@impactlink.ai', joined: '2 days ago', status: 'Pending' },
];

const recentProjects = [
  { name: 'Urban Garden Initiative', leader: 'Hana', participants: 45, status: 'Active' },
  { name: 'Clean Ocean Project', leader: 'Arjun', participants: 89, status: 'Active' },
  { name: 'Solar Panel Workshop', leader: 'Dhanalakshmi', participants: 32, status: 'Review' },
  { name: 'Zero Waste Campus', leader: 'Aswathy', participants: 56, status: 'Active' },
];

const reports = [
  { id: 1, type: 'Spam', reporter: 'User #2341', reported: 'User #5678', date: '2 hours ago', status: 'Pending' },
  { id: 2, type: 'Inappropriate', reporter: 'User #1234', reported: 'Project #890', date: '1 day ago', status: 'Resolved' },
];

const tabLabels = ['overview', 'users', 'projects', 'exchanges', 'reports'];

const statusStyles = {
  Active: { background: '#d1fae5', color: '#16a34a' },
  Pending: { background: '#fef3c7', color: '#ca8a04' },
  Review: { background: '#dbeafe', color: '#2563eb' },
  Resolved: { background: '#ecfccb', color: '#4d7c0f' },
};

function AdminDashboard({ onLogout }) {
  const [activeTab, setActiveTab] = useState('overview');
  const navigate = useNavigate();

  return (
    <div style={{ minHeight: '100vh', background: '#f8fafc', color: '#0f172a' }}>
      <header style={{ background: '#ffffff', borderBottom: '1px solid #e2e8f0', padding: '24px 32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', flexWrap: 'wrap' }}>
          <div>
            <h1 style={{ fontSize: '2rem', margin: 0, letterSpacing: '-0.03em' }}>Admin Dashboard</h1>
            <p style={{ margin: '8px 0 0', color: '#475569' }}>ImpactLink AI platform management</p>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              onClick={() => navigate('/dashboard')}
              style={{ padding: '10px 18px', borderRadius: '999px', border: '1px solid #cbd5e1', background: 'white', color: '#334155', cursor: 'pointer' }}
            >
              Student View
            </button>
            <button
              onClick={onLogout}
              style={{ padding: '10px 18px', borderRadius: '999px', border: '1px solid #fecdd3', background: '#fff1f2', color: '#b91c1c', cursor: 'pointer' }}
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main style={{ padding: '32px' }}>
        <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '32px' }}>
          {stats.map((stat) => (
            <div key={stat.label} style={{ background: 'white', borderRadius: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)', padding: '24px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
                <div style={{ width: 44, height: 44, borderRadius: '16px', background: `${stat.color}22`, display: 'grid', placeItems: 'center', color: stat.color, fontWeight: 700 }}>
                  ✓
                </div>
                <span style={{ color: stat.change.startsWith('+') ? '#16a34a' : '#dc2626', fontWeight: 700 }}>{stat.change}</span>
              </div>
              <p style={{ fontSize: '2rem', fontWeight: 700, margin: '0 0 8px' }}>{stat.value}</p>
              <p style={{ margin: 0, color: '#64748b' }}>{stat.label}</p>
            </div>
          ))}
        </section>

        <section style={{ marginBottom: '28px' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
            {tabLabels.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '10px 20px',
                  borderRadius: '999px',
                  border: activeTab === tab ? '1px solid #8b5cf6' : '1px solid #cbd5e1',
                  background: activeTab === tab ? '#8b5cf6' : 'white',
                  color: activeTab === tab ? 'white' : '#334155',
                  cursor: 'pointer',
                }}
              >
                {tab}
              </button>
            ))}
          </div>
        </section>

        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', flexWrap: 'wrap' }}>
            <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Recent Users</h2>
              <div style={{ marginTop: '20px', display: 'grid', gap: '16px' }}>
                {recentUsers.map((user) => (
                  <div key={user.email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                    <div>
                      <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{user.name}</p>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>{user.email}</p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>{user.joined}</p>
                      <span style={{ marginTop: '8px', display: 'inline-flex', padding: '4px 10px', borderRadius: '999px', background: user.status === 'Active' ? '#dcfce7' : '#fef3c7', color: user.status === 'Active' ? '#15803d' : '#92400e', fontSize: '0.78rem', fontWeight: 700 }}>
                        {user.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}>
              <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Recent Projects</h2>
              <div style={{ marginTop: '20px', display: 'grid', gap: '16px' }}>
                {recentProjects.map((project) => (
                  <div key={project.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                    <div>
                      <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{project.name}</p>
                      <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>By {project.leader} · {project.participants} participants</p>
                    </div>
                    <span style={{ padding: '6px 12px', borderRadius: '999px', background: project.status === 'Active' ? '#dcfce7' : '#dbeafe', color: project.status === 'Active' ? '#15803d' : '#1d4ed8', fontSize: '0.78rem', fontWeight: 700 }}>
                      {project.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'users' && (
          <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>User Accounts</h2>
            <div style={{ marginTop: '20px', display: 'grid', gap: '16px' }}>
              {recentUsers.map((user) => (
                <div key={user.email} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{user.name}</p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>{user.email}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, color: '#475569', fontSize: '0.95rem' }}>Joined {user.joined}</p>
                    <span style={{ marginTop: '8px', display: 'inline-flex', padding: '5px 12px', borderRadius: '999px', background: statusStyles[user.status]?.background || '#e2e8f0', color: statusStyles[user.status]?.color || '#334155', fontSize: '0.8rem', fontWeight: 700 }}>
                      {user.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'projects' && (
          <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Project Pipeline</h2>
            <div style={{ marginTop: '20px', display: 'grid', gap: '16px' }}>
              {recentProjects.map((project) => (
                <div key={project.name} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '16px', alignItems: 'center', padding: '18px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{project.name}</p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>Leader: {project.leader}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ padding: '6px 12px', borderRadius: '999px', background: statusStyles[project.status]?.background || '#e2e8f0', color: statusStyles[project.status]?.color || '#334155', fontSize: '0.8rem', fontWeight: 700 }}>{project.status}</span>
                    <p style={{ margin: '8px 0 0', color: '#475569', fontSize: '0.9rem' }}>{project.participants} participants</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'exchanges' && (
          <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Exchange Activity</h2>
            <p style={{ marginTop: '16px', color: '#64748b' }}>
              Track community exchanges, verify listings, and review quality flags from the marketplace.
            </p>
            <div style={{ marginTop: '24px', display: 'grid', gap: '18px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '18px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                <div>
                  <p style={{ margin: '0 0 6px', fontWeight: 700 }}>Green Exchange Requests</p>
                  <p style={{ margin: 0, color: '#64748b' }}>Review listings for campus solar gear and sustainable supplies.</p>
                </div>
                <span style={{ color: '#2563eb', fontWeight: 700 }}>34 open</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '18px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                <div>
                  <p style={{ margin: '0 0 6px', fontWeight: 700 }}>Exchange Success Rate</p>
                  <p style={{ margin: 0, color: '#64748b' }}>The admin panel ensures transactions stay compliant and eco-friendly.</p>
                </div>
                <span style={{ color: '#16a34a', fontWeight: 700 }}>92%</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'reports' && (
          <div style={{ background: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(15, 23, 42, 0.06)' }}>
            <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Reports</h2>
            <div style={{ marginTop: '20px', display: 'grid', gap: '16px' }}>
              {reports.map((report) => (
                <div key={report.id} style={{ display: 'grid', gridTemplateColumns: '1fr auto', gap: '16px', alignItems: 'center', padding: '18px', borderRadius: '18px', border: '1px solid #e2e8f0' }}>
                  <div>
                    <p style={{ margin: '0 0 4px', fontWeight: 700 }}>{report.type}</p>
                    <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>{report.reporter} reported {report.reported}</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: '0 0 6px', fontSize: '0.9rem', color: '#475569' }}>{report.date}</p>
                    <span style={{ padding: '6px 12px', borderRadius: '999px', background: report.status === 'Resolved' ? '#ecfccb' : '#fef3c7', color: report.status === 'Resolved' ? '#4d7c0f' : '#92400e', fontSize: '0.8rem', fontWeight: 700 }}>
                      {report.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default AdminDashboard;
