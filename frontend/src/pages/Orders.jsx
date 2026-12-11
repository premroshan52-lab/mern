import { Link } from "react-router-dom";
import { ClipboardList, ShoppingBag } from "lucide-react";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";

function Orders() {
    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="Your marketplace activity"
                title="Purchase history"
                description="A clear place for the things you’ve bought through campus."
            />
            <section className="surface-card orders-empty">
                <EmptyState
                    icon={ClipboardList}
                    title="No purchase history yet"
                    description="Order records aren’t provided by the current marketplace service, so there’s nothing to show here yet."
                    action={<Link className="button-secondary" to="/products"><ShoppingBag size={15} /> Browse the marketplace</Link>}
                />
            </section>
        </div>
    );
}

export default Orders;
