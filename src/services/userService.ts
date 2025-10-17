import { User } from '../generated/prisma';
import { prisma } from './database';
import { hashPassword } from './passwordService';

// User Service - Handles all user-related database operations

// User data for other service use
export type UserType = Partial<User>

//User without password (for safe responses)
export type UserWithoutPassword = Omit<User, 'password'>;


// User data transfer object for creation
export interface CreateUserDto {
  username: string;
  email: string;
  password: string;
}

// Create a new user
export const createUser = async(data: CreateUserDto): Promise<User> => {
    try {
        const hashedPassword = await hashPassword(data.password)
      const user = await prisma.user.create({
        data: {
          username: data.username,
          email: data.email,
          password: hashedPassword,
        },
      });
      return user;
    } catch (error: any) {
      // Handle Prisma unique constraint violation
      if (error.code === 'P2002') {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

 
// Get all users
export const getAllUsers = async (includeInactive: boolean = false): Promise<UserWithoutPassword[]> => {
    const users = await prisma.user.findMany({
      where: includeInactive ? undefined : { isActive: true },
      select: {
        id: true,
        username: true,
        email: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        // Exclude password from results
      },
    });
    return users as UserWithoutPassword[];
  }

// Get a user by ID
export const getUserById = async (id: number): Promise<UserWithoutPassword | null> => {
    const user = await prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        // Exclude password from results
      },
    });
    return user as UserWithoutPassword | null;
  }

// Get a user by Email
export const getUserByEmail = async (email: string): Promise<User | null> => {
    const user = await prisma.user.findUnique({
        where: { email },
        select: {
        id: true,
        username: true,
        email: true,
        isActive: true,
        createdAt: true,
        updatedAt: true,
        password: true
      },
    });
    return user as User | null

}



