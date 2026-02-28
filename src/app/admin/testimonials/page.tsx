'use client';

import { useEffect, useState } from "react";
import { getFromStorage, saveToStorage, logActivity, STORAGE_KEYS } from "@/services/admin/storage.service";

interface Testimonial {
  id: number;
  name: string;
  description: string;
  rating?: number;
}

export default function AdminTestimonials() {
  const MAX_STARS = 5;
  const DEFAULT_RATING = 5;
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [rating, setRating] = useState<number>(DEFAULT_RATING);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  const normalizeRating = (value: unknown): number => {
    const num = typeof value === 'number' ? value : Number(value);
    if (!Number.isFinite(num)) return DEFAULT_RATING;
    return Math.min(MAX_STARS, Math.max(1, Math.round(num)));
  };

  const renderStars = (value: number): string => {
    const safe = normalizeRating(value);
    return `${'★'.repeat(safe)}${'☆'.repeat(MAX_STARS - safe)}`;
  };

  useEffect(() => {
    let mounted = true;
    (async () => {
      await Promise.resolve();
      if (!mounted) return;
      const stored = getFromStorage<Testimonial[]>(STORAGE_KEYS.testimonials, []);
      const normalized = stored.map((t) => ({ ...t, rating: normalizeRating(t.rating) }));
      setTestimonials(normalized);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const handleSave = async () => {
    if (!name.trim() || !description.trim()) return;
    const safeRating = normalizeRating(rating);

    if (editingId !== null) {
      const updated = testimonials.map((t) =>
        t.id === editingId ? { ...t, name, description, rating: safeRating } : t
      );
      setTestimonials(updated);
      saveToStorage(STORAGE_KEYS.testimonials, updated);
      logActivity("Testimonial updated");
      setEditingId(null);
    } else {
      const created = {
        id: Math.floor(Math.random() * 100000),
        name,
        description,
        rating: safeRating,
      };
      const newList = [created, ...testimonials];
      setTestimonials(newList);
      saveToStorage(STORAGE_KEYS.testimonials, newList);
      logActivity("Testimonial added");
    }

    setName("");
    setDescription("");
    setRating(DEFAULT_RATING);
  };

  const handleEdit = (t: Testimonial) => {
    setEditingId(t.id);
    setName(t.name);
    setDescription(t.description);
    setRating(normalizeRating(t.rating));
  };

  const handleDelete = (id: number) => {
    const updated = testimonials.filter((t) => t.id !== id);
    setTestimonials(updated);
    saveToStorage(STORAGE_KEYS.testimonials, updated);
    logActivity("Testimonial deleted");
  };

  return (
    <div className="card">
      <div className="card mt-md">
        <h3>{editingId ? "Edit Testimonial" : "Add Testimonial"}</h3>

        <div className="mt-md">
          <input
            className="input"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="mt-md">
          <textarea
            className="textarea"
            rows={4}
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </div>
        <div className="mt-md">
          <select
            className="select"
            value={rating}
            onChange={(e) => setRating(normalizeRating(Number(e.target.value)))}
          >
            <option value={5}>5 Stars</option>
            <option value={4}>4 Stars</option>
            <option value={3}>3 Stars</option>
            <option value={2}>2 Stars</option>
            <option value={1}>1 Star</option>
          </select>
        </div>

        <button className="btn btn-primary mt-md" onClick={handleSave}>
          {editingId ? "Update Testimonial" : "Add Testimonial"}
        </button>
      </div>

      <div className="card mt-lg">
        {testimonials.length === 0 ? (
          <p className="text-muted" style={{ textAlign: 'center', padding: '2rem' }}>No testimonials added yet. Use the form above to add your first testimonial.</p>
        ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Sr No</th>
              <th>Name</th>
              <th>Rating</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {testimonials.map((t, index) => (
              <tr key={t.id}>
                <td>{index + 1}</td>
                <td>{t.name}</td>
                <td>
                  <span style={{ color: '#FACC15', letterSpacing: '1px' }}>{renderStars(t.rating ?? DEFAULT_RATING)}</span>
                </td>
                <td>{t.description}</td>
                <td>
                  <div className="flex gap-sm">
                    <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(t)}>
                      Edit
                    </button>
                    <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>
                      Delete
                    </button>
                  </div>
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
