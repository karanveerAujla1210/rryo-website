import { PrismaClient } from '@prisma/client';
import { CreateLoanInput } from '@validators/index';
import logger from '@config/logger';

const prisma = new PrismaClient();

export class LoanRepository {
  async create(customerId: string, organizationId: string, data: CreateLoanInput) {
    const emi = this.calculateEMI(data.principalAmount, data.interestRate, data.tenure);
    const totalAmount = emi * data.tenure;

    return prisma.loan.create({
      data: {
        customerId,
        organizationId,
        loanType: data.loanType,
        principalAmount: data.principalAmount,
        interestRate: data.interestRate,
        tenure: data.tenure,
        emi,
        totalAmount,
      },
    });
  }

  async findById(id: string) {
    return prisma.loan.findUnique({
      where: { id },
      include: {
        customer: true,
        emis: true,
        payments: true,
        documents: true,
      },
    });
  }

  async findAll(organizationId: string, status?: string, take = 10, skip = 0) {
    return prisma.loan.findMany({
      where: {
        organizationId,
        ...(status && { status }),
      },
      take,
      skip,
      include: {
        customer: true,
      },
    });
  }

  async update(id: string, data: Partial<CreateLoanInput>) {
    return prisma.loan.update({
      where: { id },
      data,
    });
  }

  async approve(id: string, approvedAmount: number, approvedBy: string) {
    return prisma.loan.update({
      where: { id },
      data: {
        status: 'APPROVED',
        approvedAmount,
        approvedAt: new Date(),
        approvedBy,
      },
    });
  }

  async reject(id: string, reason: string, rejectedBy: string) {
    return prisma.loan.update({
      where: { id },
      data: {
        status: 'REJECTED',
        rejectionReason: reason,
        rejectedAt: new Date(),
        approvedBy: rejectedBy,
      },
    });
  }

  async disburse(id: string, disbursementDate: Date) {
    return prisma.loan.update({
      where: { id },
      data: {
        status: 'DISBURSED',
        disbursementDate,
      },
    });
  }

  private calculateEMI(principal: number, annualRate: number, months: number): number {
    const monthlyRate = annualRate / 12 / 100;
    if (monthlyRate === 0) return principal / months;

    const emi =
      (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
      (Math.pow(1 + monthlyRate, months) - 1);

    return Math.round(emi * 100) / 100;
  }
}

export const loanRepository = new LoanRepository();
