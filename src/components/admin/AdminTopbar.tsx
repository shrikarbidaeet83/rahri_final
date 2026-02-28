'use client';

import { usePathname } from 'next/navigation';

export default function AdminTopbar() {
    const pathname = usePathname();

    const getPageTitle = (path: string) => {
        const titles: { [key: string]: string } = {
            '/admin': 'Dashboard',
            '/admin/properties': 'Property Management',
            '/admin/blogs': 'Blog Management',
            '/admin/jobs': 'Job Posting',
            '/admin/job-applications': 'Job Applications',
            '/admin/testimonials': 'Testimonials Management',
            '/admin/leads': 'Lead Management',
            '/admin/logs': 'Activity Logs',
        };
        return titles[path] || 'Admin Panel';
    };

    return (
        <div className="header">
            <h1>{getPageTitle(pathname)}</h1>
            {/* Add user info, notifications, etc. */}
        </div>
    );
}
