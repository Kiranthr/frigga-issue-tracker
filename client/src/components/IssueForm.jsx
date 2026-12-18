import { useState, useEffect } from 'react';

const empty = { title: '', description: '', priority: 'Medium', status: 'Open', assignee: '' };

export default function IssueForm({ editing, onSubmit, onCancel }) {
  const [form, setForm] = useState(empty);
  const [error, setError] = useState('');

  // When "Edit" is clicked, fill the form with that issue
  useEffect(() => {
    setForm(editing ? { ...empty, ...editing } : empty);
    setError('');
  }, [editing]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.title.trim().length < 3) {
      setError('Title must be at least 3 characters');
      return;
    }
    setError('');
    const ok = await onSubmit({
      title: form.title,
      description: form.description,
      priority: form.priority,
      status: form.status,
      assignee: form.assignee,
    });
    if (ok && !editing) setForm(empty);
  };

  return (
    <form className="card form" onSubmit={handleSubmit}>
      <div className="form-heading">
        <span className="form-icon" aria-hidden="true">{editing ? '✎' : '+'}</span>
        <div>
          <p className="eyebrow">{editing ? 'MAKE AN UPDATE' : 'ADD TO THE BOARD'}</p>
          <h2>{editing ? 'Edit issue' : 'New issue'}</h2>
        </div>
      </div>
      <label htmlFor="issue-title">Title <span className="required">*</span>
        <input id="issue-title" value={form.title} onChange={set('title')} maxLength={100} minLength={3} required placeholder="e.g. Login button not working" />
      </label>
      <label htmlFor="issue-description">Description
        <textarea id="issue-description" value={form.description} onChange={set('description')} maxLength={500} rows={4} placeholder="Add a few details to help your team…" />
        <span className="field-hint">{form.description.length}/500 characters</span>
      </label>
      <div className="row">
        <label htmlFor="issue-priority">Priority
          <select id="issue-priority" value={form.priority} onChange={set('priority')}>
            <option>Low</option><option>Medium</option><option>High</option>
          </select>
        </label>
        <label htmlFor="issue-status">Status
          <select id="issue-status" value={form.status} onChange={set('status')}>
            <option>Open</option><option>In Progress</option><option>Done</option>
          </select>
        </label>
      </div>
      <label htmlFor="issue-assignee">Assignee
        <input id="issue-assignee" value={form.assignee} onChange={set('assignee')} maxLength={50} placeholder="Name (optional)" />
      </label>
      {error && <p className="error">{error}</p>}
      <div className="form-actions">
        <button type="submit" className="primary">{editing ? 'Save changes' : 'Add issue'} <span aria-hidden="true">↗</span></button>
        {editing && <button type="button" className="button-quiet" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
