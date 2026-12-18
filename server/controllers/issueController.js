import Issue from '../models/Issue.js';

const escapeRegex = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const FIELDS = ['title', 'description', 'priority', 'status', 'assignee'];
const pick = (body) => Object.fromEntries(FIELDS.filter((f) => body[f] !== undefined).map((f) => [f, body[f]]));

// GET /api/issues?status=&priority=&search=
export const getIssues = async (req, res, next) => {
  try {
    const { status, priority, search } = req.query;
    const filter = {};
    if (typeof status === 'string' && status) filter.status = status;
    if (typeof priority === 'string' && priority) filter.priority = priority;
    if (typeof search === 'string' && search.trim()) {
      filter.title = { $regex: escapeRegex(search.trim()), $options: 'i' };
    }
    const issues = await Issue.find(filter).sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) { next(err); }
};

// GET /api/issues/stats/summary
export const getStats = async (req, res, next) => {
  try {
    const rows = await Issue.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const stats = { Open: 0, 'In Progress': 0, Done: 0, total: 0 };
    rows.forEach((r) => { stats[r._id] = r.count; stats.total += r.count; });
    res.json(stats);
  } catch (err) { next(err); }
};

// GET /api/issues/:id
export const getIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findById(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (err) { next(err); }
};

// POST /api/issues
export const createIssue = async (req, res, next) => {
  try {
    const issue = await Issue.create(pick(req.body));
    res.status(201).json(issue);
  } catch (err) { next(err); }
};

// PUT /api/issues/:id
export const updateIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndUpdate(req.params.id, pick(req.body), {
      new: true,
      runValidators: true,
    });
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json(issue);
  } catch (err) { next(err); }
};

// DELETE /api/issues/:id
export const deleteIssue = async (req, res, next) => {
  try {
    const issue = await Issue.findByIdAndDelete(req.params.id);
    if (!issue) return res.status(404).json({ message: 'Issue not found' });
    res.json({ message: 'Issue deleted' });
  } catch (err) { next(err); }
};
