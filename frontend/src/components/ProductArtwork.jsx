import { BookOpen, Laptop, PackageOpen, Pencil } from "lucide-react";

const categoryArt = {
    books: { icon: BookOpen, tone: "art-sage" },
    electronics: { icon: Laptop, tone: "art-sky" },
    stationery: { icon: Pencil, tone: "art-citrus" },
    others: { icon: PackageOpen, tone: "art-peach" },
};

function ProductArtwork({ product, compact = false }) {
    const category = String(product?.category || "").toLowerCase();
    const art = categoryArt[category] || categoryArt.others;
    const Icon = art.icon;
    const image = product?.image || product?.imageUrl || product?.photo || product?.images?.[0];
    const imageUrl = typeof image === "string" ? image : image?.url;

    return (
        <div className={`product-artwork ${art.tone}${compact ? " compact" : ""}`}>
            {imageUrl ? (
                <img
                    src={imageUrl}
                    alt={product?.name || "Marketplace listing"}
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.style.display = "none";
                    }}
                />
            ) : (
                <>
                    <span className="art-glow" />
                    <Icon size={compact ? 27 : 42} strokeWidth={1.2} />
                    <span className="art-category">{product?.category || "Campus find"}</span>
                </>
            )}
        </div>
    );
}

export default ProductArtwork;
