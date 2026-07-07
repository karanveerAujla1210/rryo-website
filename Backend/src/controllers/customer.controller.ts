import { Response } from 'express';
import { AuthRequest } from '@middlewares/auth';
import { customerService } from '@services/customer.service';
import { CreateCustomerSchema } from '@validators/index';
import logger from '@config/logger';

export class CustomerController {
  async createCustomer(req: AuthRequest, res: Response) {
    try {
      const body = CreateCustomerSchema.parse(req.body);

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const customer = await customerService.createCustomer(req.user.id, body);

      res.status(201).json({
        success: true,
        message: 'Customer created successfully',
        data: customer,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error creating customer',
      });
    }
  }

  async getCustomer(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const customer = await customerService.getCustomer(id);

      res.status(200).json({
        success: true,
        data: customer,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(404).json({
        success: false,
        message: error.message || 'Customer not found',
      });
    }
  }

  async getCustomers(req: AuthRequest, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const customers = await customerService.getCustomers(req.user.id, page, limit);

      res.status(200).json({
        success: true,
        data: customers,
        page,
        limit,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(500).json({
        success: false,
        message: error.message || 'Error fetching customers',
      });
    }
  }

  async updateCustomer(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const body = CreateCustomerSchema.partial().parse(req.body);

      const customer = await customerService.updateCustomer(id, body);

      res.status(200).json({
        success: true,
        message: 'Customer updated successfully',
        data: customer,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error updating customer',
      });
    }
  }

  async deleteCustomer(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;

      const customer = await customerService.deleteCustomer(id);

      res.status(200).json({
        success: true,
        message: 'Customer deleted successfully',
        data: customer,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error deleting customer',
      });
    }
  }
}

export const customerController = new CustomerController();
