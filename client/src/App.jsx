import { useState, useEffect, useCallback } from 'react';
import { fetchIssues, fetchStats, createIssue, updateIssue, deleteIssue, errorMessage } from './api/issues';
import IssueForm from './components/IssueForm';
import IssueList from './components/IssueList';
import Filters from './components/Filters';
import Stats from './components/Stats';

export default function App() {
  const [issues, setIssues] = useState([]);
  const [stats, setStats] = useState({});
  const [filters, setFilters] = useState({ search: '', status: '', priority: '' });
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = Object.fromEntries(Object.entries(filters).filter(([, value]) => value));
      const [list, summary] = await Promise.all([fetchIssues(params), fetchStats()]);
      setIssues(list);
      setStats(summary);
      setError('');
    } catch (err) {
      setError(errorMessage(err));
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timeout = setTimeout(load, 300);
    return () => clearTimeout(timeout);
  }, [load]);

  const run = async (action) => {
    try {
      await action();
      await load();
      return true;
    } catch (err) {
      setError(errorMessage(err));
      return false;
    }
  };

  const handleSubmit = (data) =>
    run(async () => {
      if (editing) {
        await updateIssue(editing._id, data);
        setEditing(null);
      } else {
        await createIssue(data);
      }
    });

  const handleDelete = (issue) => {
    if (window.confirm(`Delete "${issue.title}"?`)) run(() => deleteIssue(issue._id));
  };

  const handleStatusChange = (issue, status) => run(() => updateIssue(issue._id, { status }));

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <a className="brand" href="/" aria-label="Issue Tracker home">
            <span className="brand-mark" aria-hidden="true">✓</span>
            <span>Issue<span className="brand-light"> Tracker</span></span>
          </a>
          <span className="topbar-note"><span className="online-dot" /> Workspace overview</span>
        </div>
      </header>

      <main className="container">
        <section className="intro">
          <div>
            <p className="eyebrow">YOUR TEAM WORKSPACE</p>
            <h1>Keep the work moving.</h1>
            <p className="intro-copy">A clear view of the bugs and tasks your team is working on.</p>
          </div>
          <div className="intro-decoration" aria-hidden="true">
            <span>✦</span>
            <span>↗</span>
            <span>•</span>
          </div>
        </section>

        {error && (
          <div className="banner" role="alert">
            <span className="banner-icon" aria-hidden="true">!</span>
            <span>{error}</span>
          </div>
        )}

        <Stats stats={stats} />

        <div className="layout">
          <IssueForm editing={editing} onSubmit={handleSubmit} onCancel={() => setEditing(null)} />
          <section className="issues-panel" aria-label="Issues">
            <div className="section-heading">
              <div>
                <p className="eyebrow">TEAM BOARD</p>
                <h2>Issues <span className="issue-count">{issues.length}</span></h2>
              </div>
              <span className="board-caption">Organize, prioritize, and get things done.</span>
            </div>
            <Filters filters={filters} onChange={setFilters} />
            {loading ? (
              <div className="loading-state" role="status" aria-live="polite">
                <span className="spinner" aria-hidden="true" />
                <span>Loading your issues…</span>
              </div>
            ) : (
              <IssueList
                issues={issues}
                hasActiveFilters={Object.values(filters).some(Boolean)}
                onEdit={(issue) => {
                  setEditing(issue);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onDelete={handleDelete}
                onStatusChange={handleStatusChange}
              />
            )}
          </section>
        </div>
        <footer className="page-footer">Small steps, steady progress. <span aria-hidden="true">✦</span></footer>
      </main>
    </div>
  );
}
