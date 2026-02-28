'use client';

import { useEffect, useState } from "react";
import { getFromStorage, saveToStorage, logActivity, STORAGE_KEYS } from "@/services/admin/storage.service";

interface JobApplication {
    id: number;
    jobTitle: string;
    name: string;
    phone: string;
    email: string;
    qualification: string;
    resumeName: string;
    createdAt: string;
}

export default function AdminJobApplications() {
    const [applications, setApplications] = useState<JobApplication[]>([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    useEffect(() => {
        const stored = getFromStorage<JobApplication[]>(STORAGE_KEYS.jobApplications, []);
        setApplications(stored);
    }, []);

    const filteredApplications = applications.filter((app) => {
        const appDate = new Date(app.createdAt).getTime();
        const from = fromDate ? new Date(fromDate).getTime() : null;
        const to = toDate ? new Date(toDate + "T23:59:59").getTime() : null;

        if (from && appDate < from) return false;
        if (to && appDate > to) return false;
        return true;
    });

    const handleDelete = (id: number) => {
        const updated = applications.filter((a) => a.id !== id);
        setApplications(updated);
        saveToStorage(STORAGE_KEYS.jobApplications, updated);
        logActivity("Job application deleted");
    };

    const downloadCSV = () => {
        if (filteredApplications.length === 0) return;

        const header = ["Sr No", "Job Title", "Name", "Phone", "Email", "Qualification", "Resume", "Date"];
        const rows = filteredApplications.map((app, i) => [
            i + 1,
            `"${app.jobTitle}"`,
            `"${app.name}"`,
            app.phone,
            app.email,
            `"${app.qualification}"`,
            `"${app.resumeName}"`,
            new Date(app.createdAt).toLocaleString(),
        ]);

        const csvContent =
            "data:text/csv;charset=utf-8," +
            [header, ...rows].map((row) => row.join(",")).join("\n");

        const link = document.createElement("a");
        link.href = encodeURI(csvContent);
        link.download = "job-applications.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="card">
            <div className="flex-between">
                <div>
                    <h3>Job Applications ({filteredApplications.length})</h3>
                    <p className="text-muted">
                        Applications submitted through the careers page
                    </p>
                </div>
            </div>

            <div className="flex gap-md mt-md" style={{ alignItems: 'center' }}>
                <input
                    type="date"
                    className="input"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    placeholder="From date"
                />

                <input
                    type="date"
                    className="input"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    placeholder="To date"
                />

                <button className="btn btn-primary" onClick={downloadCSV}>
                    Download CSV
                </button>
            </div>

            <div className="mt-lg">
                {filteredApplications.length === 0 ? (
                    <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                        No applications yet. Applications will appear here when candidates apply through the careers page.
                    </p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Sr No</th>
                                <th>Job Title</th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Qualification</th>
                                <th>Resume</th>
                                <th>Date</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredApplications.map((app, i) => (
                                <tr key={app.id}>
                                    <td>{i + 1}</td>
                                    <td>{app.jobTitle}</td>
                                    <td>{app.name}</td>
                                    <td>{app.phone}</td>
                                    <td>{app.email}</td>
                                    <td>{app.qualification}</td>
                                    <td>{app.resumeName || '-'}</td>
                                    <td style={{ whiteSpace: 'nowrap' }}>
                                        {new Date(app.createdAt).toLocaleDateString()}<br />
                                        <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                                            {new Date(app.createdAt).toLocaleTimeString()}
                                        </span>
                                    </td>
                                    <td>
                                        <button
                                            className="btn btn-danger"
                                            onClick={() => handleDelete(app.id)}
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    );
}
