import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
    Activity,
    ArrowRight,
    BookOpenCheck,
    CirclePlus,
    Package,
    ShoppingBag,
    Sparkles,
} from "lucide-react";
import {
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
} from "recharts";
import { toast } from "sonner";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";
import ProductArtwork from "../components/ProductArtwork";
import { getProducts } from "../services/ProductApi";
import { getTasks } from "../services/TaskApi";

const chartColors = ["#174c3c", "#8ba95e", "#d0a45b", "#6f99a1", "#b77c67", "#9279a6"];

function getOwnerId(product) {
    const owner = product?.createdBy;
    return typeof owner === "string" ? owner : owner?._id || owner?.id;
}

function Dashboard({ user }) {
    const [products, setProducts] = useState([]);
    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState(false);

    useEffect(() => {
        let active = true;
        Promise.allSettled([getProducts(), getTasks()])
            .then(([productResult, taskResult]) => {
                if (!active) return;
                let hasError = false;
                if (productResult.status === "fulfilled" && Array.isArray(productResult.value)) {
                    setProducts(productResult.value);
                } else {
                    hasError = true;
                }
                if (taskResult.status === "fulfilled" && Array.isArray(taskResult.value)) {
                    setTasks(taskResult.value);
                } else {
                    hasError = true;
                }
                setLoadError(hasError);
                if (hasError) toast.error("Some dashboard data could not be loaded.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });
        return () => { active = false; };
    }, []);

    const myListings = useMemo(() => {
        const id = String(user?._id || user?.id || "");
        return products.filter((product) => String(getOwnerId(product) || "") === id).length;
    }, [products, user]);

    const categories = useMemo(() => {
        const counts = products.reduce((result, product) => {
            const name = product.category || "Uncategorized";
            result[name] = (result[name] || 0) + 1;
            return result;
        }, {});
        return Object.entries(counts).map(([name, value]) => ({ name, value }));
    }, [products]);

    const recentProducts = useMemo(() => [...products]
        .sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0))
        .slice(0, 4), [products]);

    const metrics = [
        { label: "Campus listings", value: products.length, icon: Package },
        { label: "Your listings", value: myListings, icon: ShoppingBag },
        { label: "Your tasks", value: tasks.length, icon: BookOpenCheck },
        { label: "Categories", value: categories.length, icon: Activity },
    ];

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="Your campus, at a glance"
                title={`Good ${new Date().getHours() < 12 ? "morning" : new Date().getHours() < 18 ? "afternoon" : "evening"}, ${user?.name?.split(" ")[0] || "there"}`}
                description="A little space to see what’s moving around your campus."
                actions={<span className="status-pill"><span className="status-dot" />Community workspace</span>}
            />

            {loadError && (
                <div className="inline-notice" role="status">
                    Some dashboard numbers are unavailable right now. The values shown reflect the data that loaded.
                </div>
            )}

            {loading ? (
                <div className="metric-grid" aria-label="Loading dashboard data">
                    {[1, 2, 3, 4].map((item) => <div className="skeleton metric-skeleton" key={item} />)}
                </div>
            ) : (
                <motion.section className="metric-grid" initial="hidden" animate="show" variants={{
                    hidden: {},
                    show: { transition: { staggerChildren: 0.06 } },
                }}>
                    {metrics.map(({ label, value, icon: Icon }) => (
                        <motion.article
                            className="metric-card"
                            key={label}
                            variants={{ hidden: { opacity: 0, y: 8 }, show: { opacity: 1, y: 0 } }}
                            transition={{ duration: 0.25 }}
                        >
                            <div className="metric-card-head">
                                <span className="metric-label">{label}</span>
                                <span className="metric-icon"><Icon size={16} /></span>
                            </div>
                            <strong className="metric-value">{value}</strong>
                        </motion.article>
                    ))}
                </motion.section>
            )}

            <section className="quick-actions" aria-label="Quick links">
                <Link to="/products" className="quick-action">
                    <span className="quick-action-icon"><ShoppingBag size={17} /></span>
                    <span>Explore campus finds</span>
                    <ArrowRight className="quick-action-arrow" size={15} />
                </Link>
                <Link to="/sell-product" className="quick-action">
                    <span className="quick-action-icon"><CirclePlus size={17} /></span>
                    <span>List something useful</span>
                    <ArrowRight className="quick-action-arrow" size={15} />
                </Link>
                <Link to="/tasks" className="quick-action">
                    <span className="quick-action-icon"><Sparkles size={17} /></span>
                    <span>Organize your work</span>
                    <ArrowRight className="quick-action-arrow" size={15} />
                </Link>
            </section>

            <section className="dashboard-grid">
                <article className="surface-card dashboard-panel">
                    <div className="panel-heading">
                        <div>
                            <h2 className="section-title">The marketplace mix</h2>
                            <p className="section-subtitle">Live listing counts by category</p>
                        </div>
                        <Link className="text-link" to="/products">Browse all <ArrowRight size={13} /></Link>
                    </div>
                    {loading ? (
                        <div className="skeleton chart-skeleton" />
                    ) : categories.length ? (
                        <div className="category-chart">
                            <div className="chart-wrap">
                                <ResponsiveContainer width="100%" height="100%">
                                    <PieChart>
                                        <Pie
                                            data={categories}
                                            dataKey="value"
                                            nameKey="name"
                                            innerRadius="62%"
                                            outerRadius="88%"
                                            paddingAngle={3}
                                            stroke="none"
                                        >
                                            {categories.map((category, index) => (
                                                <Cell key={category.name} fill={chartColors[index % chartColors.length]} />
                                            ))}
                                        </Pie>
                                        <Tooltip
                                            formatter={(value, name) => [`${value} listing${value === 1 ? "" : "s"}`, name]}
                                            contentStyle={{ borderRadius: 12, border: "1px solid var(--app-border)", background: "var(--app-surface)", color: "var(--app-ink)", fontSize: 11 }}
                                        />
                                    </PieChart>
                                </ResponsiveContainer>
                                <div className="chart-center">
                                    <strong>{products.length}</strong>
                                    <span>listings</span>
                                </div>
                            </div>
                            <div className="chart-legend">
                                {categories.map((category, index) => (
                                    <div className="chart-legend-row" key={category.name}>
                                        <span className="legend-swatch" style={{ backgroundColor: chartColors[index % chartColors.length] }} />
                                        <span>{category.name}</span>
                                        <strong>{category.value}</strong>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <EmptyState
                            icon={Package}
                            title="A fresh page"
                            description="When campus listings arrive, you’ll see the category mix here."
                            action={<Link className="button-secondary" to="/products">Explore marketplace</Link>}
                        />
                    )}
                </article>

                <article className="surface-card dashboard-panel">
                    <div className="panel-heading">
                        <div>
                            <h2 className="section-title">Fresh around campus</h2>
                            <p className="section-subtitle">Recently added marketplace listings</p>
                        </div>
                        <span className="mini-count">{loading ? "…" : recentProducts.length}</span>
                    </div>
                    {loading ? (
                        <div className="recent-list">
                            {[1, 2, 3].map((item) => <div className="skeleton recent-skeleton" key={item} />)}
                        </div>
                    ) : recentProducts.length ? (
                        <div className="recent-list">
                            {recentProducts.map((product) => (
                                <Link className="recent-product" to="/products" key={product._id}>
                                    <ProductArtwork product={product} compact />
                                    <span className="recent-product-copy">
                                        <strong>{product.name}</strong>
                                        <span>{product.category} · ₹{Number(product.price).toLocaleString("en-IN")}</span>
                                    </span>
                                </Link>
                            ))}
                        </div>
                    ) : (
                        <EmptyState
                            icon={Package}
                            title="Nothing listed just yet"
                            description="Your campus feed will start filling up as students share things."
                            action={<Link className="button-primary" to="/sell-product">List an item</Link>}
                        />
                    )}
                </article>
            </section>
        </div>
    );
}

export default Dashboard;
