import { PrismaClient } from '@prisma/client';
import { CreateCustomerInput } from '@validators/index';

const prisma = new PrismaClient();

export class CustomerRepository {
  async create(organizationId: string, data: CreateCustomerInput) {
    return prisma.customer.create({
      data: {
        ...data,
        organizationId,
      },
    });
  }

  async findById(id: string) {
    return prisma.customer.findUnique({
      where: { id },
      include: {
        residenceAddress: true,
        bankAccounts: true,
        kyc: true,
        creditScore: true,
      },
    });
  }

  async findByEmail(email: string) {
    return prisma.customer.findFirst({
      where: { email },
    });
  }

  async findByPhone(phone: string) {
    return prisma.customer.findFirst({
      where: { phone },
    });
  }

  async findAll(organizationId: string, take = 10, skip = 0) {
    return prisma.customer.findMany({
      where: { organizationId },
      take,
      skip,
      include: {
        kyc: true,
        creditScore: true,
      },
    });
  }

  async update(id: string, data: Partial<CreateCustomerInput>) {
    return prisma.customer.update({
      where: { id },
      data,
    });
  }

  async delete(id: string) {
    return prisma.customer.update({
      where: { id },
      data: { deletedAt: new Date() },
    });
  }
}

export const customerRepository = new CustomerRepository();
