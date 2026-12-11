import { Link } from "react-router-dom";
import {
    ArrowDownRight,
    ArrowRight,
    BookOpen,
    MessageCircle,
    Package,
    Sparkles,
} from "lucide-react";

function Home({ user }) {
    return (
        <div className="home-page">
            <section className="home-hero">
                <div className="home-copy">
                    <span className="home-overline"><span /> A little more campus, together</span>
                    <h1>Good things<br />go <em>around.</em></h1>
                    <p>A thoughtful campus marketplace for the things you need, the things you’re done with, and the people you meet along the way.</p>
                    <div className="home-actions">
                        <Link className="button-primary" to={user ? "/products" : "/register"}>{user ? "Explore the marketplace" : "Find your people"} <ArrowRight size={15} /></Link>
                        <Link className="home-secondary-link" to="/sell-product">Have something to share? <span>List it</span><ArrowDownRight size={14} /></Link>
                    </div>
                </div>
                <div className="home-art" aria-label="Illustration of books and campus objects">
                    <div className="home-orbit orbit-one" />
                    <div className="home-orbit orbit-two" />
                    <div className="home-sun" />
                    <div className="home-book book-back"><BookOpen size={35} /></div>
                    <div className="home-book book-front"><Package size={31} /></div>
                    <span className="home-art-note note-top">Pass it on ↗</span>
                    <span className="home-art-note note-bottom">Find your next thing.</span>
                    <Sparkles className="home-art-doodle" size={23} strokeWidth={1.5} />
                </div>
            </section>
            <section className="home-bottom">
                <div className="home-bottom-copy">
                    <span className="page-eyebrow">More than a marketplace</span>
                    <h2>Make campus<br />feel a little smaller.</h2>
                </div>
                <div className="home-features">
                    <article><span><Package size={17} /></span><h3>Good finds</h3><p>Browse what your campus community is sharing.</p></article>
                    <article><span><MessageCircle size={17} /></span><h3>Real connection</h3><p>Meet the people behind the listings in a shared space.</p></article>
                    <article><span><Sparkles size={17} /></span><h3>Room to focus</h3><p>Shape your next steps with your own AI-assisted task list.</p></article>
                </div>
            </section>
        </div>
    );
}

export default Home;
