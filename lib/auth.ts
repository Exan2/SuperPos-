import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export interface User {
  id: string;
  username: string;
  email: string;
  password: string; // Hashed
  role: 'admin' | 'manager' | 'cashier';
  firstName: string;
  lastName: string;
  isActive: boolean;
  lastLogin?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  user?: Omit<User, 'password'>;
  token?: string;
  error?: string;
}

export interface UserSession {
  user: Omit<User, 'password'>;
  token: string;
  expiresAt: Date;
}

// Role-based permissions
export const rolePermissions = {
  admin: {
    canViewDashboard: true,
    canManageProducts: true,
    canManageInventory: true,
    canManageCustomers: true,
    canViewReports: true,
    canManageUsers: true,
    canManageSettings: true,
    canProcessTransactions: true,
    canViewAllTransactions: true,
    canDeleteTransactions: true,
    canManageBackups: true
  },
  manager: {
    canViewDashboard: true,
    canManageProducts: true,
    canManageInventory: true,
    canManageCustomers: true,
    canViewReports: true,
    canManageUsers: false,
    canManageSettings: false,
    canProcessTransactions: true,
    canViewAllTransactions: true,
    canDeleteTransactions: false,
    canManageBackups: false
  },
  cashier: {
    canViewDashboard: true,
    canManageProducts: false,
    canManageInventory: false,
    canManageCustomers: false,
    canViewReports: false,
    canManageUsers: false,
    canManageSettings: false,
    canProcessTransactions: true,
    canViewAllTransactions: false,
    canDeleteTransactions: false,
    canManageBackups: false
  }
};

// JWT secret (in production, use environment variable)
const JWT_SECRET = 'superpos-secret-key-change-in-production';
const JWT_EXPIRES_IN = '8h'; // 8 hours

// Hash password
export async function hashPassword(password: string): Promise<string> {
  const saltRounds = 12;
  return await bcrypt.hash(password, saltRounds);
}

// Verify password
export async function verifyPassword(password: string, hashedPassword: string): Promise<boolean> {
  return await bcrypt.compare(password, hashedPassword);
}

// Generate JWT token
export function generateToken(user: Omit<User, 'password'>): string {
  return jwt.sign(
    { 
      userId: user.id, 
      username: user.username, 
      role: user.role 
    },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN }
  );
}

// Verify JWT token
export function verifyToken(token: string): { userId: string; username: string; role: string } | null {
  try {
    const decoded = jwt.verify(token, JWT_SECRET) as any;
    return {
      userId: decoded.userId,
      username: decoded.username,
      role: decoded.role
    };
  } catch (error) {
    return null;
  }
}

// Check if user has permission
export function hasPermission(userRole: User['role'], permission: keyof typeof rolePermissions.admin): boolean {
  return rolePermissions[userRole][permission];
}

// Get user display name
export function getUserDisplayName(user: User): string {
  return `${user.firstName} ${user.lastName}`;
}

// Get user initials
export function getUserInitials(user: User): string {
  return `${user.firstName.charAt(0)}${user.lastName.charAt(0)}`.toUpperCase();
}

// Default users for initial setup
export const defaultUsers: Omit<User, 'id' | 'createdAt' | 'updatedAt'>[] = [
  {
    username: 'admin',
    email: 'admin@superpos.com',
    password: '', // Will be hashed during setup
    role: 'admin',
    firstName: 'System',
    lastName: 'Administrator',
    isActive: true
  },
  {
    username: 'manager',
    email: 'manager@superpos.com',
    password: '', // Will be hashed during setup
    role: 'manager',
    firstName: 'Store',
    lastName: 'Manager',
    isActive: true
  },
  {
    username: 'cashier',
    email: 'cashier@superpos.com',
    password: '', // Will be hashed during setup
    role: 'cashier',
    firstName: 'Store',
    lastName: 'Cashier',
    isActive: true
  }
];

// Default passwords (users should change these)
export const defaultPasswords = {
  admin: 'admin123',
  manager: 'manager123',
  cashier: 'cashier123'
};

// Validate user role
export function isValidRole(role: string): role is User['role'] {
  return ['admin', 'manager', 'cashier'].includes(role);
}

// Validate username format
export function isValidUsername(username: string): boolean {
  // Username should be 3-20 characters, alphanumeric and underscores only
  const usernameRegex = /^[a-zA-Z0-9_]{3,20}$/;
  return usernameRegex.test(username);
}

// Validate email format
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate password strength
export function isValidPassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  
  if (password.length < 6) {
    errors.push('Password must be at least 6 characters long');
  }
  
  if (!/[A-Z]/.test(password)) {
    errors.push('Password must contain at least one uppercase letter');
  }
  
  if (!/[a-z]/.test(password)) {
    errors.push('Password must contain at least one lowercase letter');
  }
  
  if (!/[0-9]/.test(password)) {
    errors.push('Password must contain at least one number');
  }
  
  return {
    valid: errors.length === 0,
    errors
  };
}
