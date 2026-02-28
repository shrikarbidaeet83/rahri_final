export const STORAGE_KEYS = {
  properties: "properties",
  blogs: "blogs",
  jobs: "jobs",
  testimonials: "testimonials",
  leads: "leads",
  jobApplications: "jobApplications",
  activityLogs: "activityLogs",
  wishlist: "wishlist",
};

export function getFromStorage<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function saveToStorage<T>(key: string, value: T): boolean {
  if (typeof window === 'undefined') return false;
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    if (e instanceof DOMException && e.name === 'QuotaExceededError') {
      return false;
    }
    throw e;
  }
}

export function logActivity(action: string): void {
  const activityLogs = getFromStorage(STORAGE_KEYS.activityLogs, []);
  const newLog = {
    id: Math.floor(Math.random() * 1000000),
    action,
    timestamp: new Date().toISOString(),
  };
  // Prepend latest activity
  saveToStorage(STORAGE_KEYS.activityLogs, [newLog, ...activityLogs]);
}
