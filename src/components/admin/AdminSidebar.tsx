'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';

interface SidebarProps {
    collapsed: boolean;
    onToggle: () => void;
}

export default function AdminSidebar({ collapsed, onToggle }: SidebarProps) {
    const pathname = usePathname();

    const menuItems = [
        { href: '/admin', icon: '📊', label: 'Dashboard' },
        { href: '/admin/properties', icon: '🏠', label: 'Property' },
        { href: '/admin/blogs', icon: '📝', label: 'Blog' },
        { href: '/admin/jobs', icon: '💼', label: 'Job Posting' },
        { href: '/admin/job-applications', icon: '📨', label: 'Job Applications' },
        { href: '/admin/testimonials', icon: '💬', label: 'Testimonials' },
        { href: '/admin/leads', icon: '👥', label: 'Lead' },
        { href: '/admin/logs', icon: '📋', label: 'Activity Logs' },
    ];

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                {!collapsed && (
                    <Image
                        src="/admin-logo.png"
                        alt="Rahri services logo"
                        className="logo"
                        width={80}
                        height={40}
                    />
                )}

                <button
                    type="button"
                    className="collapse-btn icon-box"
                    onClick={onToggle}
                >
                    {collapsed ? '▶' : '◀'}
                </button>
            </div>

            <nav className="sidebar-nav">
                {menuItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        className={`sidebar-item ${pathname === item.href ? 'active' : ''}`}
                    >
                        <span className="icon">{item.icon}</span>
                        {!collapsed && <span>{item.label}</span>}
                    </Link>
                ))}
            </nav>
        </aside>
    );
}
