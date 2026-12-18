import mongoose from 'mongoose';
import { PRIORITIES, STATUSES } from '../models/Issue.js';

// Checks :id in the URL is a valid MongoDB ObjectId
export const validateId = (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) {
    return res.status(400).json({ message: 'Invalid issue id' });
  }
  next();
};

// Checks the request body. For POST the title is required; for PUT every field is optional.
export const validateIssue = (req, res, next) => {
  const body = req.body || {};
  const isCreate = req.method === 'POST';
  const errors = [];

  if (isCreate || body.title !== undefined) {
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    if (title.length < 3 || title.length > 100) {
      errors.push('Title is required and must be 3-100 characters');
    }
  }
  if (body.description !== undefined &&
      (typeof body.description !== 'string' || body.description.length > 500)) {
    errors.push('Description must be text up to 500 characters');
  }
  if (body.priority !== undefined && !PRIORITIES.includes(body.priority)) {
    errors.push(`Priority must be one of: ${PRIORITIES.join(', ')}`);
  }
  if (body.status !== undefined && !STATUSES.includes(body.status)) {
    errors.push(`Status must be one of: ${STATUSES.join(', ')}`);
  }
  if (body.assignee !== undefined &&
      (typeof body.assignee !== 'string' || body.assignee.length > 50)) {
    errors.push('Assignee must be text up to 50 characters');
  }

  if (errors.length) return res.status(400).json({ message: 'Validation failed', errors });
  next();
};
