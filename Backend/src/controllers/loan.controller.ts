import { Response } from 'express';
import { AuthRequest } from '@middlewares/auth';
import { loanService } from '@services/loan.service';
import { CreateLoanSchema } from '@validators/index';
import logger from '@config/logger';

export class LoanController {
  async createLoan(req: AuthRequest, res: Response) {
    try {
      const body = CreateLoanSchema.parse(req.body);

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const loan = await loanService.createLoan(body.customerId, req.user.id, body);

      res.status(201).json({
        success: true,
        message: 'Loan created successfully',
        data: loan,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error creating loan',
      });
    }
  }

  async getLoan(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const loan = await loanService.getLoan(id);

      res.status(200).json({
        success: true,
        data: loan,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(404).json({
        success: false,
        message: error.message || 'Loan not found',
      });
    }
  }

  async getLoans(req: AuthRequest, res: Response) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 10;
      const status = req.query.status as string;

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const loans = await loanService.getLoans(req.user.id, status, page, limit);

      res.status(200).json({
        success: true,
        data: loans,
        page,
        limit,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(500).json({
        success: false,
        message: error.message || 'Error fetching loans',
      });
    }
  }

  async approveLoan(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { approvedAmount } = req.body;

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const loan = await loanService.approveLoan(id, approvedAmount, req.user.id);

      res.status(200).json({
        success: true,
        message: 'Loan approved successfully',
        data: loan,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error approving loan',
      });
    }
  }

  async rejectLoan(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { reason } = req.body;

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const loan = await loanService.rejectLoan(id, reason, req.user.id);

      res.status(200).json({
        success: true,
        message: 'Loan rejected successfully',
        data: loan,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error rejecting loan',
      });
    }
  }

  async disburseLoan(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { disbursementDate } = req.body;

      if (!req.user?.id) {
        return res.status(401).json({
          success: false,
          message: 'User not authenticated',
        });
      }

      const loan = await loanService.disburseLoan(id, new Date(disbursementDate));

      res.status(200).json({
        success: true,
        message: 'Loan disbursed successfully',
        data: loan,
      });
    } catch (error: any) {
      logger.error(`Controller error: ${error.message}`);
      res.status(400).json({
        success: false,
        message: error.message || 'Error disbursing loan',
      });
    }
  }
}

export const loanController = new LoanController();
