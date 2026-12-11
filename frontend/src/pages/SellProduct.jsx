import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { ArrowLeft, CirclePlus, ShieldCheck } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import PageHeading from "../components/PageHeading";
import { createProduct } from "../services/ProductApi";

const schema = z.object({
    name: z.string().trim().min(3, "Use at least 3 characters.").max(100, "Keep the title under 100 characters."),
    category: z.enum(["Books", "Electronics", "Stationery", "Others"], { message: "Choose a category." }),
    price: z.coerce.number().positive("Enter a price greater than zero."),
    description: z.string().trim().min(10, "Add at least 10 characters so people know what it is.").max(1000, "Keep the description under 1,000 characters."),
});

function SellProduct() {
    const navigate = useNavigate();
    const [saving, setSaving] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
    } = useForm({ resolver: zodResolver(schema), defaultValues: { name: "", category: "", price: "", description: "" } });

    const onSubmit = async (values) => {
        setSaving(true);
        try {
            const result = await createProduct(values);
            toast.success(result.message || "Your listing is live.");
            reset();
            navigate("/products");
        } catch (error) {
            toast.error(error.response?.data?.message || "We couldn’t publish your listing. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="Give a good thing another chapter"
                title="List an item"
                description="Help another student find what they need. Clear details make for better campus hand-offs."
                actions={<Link className="button-quiet" to="/products"><ArrowLeft size={15} /> Back to marketplace</Link>}
            />
            <section className="sell-layout">
                <form className="surface-card sell-form" onSubmit={handleSubmit(onSubmit)} noValidate>
                    <div className="sell-form-intro">
                        <span className="sell-icon"><CirclePlus size={19} /></span>
                        <div>
                            <h2 className="section-title">Tell us about your item</h2>
                            <p className="section-subtitle">A few details are all it takes to post.</p>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="item-name">Item name</label>
                        <input id="item-name" className="field" placeholder="e.g. First-year calculus textbook" {...register("name")} />
                        <p className="field-error">{errors.name?.message}</p>
                    </div>
                    <div className="sell-fields-two">
                        <div className="form-field">
                            <label className="form-label" htmlFor="item-category">Category</label>
                            <select id="item-category" className="select-field" defaultValue="" {...register("category")}>
                                <option value="" disabled>Choose a category</option>
                                <option value="Books">Books</option>
                                <option value="Electronics">Electronics</option>
                                <option value="Stationery">Stationery</option>
                                <option value="Others">Others</option>
                            </select>
                            <p className="field-error">{errors.category?.message}</p>
                        </div>
                        <div className="form-field">
                            <label className="form-label" htmlFor="item-price">Price (₹)</label>
                            <input id="item-price" className="field" type="number" min="1" step="1" placeholder="0" {...register("price")} />
                            <p className="field-error">{errors.price?.message}</p>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="item-description">Description</label>
                        <textarea id="item-description" className="textarea-field" placeholder="Share the details a fellow student would want to know…" rows={5} {...register("description")} />
                        <p className="field-error">{errors.description?.message}</p>
                    </div>
                    <div className="sell-note"><ShieldCheck size={15} /><span>Your listing is shared with the campus marketplace community.</span></div>
                    <button className="button-primary sell-submit" type="submit" disabled={saving}>
                        {saving ? "Publishing…" : "Publish listing"}
                    </button>
                </form>
                <aside className="sell-aside">
                    <div className="sell-aside-art"><span>Pass it on.</span><span>Keep it useful.</span><CirclePlus size={31} strokeWidth={1.2} /></div>
                    <div className="surface-card sell-tip">
                        <span className="page-eyebrow">A helpful listing</span>
                        <h2 className="section-title">Details build trust.</h2>
                        <p className="section-subtitle">Include a clear title, the right category, a fair price and an honest description. Add condition details in your description if they matter.</p>
                    </div>
                </aside>
            </section>
        </div>
    );
}

export default SellProduct;
