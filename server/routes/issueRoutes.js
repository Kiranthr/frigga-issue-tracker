import { Router } from 'express';
import { getIssues, getStats, getIssue, createIssue, updateIssue, deleteIssue } from '../controllers/issueController.js';
import { validateId, validateIssue } from '../middleware/validate.js';

const router = Router();

router.get('/', getIssues);
router.get('/stats/summary', getStats); // must be above '/:id'
router.post('/', validateIssue, createIssue);
router.get('/:id', validateId, getIssue);
router.put('/:id', validateId, validateIssue, updateIssue);
router.delete('/:id', validateId, deleteIssue);

export default router;
