import { z } from 'zod';

export const projectSchema = z.object({
  title: z.string().min(1).max(200).trim(),
  description: z.string().min(1).max(500).trim(),
  longDescription: z.string().max(2000).optional().default(''),
  image: z.string().max(500).optional().default(''),
  tags: z.array(z.string().max(50)).max(20).optional().default([]),
  category: z.enum(['fullstack', 'backend', 'ai-ml', 'opensource']),
  metrics: z
    .array(
      z.object({
        label: z.string().max(100),
        value: z.string().max(100),
      })
    )
    .max(10)
    .optional()
    .default([]),
  links: z
    .object({
      demo: z.string().max(500).optional().default(''),
      github: z.string().max(500).optional().default(''),
      caseStudy: z.string().max(500).optional().default(''),
    })
    .optional()
    .default({}),
  featured: z.boolean().optional().default(false),
  order: z.number().min(0).max(1000).optional().default(0),
});

export const experienceSchema = z.object({
  company: z.string().min(1).max(200).trim(),
  role: z.string().min(1).max(200).trim(),
  startDate: z.string().regex(/^\d{4}-\d{2}$/, 'Format: YYYY-MM'),
  endDate: z
    .string()
    .regex(/^(\d{4}-\d{2})?$/, 'Format: YYYY-MM')
    .optional()
    .default(''),
  location: z.string().min(1).max(200).trim(),
  description: z.string().max(1000).optional().default(''),
  achievements: z.array(z.string().max(500)).max(10).optional().default([]),
  technologies: z.array(z.string().max(50)).max(20).optional().default([]),
  order: z.number().min(0).max(1000).optional().default(0),
});

export const skillSchema = z.object({
  name: z.string().min(1).max(100).trim(),
  category: z.enum(['frontend', 'backend', 'database', 'devops', 'ai-ml']),
  proficiency: z.enum(['expert', 'advanced', 'intermediate']).optional().default('intermediate'),
  years: z.number().min(0).max(50).optional().default(1),
  order: z.number().min(0).max(1000).optional().default(0),
});

export const contactSchema = z.object({
  name: z.string().min(2).max(100).trim(),
  email: z.string().email().max(255).trim(),
  subject: z.enum(['opportunity', 'collaboration', 'general']),
  message: z.string().min(10).max(5000).trim(),
});

export const contactStatusSchema = z.object({
  status: z.enum(['new', 'read', 'replied', 'archived']),
});
