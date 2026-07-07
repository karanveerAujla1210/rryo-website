import { customerRepository } from '@repositories/customer.repository';
import { CreateCustomerInput } from '@validators/index';
import logger from '@config/logger';

export class CustomerService {
  async createCustomer(organizationId: string, data: CreateCustomerInput) {
    try {
      const existingCustomer = await customerRepository.findByEmail(data.email);
      if (existingCustomer) {
        throw new Error('Customer with this email already exists');
      }

      const customer = await customerRepository.create(organizationId, data);
      logger.info(`Customer created: ${customer.id}`);
      return customer;
    } catch (error) {
      logger.error(`Error creating customer: ${error}`);
      throw error;
    }
  }

  async getCustomer(id: string) {
    try {
      const customer = await customerRepository.findById(id);
      if (!customer) {
        throw new Error('Customer not found');
      }
      return customer;
    } catch (error) {
      logger.error(`Error fetching customer: ${error}`);
      throw error;
    }
  }

  async getCustomers(organizationId: string, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;
      const customers = await customerRepository.findAll(organizationId, limit, skip);
      return customers;
    } catch (error) {
      logger.error(`Error fetching customers: ${error}`);
      throw error;
    }
  }

  async updateCustomer(id: string, data: Partial<CreateCustomerInput>) {
    try {
      const customer = await customerRepository.update(id, data);
      logger.info(`Customer updated: ${id}`);
      return customer;
    } catch (error) {
      logger.error(`Error updating customer: ${error}`);
      throw error;
    }
  }

  async deleteCustomer(id: string) {
    try {
      const customer = await customerRepository.delete(id);
      logger.info(`Customer deleted: ${id}`);
      return customer;
    } catch (error) {
      logger.error(`Error deleting customer: ${error}`);
      throw error;
    }
  }
}

export const customerService = new CustomerService();
