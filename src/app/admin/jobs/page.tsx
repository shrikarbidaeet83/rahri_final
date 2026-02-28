'use client';

import { useEffect, useState } from "react";
import { getFromStorage, saveToStorage, logActivity, STORAGE_KEYS } from "@/services/admin/storage.service";

interface Job {
    id: number;
    title: string;
    location: string;
    experience: string;
    description: string;
    responsibilities: string;
    requirements: string;
    benefits: string;
}

export default function AdminJobs() {
    const [jobs, setJobs] = useState<Job[]>([]);
    const [editingId, setEditingId] = useState<number | null>(null);

    const [form, setForm] = useState<Omit<Job, "id">>({
        title: "",
        location: "",
        experience: "",
        description: "",
        responsibilities: "",
        requirements: "",
        benefits: "",
    });

    useEffect(() => {
        const stored = getFromStorage<Job[]>(STORAGE_KEYS.jobs, []);
        setJobs(stored);
    }, []);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSave = () => {
        if (!form.title || !form.location) return;

        if (editingId !== null) {
            const updated = jobs.map((j) =>
                j.id === editingId ? { id: j.id, ...form } : j
            );
            setJobs(updated);
            saveToStorage(STORAGE_KEYS.jobs, updated);
            logActivity("Job updated");
            setEditingId(null);
        } else {
            const newJob: Job = {
                id: Math.floor(Math.random() * 100000),
                ...form,
            };
            const newList = [newJob, ...jobs];
            setJobs(newList);
            saveToStorage(STORAGE_KEYS.jobs, newList);
            logActivity("Job posted");
        }

        setForm({
            title: "",
            location: "",
            experience: "",
            description: "",
            responsibilities: "",
            requirements: "",
            benefits: "",
        });
    };

    const handleEdit = (job: Job) => {
        setEditingId(job.id);
        const { id, ...rest } = job;
        setForm(rest);
    };

    const handleDelete = (id: number) => {
        const updated = jobs.filter((j) => j.id !== id);
        setJobs(updated);
        saveToStorage(STORAGE_KEYS.jobs, updated);
        logActivity("Job deleted");
    };

    return (
        <div className="card">
            <div className="card mt-md">
                <h3>{editingId ? "Edit Job" : "Post New Job"}</h3>

                <input
                    className="input mt-md"
                    name="title"
                    placeholder="Job Title"
                    value={form.title}
                    onChange={handleChange}
                />

                <input
                    className="input mt-md"
                    name="location"
                    placeholder="Location"
                    value={form.location}
                    onChange={handleChange}
                />

                <input
                    className="input mt-md"
                    name="experience"
                    placeholder="Experience"
                    value={form.experience}
                    onChange={handleChange}
                />

                <textarea
                    className="textarea mt-md"
                    name="description"
                    rows={3}
                    placeholder="Job Description"
                    value={form.description}
                    onChange={handleChange}
                />

                <textarea
                    className="textarea mt-md"
                    name="responsibilities"
                    rows={4}
                    placeholder="Role Responsibilities (one per line)"
                    value={form.responsibilities}
                    onChange={handleChange}
                />

                <textarea
                    className="textarea mt-md"
                    name="requirements"
                    rows={4}
                    placeholder="What we are looking for (one per line)"
                    value={form.requirements}
                    onChange={handleChange}
                />

                <textarea
                    className="textarea mt-md"
                    name="benefits"
                    rows={4}
                    placeholder="What we offer (one per line)"
                    value={form.benefits}
                    onChange={handleChange}
                />

                <button className="btn btn-primary mt-md" onClick={handleSave}>
                    {editingId ? "Update Job" : "Post Job"}
                </button>
            </div>

            <div className="mt-lg">
                {jobs.length === 0 && (
                    <div className="card mt-md" style={{ textAlign: 'center', padding: '2rem' }}>
                        <p className="text-muted">No job postings yet. Use the form above to post your first job.</p>
                    </div>
                )}
                {jobs.map((job, index) => (
                    <div key={job.id} className="card mt-md">
                        <div className="flex-between">
                            <div>
                                <div className="text-muted">ID {index + 1}</div>
                                <h3>{job.title}</h3>
                                <div className="text-muted">
                                    Location: {job.location} | Experience: {job.experience}
                                </div>
                            </div>

                            <div className="flex flex-column gap-sm">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => handleEdit(job)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(job.id)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>

                        <div className="job-details mt-md">
                            <div className="job-row">
                                <div className="job-label">Job Description</div>
                                <div className="job-value text-muted">
                                    {job.description}
                                </div>
                            </div>

                            <div className="job-row">
                                <div className="job-label">Role Responsibilities</div>
                                <div className="job-value">
                                    <ul className="compact-list">
                                        {job.responsibilities.split("\n").map((r, i) => (
                                            <li key={i}>{r}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="job-row">
                                <div className="job-label">What we are looking for</div>
                                <div className="job-value">
                                    <ul className="compact-list">
                                        {job.requirements.split("\n").map((r, i) => (
                                            <li key={i}>{r}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>

                            <div className="job-row">
                                <div className="job-label">What we offer</div>
                                <div className="job-value">
                                    <ul className="compact-list">
                                        {job.benefits.split("\n").map((b, i) => (
                                            <li key={i}>{b}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
