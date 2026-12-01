import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 작업 / 프로젝트
const works = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),                       // 한국어 제목
      titleEn: z.string().optional(),          // 영어 제목
      date: z.coerce.date(),                   // 날짜 (정렬 기준)
      category: z.string().default('프로젝트'), // 전시, 프로젝트, 출판, 협업 ...
      cover: image().optional(),               // 목록에서 마우스를 올리면 보이는 대표 이미지
      summary: z.string().optional(),
      summaryEn: z.string().optional(),
      place: z.string().optional(),            // 장소
      credits: z.string().optional(),          // 함께한 사람, 역할 등
      tags: z.array(z.coerce.string()).default([]),
      draft: z.boolean().default(false),       // true면 사이트에 안 보임
    }),
});

// 글 / 에세이
const writing = defineCollection({
  loader: glob({ pattern: '*/index.md', base: './src/content/writing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      titleEn: z.string().optional(),
      date: z.coerce.date(),
      category: z.string().default('에세이'),
      cover: image().optional(),
      summary: z.string().optional(),
      summaryEn: z.string().optional(),
      tags: z.array(z.coerce.string()).default([]),
      draft: z.boolean().default(false),
    }),
});

// 소개 같은 단일 페이지
const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
  }),
});

export const collections = { works, writing, pages };
