import { getFromStorage, STORAGE_KEYS } from "./storage.service";

interface Blog {
  published: boolean;
  title?: string;
  author?: string;
}

export interface DashboardSummary {
  properties: { title: string; location: string }[];
  blogs: { title: string; author: string }[];
  jobs: { title: string; location: string }[];
  testimonials: { name: string }[];
  activityLogs: { action: string; timestamp: string }[];
}

export const getDashboardSummary = (): DashboardSummary => {
  const blogs = getFromStorage<Blog[]>(STORAGE_KEYS.blogs, []).filter(
    (b) => b.published
  );
  return {
    properties: getFromStorage(STORAGE_KEYS.properties, []).slice(0, 4),
    blogs: blogs.map(b => ({ title: b.title || '', author: b.author || '' })).slice(0, 4),
    jobs: getFromStorage(STORAGE_KEYS.jobs, []).slice(0, 4),
    testimonials: getFromStorage(STORAGE_KEYS.testimonials, []).slice(0, 4),
    activityLogs: getFromStorage(STORAGE_KEYS.activityLogs, []).slice(0, 5),
  };
};
