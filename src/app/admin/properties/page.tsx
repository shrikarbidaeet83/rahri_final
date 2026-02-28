'use client';

import { useEffect, useState } from "react";
import { getFromStorage, saveToStorage, logActivity, STORAGE_KEYS } from "@/services/admin/storage.service";

/* ======= TYPES ======= */

type BackendId = string;

interface FloorPlanEntry {
    type: '1BHK' | '2BHK' | '3BHK' | '4BHK' | '5BHK' | 'Villa';
    image: string;
    area: string;
    price: string;
}

interface NearbyEntry {
    id: string;
    type: 'school' | 'mall' | 'hospital' | 'metro' | 'park' | 'restaurant';
    name: string;
    distance: string;
    icon?: string;
}

interface AmenityEntry {
    name: string;
    icon: string;
}

interface Property {
    id?: BackendId;
    slug: string;
    status: "active" | "inactive" | "sold";
    projectStatus: ProjectStatus;
    isFeatured: boolean;

    basic: {
        title: string;
        location: string;
        price: string;
    };

    bhkTypes: string;
    carpetArea: string;
    gallery: string[];
    galleryCategories?: { label: string; images: string[] }[];
    overview: string;
    highlights?: string[];
    amenities: AmenityEntry[];
    specifications?: { label: string; value: string }[];
    floorPlans: FloorPlanEntry[];
    nearbyLocations: NearbyEntry[];
    brochureUrl?: string;
    mapUrl?: string;

    seo: {
        metaTitle: string;
        metaDescription: string;
    };
}

type StoredProperty = Omit<Property, 'amenities' | 'isFeatured'> & {
    isFeatured?: boolean;
    amenities?: (AmenityEntry | string)[];
};

const PROJECT_STATUSES = ['Upcoming', 'Pre-launch', 'Ready to Move', 'Ready Possession'] as const;
type ProjectStatus = (typeof PROJECT_STATUSES)[number];
const BHK_OPTIONS: FloorPlanEntry['type'][] = ['1BHK', '2BHK', '3BHK', '4BHK', '5BHK', 'Villa'];


const NEARBY_TYPES: { value: NearbyEntry['type']; label: string }[] = [
    { value: 'school', label: 'School' },
    { value: 'hospital', label: 'Hospital' },
    { value: 'mall', label: 'Mall / Shopping' },
    { value: 'restaurant', label: 'Restaurant' },
    { value: 'metro', label: 'Metro / IT Hub' },
    { value: 'park', label: 'Park' },
];

const PRESET_GALLERY_TABS = ['Outdoor', 'Bed Rooms', 'Kitchen', 'Bath Rooms', 'Living Room', 'Common Areas', 'Amenities', 'Lobby'];

const PRESET_AMENITIES: AmenityEntry[] = [
    { name: 'Swimming Pool', icon: 'pool' },
    { name: 'Gym', icon: 'gym' },
    { name: 'Club House', icon: 'club' },
    { name: "Children's Play Area", icon: 'playground' },
    { name: 'Parking', icon: 'parking' },
    { name: '24/7 Security', icon: 'security' },
    { name: 'Power Backup', icon: 'power' },
    { name: 'Garden', icon: 'garden' },
    { name: 'Party Lawn', icon: 'party' },
    { name: 'Jogging Track', icon: 'jogging' },
    { name: 'Sports Court', icon: 'sports' },
    { name: 'Amphitheatre', icon: 'amphitheatre' },
    { name: 'Multipurpose Hall', icon: 'hall' },
    { name: 'Senior Citizen Area', icon: 'senior' },
    { name: 'Yoga Deck', icon: 'yoga' },
    { name: 'Indoor Games', icon: 'games' },
    { name: 'Lift / Elevator', icon: 'lift' },
    { name: 'CCTV Surveillance', icon: 'cctv' },
    { name: 'EV Charging', icon: 'ev' },
    { name: 'Library', icon: 'library' },
    { name: 'Spa & Sauna', icon: 'spa' },
    { name: 'Badminton Court', icon: 'badminton' },
    { name: 'Tennis Court', icon: 'tennis' },
    { name: 'Basketball Court', icon: 'basketball' },
    { name: 'Rooftop Terrace', icon: 'rooftop' },
    { name: 'Gazebo', icon: 'gazebo' },
    { name: 'Temple / Prayer Room', icon: 'temple' },
    { name: 'Cricket Practice Pitch', icon: 'cricket' },
    { name: 'Wi-Fi Connectivity', icon: 'wifi' },
    { name: 'Video Intercom', icon: 'intercom' },
];

/* ======= COMPONENT ======= */

export default function AdminProperties () {
    const emptyProperty: Property = {
        slug: "",
        status: "active",
        projectStatus: "Upcoming",
        isFeatured: false,
        basic: { title: "", location: "", price: "" },
        bhkTypes: "",
        carpetArea: "",
        gallery: [],
        galleryCategories: [],
        overview: "",
        highlights: [],
        amenities: [],
        specifications: [],
        floorPlans: [],
        nearbyLocations: [],
        brochureUrl: "",
        mapUrl: "",
        seo: { metaTitle: "", metaDescription: "" },
    };

    const [properties, setProperties] = useState<Property[]>([]);
    const [formData, setFormData] = useState<Property>(emptyProperty);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [selectedGalleryTab, setSelectedGalleryTab] = useState<string>('');

    const isProjectStatus = (value: string): value is ProjectStatus =>
        PROJECT_STATUSES.includes(value as ProjectStatus);

    const normalizeAmenities = (items: (AmenityEntry | string)[]): AmenityEntry[] =>
        items
            .map((item) => {
                if (typeof item === 'string') {
                    const name = item.trim();
                    return { name, icon: 'default' };
                }
                return {
                    name: (item.name || '').trim(),
                    icon: (item.icon || 'default').trim() || 'default',
                };
            })
            .filter((item) => item.name.length > 0);

    useEffect(() => {
        let mounted = true;
        (async () => {
            await Promise.resolve();
            if (!mounted) return;
            const raw = getFromStorage<StoredProperty[]>(STORAGE_KEYS.properties, []);
            const normalized = raw.map((p) => ({
                ...p,
                isFeatured: typeof p.isFeatured === 'boolean' ? p.isFeatured : true,
                amenities: normalizeAmenities((p.amenities || []) as (AmenityEntry | string)[]),
            })) as Property[];
            setProperties(normalized);
        })();
        return () => {
            mounted = false;
        };
    }, []);

    /* --- Gallery helpers --- */
    const addGalleryImage = (url: string, tabLabel?: string) => {
        if (!tabLabel) {
            setFormData((prev) => ({ ...prev, gallery: [...(prev.gallery || []), url] }));
            return;
        }
        setFormData((prev) => {
            const existing = prev.galleryCategories || [];
            const hasTab = existing.some((c) => c.label === tabLabel);
            const cats = hasTab
                ? existing.map((c) => c.label === tabLabel ? { ...c, images: [...c.images, url] } : c)
                : [...existing, { label: tabLabel, images: [url] }];
            return { ...prev, galleryCategories: cats };
        });
    };
    const removeGalleryImage = (tabLabel: string | undefined, idx: number) => {
        if (!tabLabel) {
            setFormData((prev) => ({ ...prev, gallery: prev.gallery.filter((_, i) => i !== idx) }));
            return;
        }
        setFormData((prev) => {
            const cats = (prev.galleryCategories || []).map((c) =>
                c.label === tabLabel ? { ...c, images: c.images.filter((_, i) => i !== idx) } : c
            );
            return { ...prev, galleryCategories: cats };
        });
    };
    const addGalleryCategory = (label: string) => {
        if (!label) return;
        setFormData((prev) => {
            const cats = [...(prev.galleryCategories || [])];
            if (!cats.find((c) => c.label === label)) cats.push({ label, images: [] });
            return { ...prev, galleryCategories: cats };
        });
    };
    const removeGalleryCategory = (label: string) => {
        setFormData((prev) => ({ ...prev, galleryCategories: (prev.galleryCategories || []).filter((c) => c.label !== label) }));
    };

    /* --- Amenities helpers --- */
    const addAmenity = () => {
        setFormData((prev) => ({ ...prev, amenities: [...prev.amenities, { name: "", icon: "default" }] }));
    };
    const updateAmenity = (idx: number, key: keyof AmenityEntry, value: string) => {
        setFormData((prev) => {
            const updated = [...prev.amenities];
            updated[idx] = { ...updated[idx], [key]: value };
            return { ...prev, amenities: updated };
        });
    };
    const removeAmenity = (idx: number) => {
        setFormData((prev) => ({ ...prev, amenities: prev.amenities.filter((_, i) => i !== idx) }));
    };

    /* --- Floor Plan helpers --- */
    const deriveBhkTypes = (plans: FloorPlanEntry[]) =>
        BHK_OPTIONS.filter((t) => plans.some((p) => p.type === t)).join(', ');

    const addFloorPlan = () => {
        setFormData((prev) => {
            const plans = [...prev.floorPlans, { type: '1BHK' as FloorPlanEntry['type'], image: '', area: '', price: '' }];
            return { ...prev, floorPlans: plans, bhkTypes: deriveBhkTypes(plans) };
        });
    };
    const updateFloorPlan = (idx: number, key: keyof FloorPlanEntry, value: string) => {
        setFormData((prev) => {
            const updated = [...prev.floorPlans];
            updated[idx] = { ...updated[idx], [key]: value };
            return { ...prev, floorPlans: updated, bhkTypes: deriveBhkTypes(updated) };
        });
    };
    const removeFloorPlan = (idx: number) => {
        setFormData((prev) => {
            const plans = prev.floorPlans.filter((_, i) => i !== idx);
            return { ...prev, floorPlans: plans, bhkTypes: deriveBhkTypes(plans) };
        });
    };

    /* --- Nearby Location helpers --- */
    const addNearby = () => {
        setFormData((prev) => ({
            ...prev,
            nearbyLocations: [...prev.nearbyLocations, { id: String(Date.now()), type: 'school', name: '', distance: '', icon: '' }],
        }));
    };
    const updateNearby = (idx: number, key: keyof NearbyEntry, value: string) => {
        setFormData((prev) => {
            const updated = [...prev.nearbyLocations];
            updated[idx] = { ...updated[idx], [key]: value } as NearbyEntry;
            return { ...prev, nearbyLocations: updated };
        });
    };
    const removeNearby = (idx: number) => {
        setFormData((prev) => ({ ...prev, nearbyLocations: prev.nearbyLocations.filter((_, i) => i !== idx) }));
    };

    /* --- CRUD --- */
    const handleAdd = () => {
        const slug = formData.slug || formData.basic.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
        const propertyWithMeta = {
            ...formData,
            amenities: normalizeAmenities(formData.amenities),
            id: String(Date.now()),
            slug,
        };
        const newList = [propertyWithMeta, ...properties];
        setProperties(newList);
        const saved = saveToStorage(STORAGE_KEYS.properties, newList);
        if (!saved) alert('Property added but could not be saved to storage — the data is too large. Try using fewer or smaller images.');
        logActivity("Property added");
        setFormData(emptyProperty);
    };

    const handleEdit = (index: number) => {
        setEditingIndex(index);
        const prop = properties[index];
        const safeProjectStatus = isProjectStatus(prop.projectStatus) ? prop.projectStatus : 'Upcoming';
        const safeIsFeatured = typeof prop.isFeatured === 'boolean' ? prop.isFeatured : true;
        setFormData({
            ...emptyProperty,
            ...prop,
            floorPlans: prop.floorPlans || [],
            nearbyLocations: prop.nearbyLocations || [],
            amenities: normalizeAmenities((prop.amenities || []) as (AmenityEntry | string)[]),
            bhkTypes: prop.bhkTypes || '',
            carpetArea: prop.carpetArea || '',
            projectStatus: safeProjectStatus,
            isFeatured: safeIsFeatured,
        });
    };

    const handleSave = () => {
        if (editingIndex === null) return;
        const updated = [...properties];
        updated[editingIndex] = {
            ...formData,
            amenities: normalizeAmenities(formData.amenities),
        };
        setProperties(updated);
        const saved = saveToStorage(STORAGE_KEYS.properties, updated);
        if (!saved) alert('Property updated but could not be saved to storage — the data is too large. Try using fewer or smaller images.');
        logActivity("Property updated");
        setEditingIndex(null);
        setFormData(emptyProperty);
    };

    const handleDelete = (index: number) => {
        const updated = properties.filter((_, i) => i !== index);
        setProperties(updated);
        saveToStorage(STORAGE_KEYS.properties, updated);
        logActivity("Property deleted");

    };

    return (
        <div>
            <div className="card">
                <h2>Add / Edit Property</h2>

                {/* Slug & Status */}
                <div className="flex gap-md mt-md">
                    <input
                        className="input"
                        placeholder="Slug (auto-generated from title)"
                        value={formData.slug}
                        onChange={(e) => {
                            const sanitized = e.target.value
                                .toLowerCase()
                                .replace(/\s+/g, '-')
                                .replace(/[^a-z0-9-]/g, '')
                                .replace(/-+/g, '-');
                            setFormData({ ...formData, slug: sanitized });
                        }}
                    />
                    <select
                        className="select"
                        value={formData.status}
                        onChange={(e) => setFormData({ ...formData, status: e.target.value as Property['status'] })}
                    >
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                        <option value="sold">Sold</option>
                    </select>
                </div>

                {/* Project Status */}
                <div className="mt-md">
                    <h4>Project Status (shown on website)</h4>
                    <select
                        className="select"
                        value={formData.projectStatus}
                        onChange={(e) => setFormData({ ...formData, projectStatus: e.target.value as ProjectStatus })}
                    >
                        {PROJECT_STATUSES.map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </select>
                    <label className="flex items-center gap-sm mt-sm">
                        <input
                            type="checkbox"
                            checked={formData.isFeatured}
                            onChange={(e) => setFormData({ ...formData, isFeatured: e.target.checked })}
                        />
                        <span>Mark as Featured (shown on Home page)</span>
                    </label>
                </div>

                {/* Basic Info */}
                <div className="mt-md">
                    <input
                        className="input"
                        placeholder="Title"
                        value={formData.basic.title}
                        onChange={(e) => {
                            const title = e.target.value;
                            const autoSlug = title
                                .toLowerCase()
                                .replace(/\s+/g, '-')
                                .replace(/[^a-z0-9-]/g, '')
                                .replace(/-+/g, '-')
                                .replace(/(^-|-$)/g, '');
                            setFormData((prev) => ({
                                ...prev,
                                basic: { ...prev.basic, title },
                                slug: autoSlug,
                            }));
                        }}
                    />
                    <div className="mt-sm">
                        <label style={{ fontSize: '0.82rem', color: '#6b7280', display: 'block', marginBottom: '0.25rem' }}>
                            Upload Brochure (PDF)
                        </label>
                        {formData.brochureUrl && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                                <a href={formData.brochureUrl} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.82rem', color: '#3f83ff' }}>
                                    View uploaded brochure
                                </a>
                                <button
                                    type="button"
                                    className="btn btn-sm btn-danger"
                                    style={{ fontSize: '0.72rem', padding: '0 6px' }}
                                    onClick={() => setFormData({ ...formData, brochureUrl: '' })}
                                >Remove</button>
                            </div>
                        )}
                        <label
                            htmlFor="brochure-upload"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                padding: '0.45rem 1.1rem', background: '#3f83ff', color: 'white',
                                borderRadius: '7px', fontSize: '0.85rem', fontWeight: 500,
                                cursor: 'pointer', userSelect: 'none',
                            }}
                        >
                            📎 Upload PDF
                        </label>
                        <input
                            id="brochure-upload"
                            type="file"
                            accept=".pdf,application/pdf"
                            style={{ display: 'none' }}
                            onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (!file) return;
                                const reader = new FileReader();
                                reader.onload = (ev) => {
                                    const dataUrl = ev.target?.result as string | undefined;
                                    if (!dataUrl) return;
                                    setFormData((prev) => ({ ...prev, brochureUrl: dataUrl }));
                                };
                                reader.readAsDataURL(file);
                                (e.target as HTMLInputElement).value = '';
                            }}
                        />
                    </div>
                    <input
                        className="input mt-sm"
                        placeholder="Location (e.g. Kharadi, Pune)"
                        value={formData.basic.location}
                        onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, location: e.target.value } })}
                    />
                    <input
                        className="input mt-sm"
                        placeholder="Subtitle (e.g. Premium residences designed for modern urban families)"
                        value={formData.overview}
                        onChange={(e) => setFormData({ ...formData, overview: e.target.value })}
                    />
                    <input
                        className="input mt-sm"
                        placeholder="Price (e.g. Starting from ₹ 1.57 Cr* (+ Taxes))"
                        value={formData.basic.price}
                        onChange={(e) => setFormData({ ...formData, basic: { ...formData.basic, price: e.target.value } })}
                    />
                </div>

                {/* Carpet Area */}
                <div className="mt-md property-section">
                    <input
                        className="input"
                        placeholder="Carpet Areas Starting From (e.g. 1150 sq.ft)"
                        value={formData.carpetArea}
                        onChange={(e) => setFormData({ ...formData, carpetArea: e.target.value })}
                    />
                </div>

                {/* Gallery */}
                <div className="mt-md property-section">
                    <h4>Gallery</h4>
                    <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.75rem' }}>
                        Click a preset to create a tab, or add a custom one. Then click any tab pill below to upload images into it.
                    </p>

                    {/* Preset tab quick-add chips */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                        {PRESET_GALLERY_TABS.map((label) => {
                            const exists = (formData.galleryCategories || []).some((c) => c.label === label);
                            return (
                                <button
                                    key={label}
                                    type="button"
                                    className="btn btn-sm"
                                    style={{ opacity: exists ? 0.45 : 1, cursor: exists ? 'default' : 'pointer', fontSize: '0.78rem' }}
                                    disabled={exists}
                                    onClick={() => { addGalleryCategory(label); setSelectedGalleryTab(label); }}
                                >
                                    {exists ? '✓' : '+'} {label}
                                </button>
                            );
                        })}
                    </div>

                    {/* Custom tab input */}
                    <div className="property-spec-row" style={{ marginBottom: '0.75rem' }}>
                        <input id="new-gallery-tab" className="input" placeholder="Custom tab name (e.g. Rooftop, Pool Area)" />
                        <button className="btn btn-sm" onClick={() => {
                            const el = document.getElementById('new-gallery-tab') as HTMLInputElement | null;
                            if (!el) return;
                            const val = el.value.trim();
                            if (!val) return;
                            addGalleryCategory(val);
                            setSelectedGalleryTab(val);
                            el.value = '';
                        }}>+ Add</button>
                    </div>

                    {/* Tab pills — click to select which tab to upload into */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.75rem' }}>
                        <button
                            type="button"
                            onClick={() => setSelectedGalleryTab('')}
                            style={{
                                padding: '0.3rem 0.8rem', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer',
                                border: `1.5px solid ${selectedGalleryTab === '' ? '#3f83ff' : '#d1d5db'}`,
                                background: selectedGalleryTab === '' ? '#eff6ff' : 'white',
                                color: selectedGalleryTab === '' ? '#1d4ed8' : '#374151',
                            }}
                        >
                            Default {formData.gallery.length > 0 && <span style={{ opacity: 0.6, fontSize: '0.72rem' }}>({formData.gallery.length})</span>}
                        </button>
                        {(formData.galleryCategories || []).map((c) => (
                            <button
                                key={c.label}
                                type="button"
                                onClick={() => setSelectedGalleryTab(c.label)}
                                style={{
                                    padding: '0.3rem 0.8rem', borderRadius: '999px', fontSize: '0.82rem', fontWeight: 500, cursor: 'pointer',
                                    border: `1.5px solid ${selectedGalleryTab === c.label ? '#3f83ff' : '#d1d5db'}`,
                                    background: selectedGalleryTab === c.label ? '#eff6ff' : 'white',
                                    color: selectedGalleryTab === c.label ? '#1d4ed8' : '#374151',
                                }}
                            >
                                {c.label} {c.images.length > 0 && <span style={{ opacity: 0.6, fontSize: '0.72rem' }}>({c.images.length})</span>}
                            </button>
                        ))}
                    </div>

                    {/* Upload panel — file upload only, targets the active tab */}
                    <div style={{ padding: '1rem', border: '1px solid #e5e7eb', borderRadius: '8px', background: '#fafafa' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.6rem' }}>
                            <strong style={{ fontSize: '0.88rem' }}>
                                Uploading to: <span style={{ color: '#3f83ff' }}>{selectedGalleryTab || 'Default'}</span>
                            </strong>
                            {selectedGalleryTab !== '' && (formData.galleryCategories || []).some((c) => c.label === selectedGalleryTab) && (
                                <button
                                    type="button"
                                    className="btn btn-sm btn-danger"
                                    style={{ fontSize: '0.75rem' }}
                                    onClick={() => { removeGalleryCategory(selectedGalleryTab); setSelectedGalleryTab(''); }}
                                >
                                    Remove tab
                                </button>
                            )}
                        </div>

                        <label
                            htmlFor="gallery-upload"
                            style={{
                                display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                padding: '0.45rem 1.1rem', background: '#3f83ff', color: 'white',
                                borderRadius: '7px', fontSize: '0.85rem', fontWeight: 500,
                                cursor: 'pointer', userSelect: 'none',
                            }}
                        >
                            🖼 Upload Images
                        </label>
                        <input
                            id="gallery-upload"
                            type="file"
                            accept="image/*"
                            multiple
                            style={{ display: 'none' }}
                            onChange={(e) => {
                                const files = e.target.files;
                                if (!files || files.length === 0) return;
                                const tab = selectedGalleryTab;
                                Array.from(files).forEach((file) => {
                                    const reader = new FileReader();
                                    reader.onload = (ev) => {
                                        const dataUrl = ev.target?.result as string | undefined;
                                        if (!dataUrl) return;
                                        addGalleryImage(dataUrl, tab || undefined);
                                    };
                                    reader.readAsDataURL(file);
                                });
                                (e.target as HTMLInputElement).value = '';
                            }}
                        />

                        {/* Image previews */}
                        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: '0.75rem' }}>
                            {(selectedGalleryTab === ''
                                ? formData.gallery
                                : (formData.galleryCategories || []).find((c) => c.label === selectedGalleryTab)?.images ?? []
                            ).map((url, i) => (
                                <div key={i} style={{ position: 'relative' }}>
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={url} alt={`img-${i}`} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e5e7eb', display: 'block' }} />
                                    <button
                                        className="btn btn-sm btn-danger"
                                        style={{ position: 'absolute', top: '-6px', right: '-6px', padding: '0 5px', fontSize: '0.75rem', lineHeight: '1.4' }}
                                        onClick={() => removeGalleryImage(selectedGalleryTab || undefined, i)}
                                    >×</button>
                                </div>
                            ))}
                            {(selectedGalleryTab === ''
                                ? formData.gallery
                                : (formData.galleryCategories || []).find((c) => c.label === selectedGalleryTab)?.images ?? []
                            ).length === 0 && (
                                <p style={{ color: '#9ca3af', fontSize: '0.85rem', margin: 0 }}>No images yet — upload one above.</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* Amenities - Preset Checkboxes */}
                <div className="mt-md property-section">
                    <h4>Amenities</h4>
                    <p className="text-muted" style={{ fontSize: '0.8rem', marginBottom: '0.75rem' }}>Select all amenities available in this property</p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: '0.5rem' }}>
                        {PRESET_AMENITIES.map((amenity) => {
                            const isSelected = formData.amenities.some((a) => a.icon === amenity.icon);
                            return (
                                <label
                                    key={amenity.icon}
                                    style={{
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem',
                                        padding: '0.5rem 0.75rem',
                                        border: `1.5px solid ${isSelected ? '#3f83ff' : '#e5e7eb'}`,
                                        borderRadius: '8px',
                                        cursor: 'pointer',
                                        background: isSelected ? '#eff6ff' : 'white',
                                        fontSize: '0.85rem',
                                        fontWeight: isSelected ? 500 : 400,
                                        color: isSelected ? '#1d4ed8' : '#374151',
                                        transition: 'all 0.15s',
                                    }}
                                >
                                    <input
                                        type="checkbox"
                                        checked={isSelected}
                                        onChange={() => {
                                            if (isSelected) {
                                                setFormData({ ...formData, amenities: formData.amenities.filter((a) => a.icon !== amenity.icon) });
                                            } else {
                                                setFormData({ ...formData, amenities: [...formData.amenities, { name: amenity.name, icon: amenity.icon }] });
                                            }
                                        }}
                                        style={{ accentColor: '#3f83ff' }}
                                    />
                                    {amenity.name}
                                </label>
                            );
                        })}
                    </div>
                    {formData.amenities.length > 0 && (
                        <p className="text-muted" style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>
                            {formData.amenities.length} amenit{formData.amenities.length === 1 ? 'y' : 'ies'} selected
                        </p>
                    )}

                    {/* Custom amenity editor */}
                    <div className="mt-sm">
                        <h5 style={{ marginBottom: '0.5rem' }}>Custom / Selected Amenities</h5>
                        {formData.amenities.map((a, i) => (
                            <div key={i} className="property-spec-row mt-sm">
                                <input className="input" placeholder="Amenity name" value={a.name} onChange={(e) => updateAmenity(i, 'name', e.target.value)} />
                                <input className="input" placeholder="Icon (key or URL)" value={a.icon} onChange={(e) => updateAmenity(i, 'icon', e.target.value)} />
                                <button className="btn btn-sm btn-danger" onClick={() => removeAmenity(i)}>Remove</button>
                            </div>
                        ))}
                        <button className="btn btn-sm mt-sm" onClick={addAmenity}>+ Add Custom Amenity</button>
                    </div>
                </div>

                {/* Floor Plans */}
                <div className="mt-md property-section">
                    <h4>Floor Plans</h4>
                    {formData.floorPlans.map((fp, i) => (
                        <div key={i} style={{ padding: '0.75rem', border: '1px solid #e5e7eb', borderRadius: '8px', marginTop: '0.5rem', background: '#fafafa' }}>
                            <div className="property-spec-row">
                                <select
                                    className="select"
                                    value={fp.type}
                                    onChange={(e) => updateFloorPlan(i, 'type', e.target.value)}
                                >
                                    {BHK_OPTIONS.map((t) => <option key={t} value={t}>{t}</option>)}
                                </select>
                                <input className="input" placeholder="Area (e.g. 650 sq.ft)" value={fp.area} onChange={(e) => updateFloorPlan(i, 'area', e.target.value)} />
                                <input className="input" placeholder="Price (optional)" value={fp.price} onChange={(e) => updateFloorPlan(i, 'price', e.target.value)} />
                                <button className="btn btn-sm btn-danger" onClick={() => removeFloorPlan(i)}>Remove</button>
                            </div>
                            <div style={{ marginTop: '0.5rem' }}>
                                {fp.image && (
                                    // eslint-disable-next-line @next/next/no-img-element
                                    <img
                                        src={fp.image}
                                        alt="floor-plan"
                                        style={{ width: '120px', height: '90px', objectFit: 'cover', borderRadius: '6px', border: '1px solid #e5e7eb', display: 'block', marginBottom: '0.4rem' }}
                                    />
                                )}
                                <label
                                    htmlFor={`floor-plan-img-${i}`}
                                    style={{
                                        display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
                                        padding: '0.4rem 1rem', background: fp.image ? '#f3f4f6' : '#3f83ff',
                                        color: fp.image ? '#374151' : 'white',
                                        border: fp.image ? '1px solid #d1d5db' : 'none',
                                        borderRadius: '7px', fontSize: '0.82rem', fontWeight: 500,
                                        cursor: 'pointer', userSelect: 'none',
                                    }}
                                >
                                    {fp.image ? '🔄 Replace Image' : '🖼 Upload Floor Plan Image'}
                                </label>
                                <input
                                    id={`floor-plan-img-${i}`}
                                    type="file"
                                    accept="image/*"
                                    style={{ display: 'none' }}
                                    onChange={(e) => {
                                        const file = e.target.files?.[0];
                                        if (!file) return;
                                        const reader = new FileReader();
                                        reader.onload = (ev) => {
                                            const dataUrl = ev.target?.result as string | undefined;
                                            if (!dataUrl) return;
                                            updateFloorPlan(i, 'image', dataUrl);
                                        };
                                        reader.readAsDataURL(file);
                                        (e.target as HTMLInputElement).value = '';
                                    }}
                                />
                            </div>
                        </div>
                    ))}
                    <button className="btn btn-sm mt-sm" onClick={addFloorPlan}>+ Add Floor Plan</button>
                </div>

                {/* Nearby Locations */}
                <div className="mt-md property-section">
                    <h4>Nearby Locations</h4>
                    {formData.nearbyLocations.map((nl, i) => (
                        <div key={nl.id} className="property-spec-row mt-sm">
                            <select
                                className="select"
                                value={nl.type}
                                onChange={(e) => updateNearby(i, 'type', e.target.value)}
                            >
                                {NEARBY_TYPES.map((t) => (
                                    <option key={t.value} value={t.value}>{t.label}</option>
                                ))}
                            </select>
                            <input className="input" placeholder="Name (e.g. D.Y Patil)" value={nl.name} onChange={(e) => updateNearby(i, 'name', e.target.value)} />
                            <input className="input" placeholder="Distance (e.g. 2.1 km)" value={nl.distance} onChange={(e) => updateNearby(i, 'distance', e.target.value)} />
                            <button className="btn btn-sm btn-danger" onClick={() => removeNearby(i)}>Remove</button>
                        </div>
                    ))}
                    <button className="btn btn-sm mt-sm" onClick={addNearby}>+ Add Nearby Location</button>
                </div>

                {/* Location Map */}
                <div className="mt-md property-section">
                    <h4>Location Map</h4>
                    <input
                        className="input"
                        placeholder='Paste Google Maps embed <iframe> code or the src URL'
                        value={formData.mapUrl || ""}
                        onChange={(e) => {
                            let val = e.target.value.trim();
                            // If user pastes the full <iframe> HTML, extract just the src URL
                            const srcMatch = val.match(/src=["']([^"']+)["']/);
                            if (srcMatch) val = srcMatch[1];
                            setFormData({ ...formData, mapUrl: val });
                        }}
                    />
                    <p className="text-xs text-gray-400 mt-1">
                        In Google Maps → Share → Embed a map → copy the entire &lt;iframe&gt; code and paste here.
                    </p>
                </div>

                {/* SEO */}
                <div className="mt-md property-section">
                    <h4>SEO</h4>
                    <input
                        className="input"
                        placeholder="Meta Title"
                        value={formData.seo.metaTitle}
                        onChange={(e) => setFormData({ ...formData, seo: { ...formData.seo, metaTitle: e.target.value } })}
                    />
                    <textarea
                        className="textarea mt-sm"
                        placeholder="Meta Description"
                        value={formData.seo.metaDescription}
                        onChange={(e) => setFormData({ ...formData, seo: { ...formData.seo, metaDescription: e.target.value } })}
                    />
                </div>

                {/* Save/Add */}
                <div className="mt-md">
                    {editingIndex !== null ? (
                        <>
                            <button className="btn btn-primary" onClick={handleSave}>Save Property</button>
                            <button className="btn btn-secondary" style={{ marginLeft: '0.5rem' }} onClick={() => { setEditingIndex(null); setFormData(emptyProperty); }}>Cancel</button>
                        </>
                    ) : (
                        <button className="btn btn-primary" onClick={handleAdd}>Add Property</button>
                    )}
                </div>
            </div>

            {/* Property List */}
            <div className="mt-lg">
                {properties.length === 0 && (
                    <div className="card mt-md" style={{ textAlign: 'center', padding: '2rem' }}>
                        <p className="text-muted">No properties added yet. Use the form above to add your first property.</p>
                    </div>
                )}
                {properties.map((p, i) => (
                    <div key={i} className="card mt-md flex-between">
                        <div>
                            <strong>{p.basic.title}</strong>
                            <p className="text-muted">{p.basic.location}</p>
                            <p className="mt-xs">{p.basic.price}</p>
                            <span
                                className={`badge ${p.status === 'active' ? 'badge-success' : p.status === 'sold' ? 'badge-danger' : 'badge-warning'}`}
                            >
                                {p.status}
                            </span>
                            {p.projectStatus && (
                                <span className="badge badge-success" style={{ marginLeft: '0.5rem' }}>{p.projectStatus}</span>
                            )}
                            {p.isFeatured && <span className="badge badge-warning" style={{ marginLeft: '0.5rem' }}>Featured</span>}
                            {p.bhkTypes && <span className="badge" style={{ marginLeft: '0.5rem' }}>{p.bhkTypes}</span>}
                        </div>
                        <div>
                            <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(i)}>Edit</button>
                            <button className="btn btn-danger btn-sm" onClick={() => handleDelete(i)}>Delete</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
