import { useState } from "react";
import type { Listing } from "../../types/listing";
import "./editListing.css";

type Props = {
    listing?: Listing;
    onSave?: (updated: any) => void;
};

export default function EditListing({ listing, onSave }: Props) {
    // Initial state with a mock array of images
    const [form, setForm] = useState({
        title: "Appartement avec vue panoramique",
        location: "101 Avenue Mehdi Ben Barka, Rabat, Morocco",
        price: 35,
        images: ["/src/assets/louer9.png"], // Changed to array
        description: "Petit mais très fonctionnel et bien situé."
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({
            ...prev,
            [name]: name === "price" ? Number(value) : value,
        }));
    };

    const handleAddImage = () => {
        const url = prompt("Enter image URL:"); // Simplified for example
        if (url) {
            setForm(prev => ({ ...prev, images: [...prev.images, url] }));
        }
    };

    const removeImage = (index: number) => {
        setForm(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    return (
        <div className="edit-listing-page">
            <header className="edit-header">
                <h1>Edit Listing</h1>
            </header>

            <div className="edit-grid">
                {/* Left Side: Images */}
                <section className="image-management">
                    <h3>Photos</h3>
                    <div className="image-grid">
                        {form.images.map((img, index) => (
                            <div key={index} className="image-card">
                                <img src={img} alt="Listing" />
                                <button type="button" className="delete-btn" onClick={() => removeImage(index)}>×</button>
                            </div>
                        ))}
                        <button type="button" className="add-image-placeholder" onClick={handleAddImage}>
                            <span>+ Add Photo</span>
                        </button>
                    </div>
                </section>

                {/* Right Side: Form */}
                <form id="edit-form" className="edit-listing-form" onSubmit={(e) => { e.preventDefault(); onSave?.(form); }}>
                    <div className="form-group">
                        <label>Title</label>
                        <input name="title" value={form.title} onChange={handleChange} required />
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Location</label>
                            <input name="location" value={form.location} onChange={handleChange} required />
                        </div>
                        <div className="form-group" style={{ flex: '0 0 150px' }}>
                            <label>Price (€)</label>
                            <input type="number" name="price" value={form.price} onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Description</label>
                        <textarea name="description" rows={6} value={form.description} onChange={handleChange} />
                    </div>
                    <div className="form-actions">
                        <button type="button" className="btn-secondary">Cancel</button>
                        <button type="submit" form="edit-form" className="btn-primary">Save changes</button>
                    </div>
                </form>
            </div>
        </div>
    );
}