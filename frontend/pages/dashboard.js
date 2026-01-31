import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { dashboardAPI, userAPI, authAPI } from '../utils/api';
import styles from '../styles/Dashboard.module.css';

export default function Dashboard() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState(null);
  const [recentUsers, setRecentUsers] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    const userData = localStorage.getItem('user');

    if (!token || !userData) {
      router.push('/login');
      return;
    }

    setUser(JSON.parse(userData));
    loadDashboardData();
  }, []);

  const loadDashboardData = async () => {
    try {
      const [statsRes, usersRes] = await Promise.all([
        dashboardAPI.getStats(),
        userAPI.getAll(),
      ]);

      setStats(statsRes.data.stats);
      setRecentUsers(statsRes.data.recentUsers);
      setAllUsers(usersRes.data.users);
    } catch (err) {
      setError('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      router.push('/login');
    }
  };

  const getRoleBadgeClass = (role) => {
    const roleMap = {
      SUPER_ADMIN: 'super-admin',
      ADMIN: 'admin',
      USER: 'user',
      NORMAL: 'normal',
    };
    return roleMap[role] || 'normal';
  };

  if (loading) {
    return <div className={styles.loading}>Loading dashboard...</div>;
  }

  return (
    <div className={styles.dashboardContainer}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <div className={styles.sidebarHeader}>
          <h2 className={styles.sidebarTitle}>RBAC System</h2>
          {user && (
            <div className={styles.userInfo}>
              <div>{user.firstName} {user.lastName}</div>
              <div>{user.email}</div>
              <span className={styles.userRole}>{user.role}</span>
            </div>
          )}
        </div>

        <nav>
          <ul className={styles.navMenu}>
            <li className={styles.navItem}>
              <div
                className={`${styles.navLink} ${activeTab === 'overview' ? styles.active : ''}`}
                onClick={() => setActiveTab('overview')}
              >
                Dashboard Overview
              </div>
            </li>
            <li className={styles.navItem}>
              <div
                className={`${styles.navLink} ${activeTab === 'users' ? styles.active : ''}`}
                onClick={() => setActiveTab('users')}
              >
                All Users
              </div>
            </li>
            <li className={styles.navItem}>
              <div
                className={`${styles.navLink} ${activeTab === 'recent' ? styles.active : ''}`}
                onClick={() => setActiveTab('recent')}
              >
                Recent Users
              </div>
            </li>
          </ul>
        </nav>

        <button className={styles.logoutBtn} onClick={handleLogout}>
          Logout
        </button>
      </aside>

      {/* Main Content */}
      <main className={styles.mainContent}>
        {error && <div className={styles.error}>{error}</div>}

        {/* Overview Tab */}
        {activeTab === 'overview' && stats && (
          <>
            <div className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Dashboard Overview</h1>
              <p className={styles.pageSubtitle}>Welcome back, {user?.firstName}</p>
            </div>

            <div className={styles.statsGrid}>
              <div className={`${styles.statCard} ${styles.primary}`}>
                <div className={styles.statLabel}>Total Users</div>
                <div className={styles.statValue}>{stats.totalUsers}</div>
              </div>

              <div className={`${styles.statCard} ${styles.success}`}>
                <div className={styles.statLabel}>Active Users</div>
                <div className={styles.statValue}>{stats.activeUsers}</div>
              </div>

              <div className={`${styles.statCard} ${styles.warning}`}>
                <div className={styles.statLabel}>Inactive Users</div>
                <div className={styles.statValue}>{stats.inactiveUsers}</div>
              </div>

              <div className={`${styles.statCard} ${styles.danger}`}>
                <div className={styles.statLabel}>Super Admins</div>
                <div className={styles.statValue}>{stats.roleDistribution.SUPER_ADMIN || 0}</div>
              </div>
            </div>

            <div className={styles.contentCard}>
              <h2 className={styles.cardTitle}>Role Distribution</h2>
              <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Admins</div>
                  <div className={styles.statValue}>{stats.roleDistribution.ADMIN || 0}</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Users</div>
                  <div className={styles.statValue}>{stats.roleDistribution.USER || 0}</div>
                </div>
                <div className={styles.statCard}>
                  <div className={styles.statLabel}>Normal</div>
                  <div className={styles.statValue}>{stats.roleDistribution.NORMAL || 0}</div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* All Users Tab */}
        {activeTab === 'users' && (
          <>
            <div className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>All Users</h1>
              <p className={styles.pageSubtitle}>Manage system users</p>
            </div>

            <div className={styles.contentCard}>
              <h2 className={styles.cardTitle}>Users List ({allUsers.length})</h2>
              {allUsers.length > 0 ? (
                <table className={styles.usersTable}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Status</th>
                      <th>Created</th>
                    </tr>
                  </thead>
                  <tbody>
                    {allUsers.map((u) => (
                      <tr key={u.id}>
                        <td>{u.firstName} {u.lastName}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className={`${styles.roleBadge} ${styles[getRoleBadgeClass(u.role)]}`}>
                            {u.role}
                          </span>
                        </td>
                        <td>
                          <span className={`${styles.statusBadge} ${u.isActive ? styles.active : styles.inactive}`}>
                            {u.isActive ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className={styles.emptyState}>
                  <div className={styles.emptyStateIcon}>📋</div>
                  <p>No users found</p>
                </div>
              )}
            </div>
          </>
        )}

        {/* Recent Users Tab */}
        {activeTab === 'recent' && (
          <>
            <div className={styles.pageHeader}>
              <h1 className={styles.pageTitle}>Recent Users</h1>
              <p className={styles.pageSubtitle}>Latest registered users</p>
            </div>

            <div className={styles.contentCard}>
              <h2 className={styles.cardTitle}>Recently Joined</h2>
              {recentUsers.length > 0 ? (
                <table className={styles.usersTable}>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Role</th>
                      <th>Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {recentUsers.map((u) => (
                      <tr key={u.id}>
                        <td>{u.firstName} {u.lastName}</td>
                        <td>{u.email}</td>
                        <td>
                          <span className={`${styles.roleBadge} ${styles[getRoleBadgeClass(u.role)]}`}>
                            {u.role}
                          </span>
                        </td>
                        <td>{new Date(u.createdAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <div className={styles.emptyState}>
                  <div className={styles.emptyStateIcon}>👥</div>
                  <p>No recent users</p>
                </div>
              )}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
