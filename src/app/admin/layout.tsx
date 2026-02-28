'use client';

import React, { useState } from 'react';
import AdminSidebar from '@/components/admin/AdminSidebar';
import AdminTopbar from '@/components/admin/AdminTopbar';
import './admin.css';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="app">
            <AdminSidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
            <div className="content">
                <AdminTopbar />
                <main className="main">
                    {children}
                </main>
            </div>
        </div>
    );
}
