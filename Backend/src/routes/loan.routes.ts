import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth';
import { loanController } from '@controllers/loan.controller';

const router = Router();

/**
 * @route POST /api/v1/loans
 * @desc Create a new loan
 * @access Private
 */
router.post('/', authMiddleware, (req, res) => loanController.createLoan(req as any, res));

/**
 * @route GET /api/v1/loans
 * @desc Get all loans
 * @access Private
 */
router.get('/', authMiddleware, (req, res) => loanController.getLoans(req as any, res));

/**
 * @route GET /api/v1/loans/:id
 * @desc Get loan by ID
 * @access Private
 */
router.get('/:id', authMiddleware, (req, res) => loanController.getLoan(req as any, res));

/**
 * @route POST /api/v1/loans/:id/approve
 * @desc Approve loan
 * @access Private
 */
router.post('/:id/approve', authMiddleware, (req, res) => loanController.approveLoan(req as any, res));

/**
 * @route POST /api/v1/loans/:id/reject
 * @desc Reject loan
 * @access Private
 */
router.post('/:id/reject', authMiddleware, (req, res) => loanController.rejectLoan(req as any, res));

/**
 * @route POST /api/v1/loans/:id/disburse
 * @desc Disburse loan
 * @access Private
 */
router.post('/:id/disburse', authMiddleware, (req, res) => loanController.disburseLoan(req as any, res));

export default router;
