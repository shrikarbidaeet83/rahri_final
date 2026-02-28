'use client';

import { useEffect, useState } from "react";
import { getDashboardSummary } from "@/services/admin/dashboard.service";
import type { DashboardSummary } from "@/services/admin/dashboard.service";
import RecentList from "@/components/admin/RecentList";

export default function AdminDashboard() {
  const [data, setData] = useState<DashboardSummary | null>(null);

  useEffect(() => {
    setData(getDashboardSummary());
    const handler = () => setData(getDashboardSummary());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  if (!data) return null;

  return (
    <div>
      <div className="grid grid-2 gap-md">
        <RecentList
          title="Properties"
          items={data.properties.map((p) => ({
            title: p.title,
            subtitle: p.location,
          }))}
        />

        <RecentList
          title="Blogs"
          items={data.blogs.map((b) => ({
            title: b.title,
            subtitle: `Author: ${b.author}`,
          }))}
        />

        <RecentList
          title="Job Openings"
          items={data.jobs.map((j) => ({
            title: j.title,
            subtitle: j.location,
          }))}
        />

        <RecentList
          title="Testimonials"
          items={data.testimonials.map((t) => ({
            title: t.name,
            subtitle: "Customer feedback",
          }))}
        />
      </div>

      <div className="mt-md">
        <RecentList
          title="Recent Activity"
          items={data.activityLogs.map((a) => ({
            title: a.action,
            subtitle: a.timestamp,
          }))}
        />
      </div>
    </div>
  );
}
