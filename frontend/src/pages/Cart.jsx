import { Link } from "react-router-dom";
import { ShoppingCart, Sparkles } from "lucide-react";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";

function Cart() {
    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="Your shortlist"
                title="Saved finds"
                description="Keep the things you’re thinking about close by."
            />
            <section className="surface-card cart-empty">
                <EmptyState
                    icon={ShoppingCart}
                    title="Your shortlist is ready"
                    description="Cart and checkout aren’t connected to this campus marketplace yet. Explore listings and reach out through the details shared by the seller."
                    action={<Link className="button-primary" to="/products"><Sparkles size={15} /> Explore listings</Link>}
                />
            </section>
        </div>
    );
}

export default Cart;
