import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownWideNarrow, CirclePlus, Search, SlidersHorizontal, X } from "lucide-react";
import { toast } from "sonner";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";
import ProductArtwork from "../components/ProductArtwork";
import { deleteProduct, getProducts, updateProduct } from "../services/ProductApi";

const initialForm = { name: "", description: "", price: "", category: "" };
const currency = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

function Products({ user }) {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All categories");
    const [sort, setSort] = useState("newest");
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(initialForm);
    const [saving, setSaving] = useState(false);

    const loadProducts = async () => {
        try {
            const data = await getProducts();
            if (!Array.isArray(data)) throw new Error("The marketplace returned an unexpected response.");
            setProducts(data);
            setError("");
        } catch (requestError) {
            const message = requestError.response?.data?.message || requestError.message || "Unable to load marketplace listings.";
            setError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { void Promise.resolve().then(loadProducts); }, []);

    const categoryOptions = useMemo(() => [
        "All categories",
        ...new Set(products.map((product) => product.category).filter(Boolean)),
    ], [products]);

    const visibleProducts = useMemo(() => {
        const query = search.trim().toLowerCase();
        return products
            .filter((product) => category === "All categories" || product.category === category)
            .filter((product) => !query || [product.name, product.description, product.category, product.createdBy?.name]
                .some((value) => String(value || "").toLowerCase().includes(query)))
            .sort((a, b) => {
                if (sort === "price-low") return Number(a.price) - Number(b.price);
                if (sort === "price-high") return Number(b.price) - Number(a.price);
                return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
            });
    }, [products, search, category, sort]);

    const beginEdit = (product) => {
        setEditing(product._id);
        setForm({
            name: product.name || "",
            description: product.description || "",
            price: product.price ?? "",
            category: product.category || "",
        });
    };

    const saveEdit = async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
            const result = await updateProduct(editing, { ...form, price: Number(form.price) });
            setProducts((current) => current.map((product) => product._id === editing ? (result.product || { ...product, ...form }) : product));
            setEditing(null);
            toast.success(result.message || "Listing updated.");
        } catch (requestError) {
            toast.error(requestError.response?.data?.message || "Unable to update this listing.");
        } finally {
            setSaving(false);
        }
    };

    const removeProduct = async (product) => {
        if (!window.confirm(`Remove “${product.name}” from the marketplace?`)) return;
        try {
            const result = await deleteProduct(product._id);
            setProducts((current) => current.filter((item) => item._id !== product._id));
            toast.success(result.message || "Listing removed.");
        } catch (requestError) {
            toast.error(requestError.response?.data?.message || "Unable to remove this listing.");
        }
    };

    const retryProducts = () => {
        setLoading(true);
        void loadProducts();
    };

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="The campus marketplace"
                title="Good things find new homes."
                description="Browse useful finds from your campus community. Search the listings, then connect with the people who posted them."
                actions={<Link className="button-primary" to="/sell-product"><CirclePlus size={15} /> List an item</Link>}
            />

            <section className="marketplace-toolbar surface-card">
                <label className="market-search">
                    <Search size={16} />
                    <input
                        aria-label="Search marketplace"
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                        placeholder="Search books, gear, notes..."
                    />
                    {search && <button type="button" aria-label="Clear search" onClick={() => setSearch("")}><X size={14} /></button>}
                </label>
                <label className="toolbar-select">
                    <SlidersHorizontal size={15} />
                    <select aria-label="Filter by category" value={category} onChange={(event) => setCategory(event.target.value)}>
                        {categoryOptions.map((option) => <option key={option}>{option}</option>)}
                    </select>
                </label>
                <label className="toolbar-select sort-select">
                    <ArrowDownWideNarrow size={15} />
                    <select aria-label="Sort listings" value={sort} onChange={(event) => setSort(event.target.value)}>
                        <option value="newest">Recently added</option>
                        <option value="price-low">Price: low to high</option>
                        <option value="price-high">Price: high to low</option>
                    </select>
                </label>
            </section>

            <div className="listing-result-line">
                <span>{loading ? "Finding listings…" : `${visibleProducts.length} ${visibleProducts.length === 1 ? "find" : "finds"} to explore`}</span>
                {user?.role === "admin" && <span className="muted-copy">Admin tools are available on each listing.</span>}
            </div>

            {editing && (
                <form className="edit-listing surface-card" onSubmit={saveEdit}>
                    <div className="edit-listing-heading">
                        <div>
                            <span className="page-eyebrow">Admin listing tools</span>
                            <h2 className="section-title">Edit listing</h2>
                        </div>
                        <button className="icon-button" type="button" onClick={() => setEditing(null)} aria-label="Close editor"><X size={16} /></button>
                    </div>
                    <div className="edit-fields">
                        <input className="field" aria-label="Product name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} required />
                        <input className="field" aria-label="Category" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })} required />
                        <input className="field" aria-label="Price in rupees" type="number" min="0" value={form.price} onChange={(event) => setForm({ ...form, price: event.target.value })} required />
                        <textarea className="textarea-field edit-description" aria-label="Description" value={form.description} onChange={(event) => setForm({ ...form, description: event.target.value })} required />
                    </div>
                    <div className="form-actions">
                        <button className="button-primary" type="submit" disabled={saving}>{saving ? "Saving…" : "Save changes"}</button>
                        <button className="button-secondary" type="button" onClick={() => setEditing(null)}>Cancel</button>
                    </div>
                </form>
            )}

            {loading ? (
                <div className="product-grid" aria-label="Loading listings">
                    {[1, 2, 3, 4].map((item) => <div className="skeleton product-skeleton" key={item} />)}
                </div>
            ) : error && products.length === 0 ? (
                <section className="surface-card"><EmptyState title="Marketplace unavailable" description={error} action={<button className="button-secondary" type="button" onClick={retryProducts}>Try again</button>} /></section>
            ) : visibleProducts.length ? (
                <motion.section className="product-grid" initial="hidden" animate="show" variants={{ hidden: {}, show: { transition: { staggerChildren: 0.045 } } }}>
                    <AnimatePresence>
                        {visibleProducts.map((product) => (
                            <motion.article
                                className="product-card surface-card"
                                key={product._id}
                                layout
                                variants={{ hidden: { opacity: 0, y: 10 }, show: { opacity: 1, y: 0 } }}
                                exit={{ opacity: 0, scale: 0.97 }}
                                transition={{ duration: 0.2 }}
                                whileHover={{ y: -3 }}
                            >
                                <ProductArtwork product={product} />
                                <div className="product-card-body">
                                    <div className="product-meta">
                                        <span className="category-chip">{product.category || "Campus find"}</span>
                                        {product.condition && <span className="condition-chip">{product.condition}</span>}
                                        <span className="product-owner">{product.createdBy?.name || "Campus member"}</span>
                                    </div>
                                    <h2 className="product-name">{product.name}</h2>
                                    <p className="product-description">{product.description}</p>
                                    <div className="product-card-footer">
                                        <strong className="product-price">{currency.format(Number(product.price) || 0)}</strong>
                                        {user?.role === "admin" && (
                                            <div className="product-admin-actions">
                                                <button className="text-button" type="button" onClick={() => beginEdit(product)}>Edit</button>
                                                <button className="text-button danger-text" type="button" onClick={() => removeProduct(product)}>Remove</button>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.article>
                        ))}
                    </AnimatePresence>
                </motion.section>
            ) : (
                <section className="surface-card">
                    <EmptyState
                        icon={Search}
                        title={search || category !== "All categories" ? "No finds match that search" : "This shelf is waiting"}
                        description={search || category !== "All categories" ? "Try another search or category to explore more listings." : "Be the first to share something useful with your campus community."}
                        action={search || category !== "All categories"
                            ? <button className="button-secondary" type="button" onClick={() => { setSearch(""); setCategory("All categories"); }}>Clear filters</button>
                            : <Link className="button-primary" to="/sell-product">List the first item</Link>}
                    />
                </section>
            )}
        </div>
    );
}

export default Products;
