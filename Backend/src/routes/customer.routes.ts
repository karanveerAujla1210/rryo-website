import { Router } from 'express';
import { authMiddleware } from '@middlewares/auth';
import { customerController } from '@controllers/customer.controller';

const router = Router();

/**
 * @route POST /api/v1/customers
 * @desc Create a new customer
 * @access Private
 */
router.post('/', authMiddleware, (req, res) => customerController.createCustomer(req as any, res));

/**
 * @route GET /api/v1/customers
 * @desc Get all customers
 * @access Private
 */
router.get('/', authMiddleware, (req, res) => customerController.getCustomers(req as any, res));

/**
 * @route GET /api/v1/customers/:id
 * @desc Get customer by ID
 * @access Private
 */
router.get('/:id', authMiddleware, (req, res) => customerController.getCustomer(req as any, res));

/**
 * @route PUT /api/v1/customers/:id
 * @desc Update customer
 * @access Private
 */
router.put('/:id', authMiddleware, (req, res) => customerController.updateCustomer(req as any, res));

/**
 * @route DELETE /api/v1/customers/:id
 * @desc Delete customer
 * @access Private
 */
router.delete('/:id', authMiddleware, (req, res) => customerController.deleteCustomer(req as any, res));

export default router;
