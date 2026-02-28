'use client';

import { useEffect, useState } from "react";
import { getFromStorage, STORAGE_KEYS } from "@/services/admin/storage.service";

interface Lead {
    id: number;
    name: string;
    phone: string;
    email?: string;
    message: string;
    rooms?: string;
    location?: string;
    date: string;
}

export default function AdminLeads() {
    const [leads, setLeads] = useState<Lead[]>([]);
    const [fromDate, setFromDate] = useState("");
    const [toDate, setToDate] = useState("");

    useEffect(() => {
        const stored = getFromStorage<Lead[]>(STORAGE_KEYS.leads, []);
        setLeads(stored);
    }, []);

    const filteredLeads = leads.filter((lead) => {
        const leadDate = new Date(lead.date).getTime();
        const from = fromDate ? new Date(fromDate).getTime() : null;
        const to = toDate ? new Date(toDate + "T23:59:59").getTime() : null;

        if (from && leadDate < from) return false;
        if (to && leadDate > to) return false;
        return true;
    });

    const downloadCSV = () => {
        if (filteredLeads.length === 0) return;

        const header = ["Sr No", "Name", "Phone", "Email", "Rooms", "Location", "Message", "Date"];
        const rows = filteredLeads.map((lead, i) => [
            i + 1,
            `"${lead.name}"`,
            lead.phone,
            lead.email || "",
            lead.rooms || "",
            lead.location || "",
            `"${(lead.message || "").replace(/"/g, '""')}"`,
            new Date(lead.date).toLocaleString(),
        ]);

        const csvContent =
            "data:text/csv;charset=utf-8," +
            [header, ...rows].map((row) => row.join(",")).join("\n");

        const link = document.createElement("a");
        link.href = encodeURI(csvContent);
        link.download = "leads.csv";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="card">
            <div className="flex-between">
                <div>
                    <h3>Leads ({filteredLeads.length})</h3>
                    <p className="text-muted">
                        Contact form submissions from the website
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
                {filteredLeads.length === 0 ? (
                    <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>
                        No leads yet. Leads will appear here when visitors submit contact forms on the website.
                    </p>
                ) : (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Sr No</th>
                                <th>Name</th>
                                <th>Phone</th>
                                <th>Email</th>
                                <th>Rooms</th>
                                <th>Location</th>
                                <th>Message</th>
                                <th>Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredLeads.map((lead, i) => (
                                <tr key={lead.id}>
                                    <td>{i + 1}</td>
                                    <td>{lead.name}</td>
                                    <td>{lead.phone}</td>
                                    <td>{lead.email || '-'}</td>
                                    <td>{lead.rooms || '-'}</td>
                                    <td>{lead.location || '-'}</td>
                                    <td style={{ maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                                        {lead.message}
                                    </td>
                                    <td style={{ whiteSpace: 'nowrap' }}>
                                        {new Date(lead.date).toLocaleDateString()}<br />
                                        <span className="text-muted" style={{ fontSize: '0.8rem' }}>
                                            {new Date(lead.date).toLocaleTimeString()}
                                        </span>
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

