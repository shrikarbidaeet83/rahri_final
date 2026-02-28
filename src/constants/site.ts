export const ROUTES = {
  HOME: "/",
  ABOUT: "/about",
  CONTACT: "/contact",
  SERVICES: "/services",
  CAREERS: "/careers",
  BLOGS: "/blogs",
  BLOG_DETAIL: (slug: string) => `/blogs/${slug}`,
  PROJECTS: "/projects",
  PROJECT_DETAIL: (slug: string) => `/projects/${slug}`,
  PROPERTIES: "/properties",
  PROPERTY_DETAIL: (slug: string) => `/properties/${slug}`,
  ADMIN: "/admin",
  ADMIN_PROPERTIES: "/admin/properties",
  ADMIN_BLOGS: "/admin/blogs",
  ADMIN_JOBS: "/admin/jobs",
  ADMIN_TESTIMONIALS: "/admin/testimonials",
  ADMIN_LEADS: "/admin/leads",
  ADMIN_LOGS: "/admin/logs",
} as const;

export const SITE_CONFIG = {
  siteName: "Rahri Services",
  siteDescription:
    "Professional real estate and consulting firm delivering transparent, reliable, and value-driven solutions.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://rahriservices.com",
  contactEmail: "info@rahriservices.com",
  supportPhone: "7249366002",
  address:
    "City Vista, A609, Downtown Rd, Ashoka Nagar, Kharadi, Pune, Maharashtra 411014",
  addressLink: "https://maps.app.goo.gl/Gq7nX9HZzgvU4Jn36",
  socialLinks: {
    youtube: "https://youtube.com/@rahriservicesofficial",
    facebook: "https://facebook.com/rahriservices",
    twitter: "https://x.com/Rahri_services",
    instagram: "https://www.instagram.com/rahri_services",
    linkedin: "https://www.linkedin.com/company/rahriservices-pvtltd/",
  },
} as const;

export const API_ENDPOINTS = {
  BASE_URL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api",
  PROPERTIES: "/properties",
  BLOGS: "/blogs",
  JOBS: "/jobs",
  LEADS: "/leads",
  TESTIMONIALS: "/testimonials",
} as const;

export const PAGE_SIZES = {
  PROPERTIES: 12,
  BLOGS: 10,
  JOBS: 20,
} as const;
