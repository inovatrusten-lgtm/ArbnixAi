import { z } from 'zod';
import { insertProfileSchema, insertMessageSchema, profiles, messages } from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
  unauthorized: z.object({
    message: z.string(),
  }),
};

export const api = {
  user: {
    getProfile: {
      method: 'GET' as const,
      path: '/api/user/profile-data', // distinct from auth /api/auth/user
      responses: {
        200: z.custom<any>(), // Returns combined auth user + profile data
        404: errorSchemas.notFound,
      },
    },
    updateProfile: { // For updating personal details
      method: 'PATCH' as const,
      path: '/api/user/profile-data',
      input: insertProfileSchema.partial(),
      responses: {
        200: z.custom<any>(),
        400: errorSchemas.validation,
      },
    },
  },
  admin: {
    listUsers: {
      method: 'GET' as const,
      path: '/api/admin/users',
      responses: {
        200: z.array(z.custom<any>()), // List of users with profiles
        403: errorSchemas.unauthorized,
      },
    },
    updateUser: {
      method: 'PATCH' as const,
      path: '/api/admin/users/:id',
      input: insertProfileSchema.partial(),
      responses: {
        200: z.custom<any>(),
        403: errorSchemas.unauthorized,
        404: errorSchemas.notFound,
      },
    },
    getSupportThreads: {
      method: 'GET' as const,
      path: '/api/admin/support/threads',
      responses: {
        200: z.array(z.custom<any>()), // Custom type for thread summary
        403: errorSchemas.unauthorized,
      },
    },
    getThreadMessages: {
      method: 'GET' as const,
      path: '/api/admin/support/threads/:userId',
      responses: {
        200: z.array(z.custom<typeof messages.$inferSelect>()),
        403: errorSchemas.unauthorized,
      },
    },
    replySupport: {
      method: 'POST' as const,
      path: '/api/admin/support/reply',
      input: z.object({
        userId: z.string(), // Target user
        text: z.string(),
      }),
      responses: {
        201: z.custom<typeof messages.$inferSelect>(),
        403: errorSchemas.unauthorized,
      },
    },
  },
  support: {
    getHistory: {
      method: 'GET' as const,
      path: '/api/support/history',
      responses: {
        200: z.array(z.custom<typeof messages.$inferSelect>()),
      },
    },
    sendMessage: {
      method: 'POST' as const,
      path: '/api/support/message',
      input: z.object({
        text: z.string(),
      }),
      responses: {
        201: z.custom<typeof messages.$inferSelect>(),
      },
    },
  },
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
