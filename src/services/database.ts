import { PrismaClient } from '../generated/prisma';

/**
 * Singleton Prisma Client instance
 * Ensures only one instance of PrismaClient is created
 * 
 * @see https://www.prisma.io/docs/guides/performance-and-optimization/connection-management
 */
class DatabaseService {
  private static instance: PrismaClient;

  /**
   * Get the singleton Prisma Client instance
   * Creates a new instance if it doesn't exist
   */
  public static getInstance(): PrismaClient {
    if (!DatabaseService.instance) {
      DatabaseService.instance = new PrismaClient({
        log: ['query', 'info', 'warn', 'error'],
      });
    }
    return DatabaseService.instance;
  }

  /**
   * Disconnect from the database
   * Should be called when shutting down the application
   */
  public static async disconnect(): Promise<void> {
    if (DatabaseService.instance) {
      await DatabaseService.instance.$disconnect();
    }
  }
}

// Export the singleton instance
export const prisma = DatabaseService.getInstance();

export default DatabaseService;
