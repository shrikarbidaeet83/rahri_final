'use client';

import { useEffect, useState } from "react";
import { getFromStorage, STORAGE_KEYS } from "@/services/admin/storage.service";

interface ActivityLog {
  id: number;
  action: string;
  timestamp: string;
}

interface ActivityGroup {
  type: "Calls" | "WhatsApp" | "Admin";
  data: ActivityLog[];
}

export default function AdminLogs() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [logs, setLogs] = useState<ActivityGroup[]>([]);

  useEffect(() => {
    const activityLogs = getFromStorage(STORAGE_KEYS.activityLogs, []);

    const callsLogs = activityLogs.filter((log: ActivityLog) => log.action.toLowerCase().includes("call"));
    const whatsappLogs = activityLogs.filter((log: ActivityLog) => log.action.toLowerCase().includes("whatsapp"));
    const adminLogs = activityLogs.filter((log: ActivityLog) => !log.action.toLowerCase().includes("call") && !log.action.toLowerCase().includes("whatsapp"));

    const grouped: ActivityGroup[] = [
      { type: "Calls", data: callsLogs },
      { type: "WhatsApp", data: whatsappLogs },
      { type: "Admin", data: adminLogs },
    ];

    setLogs(grouped);
  }, []);

  const toggleSection = (type: string) => {
    setOpenSection((prev) => (prev === type ? null : type));
  };

  return (
    <div className="card">
      {logs.map((group) => (
        <div key={group.type} className="mt-md">
          <div
            className="flex-between sidebar-item"
            onClick={() => toggleSection(group.type)}
            style={{ cursor: "pointer" }}
          >
            <strong>{group.type}</strong>
            <span>{openSection === group.type ? "▲" : "▼"}</span>
          </div>

          {openSection === group.type && (
            <div
              style={{
                maxHeight: "300px",
                overflowY: "auto",
                marginTop: "12px",
              }}
            >
              <table className="table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Action</th>
                    <th>Timestamp</th>
                  </tr>
                </thead>
                <tbody>
                  {group.data.map((log) => (
                    <tr key={log.id}>
                      <td>{log.id}</td>
                      <td>{log.action}</td>
                      <td>{log.timestamp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
