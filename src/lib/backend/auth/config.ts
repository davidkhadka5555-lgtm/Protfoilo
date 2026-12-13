import { NextAuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import bcrypt from 'bcryptjs';
import { connectToDatabase } from '@/lib/backend/db';
import Admin from '@/lib/backend/models/Admin';
import { checkRateLimit } from '@/lib/backend/api/rate-limit';
import { getClientIp } from '@/lib/backend/api/request';

declare module 'next-auth' {
  interface User {
    id: string;
    role: string;
  }
  interface Session {
    user: {
      id: string;
      email: string;
      name: string;
      role: string;
    };
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    role: string;
    id: string;
  }
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials, req) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        // Slow down password guessing: 10 attempts per IP every 15 minutes.
        // The limiter is in memory, so each server instance counts separately.
        const headers = req?.headers ?? {};
        const ip = getClientIp({
          get: (name) => {
            const value = headers[name];
            return Array.isArray(value) ? value[0] ?? null : value ?? null;
          },
        });
        if (!checkRateLimit(`login:${ip}`, 10, 15 * 60 * 1000).allowed) {
          console.warn('Admin login rate limit reached');
          return null;
        }

        try {
          await connectToDatabase();

          const admin = await Admin.findOne({
            email: credentials.email.toLowerCase().trim(),
          })
            .select('+password')
            .lean();

          if (!admin || !admin.password) {
            return null;
          }

          const isPasswordValid = await bcrypt.compare(
            credentials.password,
            admin.password
          );

          if (!isPasswordValid) {
            return null;
          }

          return {
            id: admin._id.toString(),
            email: admin.email,
            name: admin.name,
            role: admin.role,
          };
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      },
    }),
  ],
  session: {
    strategy: 'jwt',
    maxAge: 24 * 60 * 60,
  },
  pages: {
    signIn: '/admin/login',
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = user.role;
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.role = token.role;
        session.user.id = token.id;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
};
