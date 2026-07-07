import { loanRepository } from '@repositories/loan.repository';
import { CreateLoanInput } from '@validators/index';
import logger from '@config/logger';

export class LoanService {
  async createLoan(customerId: string, organizationId: string, data: CreateLoanInput) {
    try {
      const loan = await loanRepository.create(customerId, organizationId, data);
      logger.info(`Loan created: ${loan.id}`);
      return loan;
    } catch (error) {
      logger.error(`Error creating loan: ${error}`);
      throw error;
    }
  }

  async getLoan(id: string) {
    try {
      const loan = await loanRepository.findById(id);
      if (!loan) {
        throw new Error('Loan not found');
      }
      return loan;
    } catch (error) {
      logger.error(`Error fetching loan: ${error}`);
      throw error;
    }
  }

  async getLoans(organizationId: string, status?: string, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const loans = await loanRepository.findAll(organizationId, status, limit, skip);
      return loans;
    } catch (error) {
      logger.error(`Error fetching loans: ${error}`);
      throw error;
    }
  }

  async approveLoan(id: string, approvedAmount: number, approvedBy: string) {
    try {
      const loan = await loanRepository.approve(id, approvedAmount, approvedBy);
      logger.info(`Loan approved: ${id}`);
      return loan;
    } catch (error) {
      logger.error(`Error approving loan: ${error}`);
      throw error;
    }
  }

  async rejectLoan(id: string, reason: string, rejectedBy: string) {
    try {
      const loan = await loanRepository.reject(id, reason, rejectedBy);
      logger.info(`Loan rejected: ${id}`);
      return loan;
    } catch (error) {
      logger.error(`Error rejecting loan: ${error}`);
      throw error;
    }
  }

  async disburseLoan(id: string, disbursementDate: Date) {
    try {
      const loan = await loanRepository.disburse(id, disbursementDate);
      logger.info(`Loan disbursed: ${id}`);
      return loan;
    } catch (error) {
      logger.error(`Error disbursing loan: ${error}`);
      throw error;
    }
  }
}

export const loanService = new LoanService();
