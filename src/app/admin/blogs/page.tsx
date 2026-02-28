'use client';

import { useEffect, useState } from "react";
import { getFromStorage, saveToStorage, logActivity, STORAGE_KEYS } from "@/services/admin/storage.service";

/* ================= TYPES ================= */

type BackendId = string;

type BlogBlock =
    | { type: "title"; value: string }
    | { type: "text"; value: string }
    | { type: "image"; value: string };

interface Blog {
    id?: BackendId;
    author: string;
    published: boolean;
    blocks: BlogBlock[];
    createdAt?: string;
}

/* ================= COMPONENT ================= */

export default function AdminBlogs() {
    const emptyBlog: Blog = {
        author: "",
        published: true,
        blocks: [],
    };

    const [blogs, setBlogs] = useState<Blog[]>([]);
    const [formData, setFormData] = useState<Blog>(emptyBlog);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [uploading, setUploading] = useState(false);

    useEffect(() => {
        let mounted = true;
        (async () => {
            await Promise.resolve();
            if (!mounted) return;
            const stored = getFromStorage<Blog[]>(STORAGE_KEYS.blogs, []);
            setBlogs(stored);
        })();
        return () => {
            mounted = false;
        };
    }, []);

    /* ================= BLOCK HELPERS ================= */

    const addBlock = (type: BlogBlock["type"]) => {
        setFormData({
            ...formData,
            blocks: [...formData.blocks, { type, value: "" }],
        });
    };

    const updateBlock = (index: number, value: string) => {
        const updated = [...formData.blocks];
        updated[index] = { ...updated[index], value };
        setFormData({ ...formData, blocks: updated });
    };

    const moveBlock = (index: number, direction: "up" | "down") => {
        const target = direction === "up" ? index - 1 : index + 1;
        if (target < 0 || target >= formData.blocks.length) return;
        const updated = [...formData.blocks];
        const current = updated[index];
        updated[index] = updated[target];
        updated[target] = current;
        setFormData({ ...formData, blocks: updated });
    };

    const removeBlock = (index: number) => {
        setFormData({
            ...formData,
            blocks: formData.blocks.filter((_, i) => i !== index),
        });
    };

    const sanitizeBlocks = (blocks: BlogBlock[]): BlogBlock[] => {
        return blocks
            .map((block) => ({ ...block, value: block.value.trim() }))
            .filter((block) => block.value.length > 0);
    };

    /* ================= IMAGE UPLOAD ================= */

    const handleImageUpload = async (
        index: number,
        file: File | null
    ) => {
        if (!file) return;

        setUploading(true);

        const fakeUpload = new Promise<string>((resolve) => {
            setTimeout(() => {
                resolve(URL.createObjectURL(file));
            }, 800);
        });

        const imageUrl = await fakeUpload;
        updateBlock(index, imageUrl);
        setUploading(false);
    };

    /* ================= CRUD ================= */

    const handleAdd = () => {
        const cleanedBlocks = sanitizeBlocks(formData.blocks);
        if (cleanedBlocks.length === 0) return;

        const blogWithMeta = {
            ...formData,
            blocks: cleanedBlocks,
            id: String(Date.now()),
            createdAt: new Date().toISOString().split('T')[0],
        };
        const newList = [blogWithMeta, ...blogs];
        setBlogs(newList);
        saveToStorage(STORAGE_KEYS.blogs, newList);
        logActivity("Blog added");
        setFormData(emptyBlog);
    };

    const handleEdit = (index: number) => {
        setEditingIndex(index);
        setFormData(blogs[index]);
    };

    const handleSave = () => {
        if (editingIndex === null) return;
        const cleanedBlocks = sanitizeBlocks(formData.blocks);
        if (cleanedBlocks.length === 0) return;
        const updated = [...blogs];
        updated[editingIndex] = { ...formData, blocks: cleanedBlocks };
        setBlogs(updated);
        saveToStorage(STORAGE_KEYS.blogs, updated);
        logActivity("Blog updated");
        setEditingIndex(null);
        setFormData(emptyBlog);
    };

    const handleDelete = (index: number) => {
        const updated = blogs.filter((_, i) => i !== index);
        setBlogs(updated);
        saveToStorage(STORAGE_KEYS.blogs, updated);
        logActivity("Blog deleted");
    };

    /* ================= UI ================= */

    return (
        <div>
            {/* ===== BLOG EDITOR ===== */}
            <div className="card">
                <h2>Add / Edit Blog</h2>

                <div className="flex gap-md mt-md">
                    <input
                        className="input"
                        placeholder="Author"
                        value={formData.author}
                        onChange={(e) =>
                            setFormData({ ...formData, author: e.target.value })
                        }
                    />

                    <select
                        className="select"
                        value={formData.published ? "Yes" : "No"}
                        onChange={(e) =>
                            setFormData({
                                ...formData,
                                published: e.target.value === "Yes",
                            })
                        }
                    >
                        <option value="Yes">Published</option>
                        <option value="No">Draft</option>
                    </select>
                </div>

                <div className="flex gap-sm mt-md">
                    <button className="btn" onClick={() => addBlock("title")}>
                        + Title
                    </button>
                    <button className="btn" onClick={() => addBlock("text")}>
                        + Text
                    </button>
                    <button className="btn" onClick={() => addBlock("image")}>
                        + Image
                    </button>
                </div>

                {/* ===== BLOCK EDITOR (CLEAN) ===== */}
                {formData.blocks.map((block, index) => (
                    <div key={index} className="blog-block mt-sm">
                        <div className="blog-block-header">
                            <span className="blog-block-title">{block.type}</span>
                            <div className="flex gap-sm">
                                <button
                                    className="btn btn-sm btn-secondary"
                                    onClick={() => moveBlock(index, "up")}
                                    disabled={index === 0}
                                >
                                    Up
                                </button>
                                <button
                                    className="btn btn-sm btn-secondary"
                                    onClick={() => moveBlock(index, "down")}
                                    disabled={index === formData.blocks.length - 1}
                                >
                                    Down
                                </button>
                                <button
                                    className="btn btn-sm btn-outline-danger blog-block-remove"
                                    onClick={() => removeBlock(index)}
                                >
                                    Remove
                                </button>
                            </div>
                        </div>

                        {block.type === "title" && (
                            <input
                                className="input"
                                placeholder="Title text"
                                value={block.value}
                                onChange={(e) =>
                                    updateBlock(index, e.target.value)
                                }
                            />
                        )}

                        {block.type === "text" && (
                            <textarea
                                className="textarea"
                                placeholder="Paragraph text"
                                value={block.value}
                                onChange={(e) =>
                                    updateBlock(index, e.target.value)
                                }
                            />
                        )}

                        {block.type === "image" && (
                            <div className="blog-image-input">
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={(e) =>
                                        handleImageUpload(
                                            index,
                                            e.target.files?.[0] || null
                                        )
                                    }
                                />

                                {uploading && <p>Uploading...</p>}

                                {block.value && (
                                    <img
                                        src={block.value}
                                        className="blog-image-preview"
                                        alt="Preview"
                                    />
                                )}
                            </div>
                        )}
                    </div>
                ))}

                <div className="mt-md">
                    {editingIndex !== null ? (
                        <button className="btn btn-primary" onClick={handleSave}>
                            Save Blog
                        </button>
                    ) : (
                        <button className="btn btn-primary" onClick={handleAdd}>
                            Add Blog
                        </button>
                    )}
                </div>
            </div>

            {/* ===== BLOG LIST ===== */}
            <div className="mt-lg">
                {blogs.length === 0 && (
                    <div className="card mt-md" style={{ textAlign: 'center', padding: '2rem' }}>
                        <p className="text-muted">No blogs added yet. Use the editor above to create your first blog post.</p>
                    </div>
                )}
                {blogs.map((blog, index) => (
                    <div key={index} className="card mt-md blog-item">
                        {/* Header */}
                        <div className="blog-item-header">
                            <div className="blog-item-title">
                                <span className="blog-index">#{index + 1}</span>
                                <span>Blog</span>
                            </div>

                            <div className="flex gap-sm">
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => handleEdit(index)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger"
                                    onClick={() => handleDelete(index)}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>

                        {/* Meta */}
                        <div className="blog-meta mt-sm">
                            <span className="text-muted">
                                <strong>Author:</strong> {blog.author}
                            </span>

                            <span
                                className={`badge ${blog.published ? "badge-success" : "badge-danger"
                                    }`}
                            >
                                {blog.published ? "Published" : "Draft"}
                            </span>
                        </div>

                        {/* Content preview */}
                        <div className="blog-preview mt-md">
                            {blog.blocks.map((block, i) => (
                                <div key={i} className="blog-preview-block">
                                    {block.type === "title" && (
                                        <h3 className="blog-preview-title">{block.value}</h3>
                                    )}
                                    {block.type === "text" && (
                                        <p className="blog-preview-text">{block.value}</p>
                                    )}
                                    {block.type === "image" && (
                                        <img
                                            src={block.value}
                                            className="blog-preview-image"
                                            alt=""
                                        />
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
