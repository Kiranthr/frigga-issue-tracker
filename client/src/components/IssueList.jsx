export default function IssueList({ issues, hasActiveFilters, onEdit, onDelete, onStatusChange }) {
  if (issues.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-illustration" aria-hidden="true">☀</div>
        <h3>{hasActiveFilters ? 'No issues match your filters' : 'No issues yet. Add your first issue.'}</h3>
        {hasActiveFilters && <p>Try adjusting your filters.</p>}
      </div>
    );
  }

  return (
    <div className="list">
      {issues.map((issue) => (
        <div className="card issue" key={issue._id}>
          <div className="issue-head">
            <div className="issue-title-wrap">
              <span className={`status-dot ${issue.status === 'Done' ? 'is-done' : issue.status === 'In Progress' ? 'is-progress' : ''}`} aria-hidden="true" />
              <h3>{issue.title}</h3>
            </div>
            <span className={`badge priority-${issue.priority.toLowerCase()}`}>{issue.priority}</span>
          </div>
          {issue.description && <p>{issue.description}</p>}
          <div className="meta">
            <span className="assignee"><span className="avatar" aria-hidden="true">{issue.assignee ? issue.assignee.charAt(0).toUpperCase() : '—'}</span>{issue.assignee || 'Unassigned'}</span>
            <span className="issue-date">{new Date(issue.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="issue-actions">
            <span className={`status-label ${issue.status === 'Done' ? 'status-done' : issue.status === 'In Progress' ? 'status-progress' : 'status-open'}`}>{issue.status}</span>
            <div className="issue-buttons">
              <label className="sr-only" htmlFor={`status-${issue._id}`}>Change status for {issue.title}</label>
              <select id={`status-${issue._id}`} className="status-select" value={issue.status} onChange={(e) => onStatusChange(issue, e.target.value)}>
                <option>Open</option><option>In Progress</option><option>Done</option>
              </select>
              <button className="icon-button" type="button" onClick={() => onEdit(issue)} aria-label={`Edit ${issue.title}`} title="Edit">✎</button>
              <button className="icon-button delete-button" type="button" onClick={() => onDelete(issue)} aria-label={`Delete ${issue.title}`} title="Delete">×</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
