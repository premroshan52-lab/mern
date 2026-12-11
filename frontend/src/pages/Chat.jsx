import { useEffect, useRef, useState } from "react";
import { MessageCircle, Send, Wifi, WifiOff } from "lucide-react";
import { toast } from "sonner";
import PageHeading from "../components/PageHeading";
import socket from "../services/socket";

function Chat({ user, messages = [], connected }) {
    const [text, setText] = useState("");
    const [sending, setSending] = useState(false);
    const bottomRef = useRef(null);
    const userId = String(user?._id || user?.id || "");

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
    }, [messages]);

    const sendMessage = (event) => {
        event.preventDefault();
        const content = text.trim();
        if (!content || !connected || sending) return;

        setSending(true);
        socket.timeout(5000).emit("sendMessage", content, (error, response) => {
            setSending(false);
            if (error) {
                toast.error("Message delivery could not be confirmed.");
                return;
            }
            if (!response?.success) {
                toast.error(response?.message || "Your message could not be sent.");
                return;
            }
            setText("");
        });
    };

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="The common room"
                title="Good conversations start here."
                description="A shared chat for students in your campus marketplace workspace."
                actions={<span className={`status-pill connection-pill${connected ? " is-live" : " is-offline"}`}>{connected ? <Wifi size={13} /> : <WifiOff size={13} />}{connected ? "Connected" : "Offline"}</span>}
            />
            <section className="surface-card chat-window">
                <header className="chat-room-header">
                    <span className="chat-room-avatar"><MessageCircle size={18} /></span>
                    <div className="chat-room-name">
                        <strong>Campus common room</strong>
                        <span><span className={`presence-dot${connected ? " online" : ""}`} />{connected ? "Live with your community" : "Trying to reconnect"}</span>
                    </div>
                    <span className="chat-member-note">A shared space</span>
                </header>
                <div className="chat-messages" aria-live="polite">
                    {messages.length === 0 ? (
                        <div className="chat-welcome">
                            <span className="chat-welcome-icon"><MessageCircle size={21} /></span>
                            <h2>Pull up a chair.</h2>
                            <p>This is the start of the conversation. Say hello to your campus community.</p>
                        </div>
                    ) : (
                        messages.map((message, index) => {
                            const ownMessage = String(message.userId || "") === userId;
                            const time = new Date(message.time);
                            return (
                                <div className={`message-row${ownMessage ? " own-message" : ""}`} key={message.id || `${message.time}-${index}`}>
                                    {!ownMessage && <span className="message-avatar">{message.name?.trim()?.slice(0, 1) || "C"}</span>}
                                    <div className="message-bubble">
                                        {!ownMessage && <span className="message-author">{message.name || "Campus member"} <span>{message.role}</span></span>}
                                        <p>{message.text}</p>
                                        <time>{Number.isNaN(time.getTime()) ? "" : time.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</time>
                                    </div>
                                </div>
                            );
                        })
                    )}
                    <div ref={bottomRef} />
                </div>
                <form className="chat-composer" onSubmit={sendMessage}>
                    <input
                        aria-label="Write a message"
                        type="text"
                        value={text}
                        maxLength={500}
                        onChange={(event) => setText(event.target.value)}
                        placeholder={connected ? "Write a message…" : "Waiting for connection…"}
                        disabled={!connected}
                    />
                    <span className="chat-char-count">{text.length}/500</span>
                    <button className="button-primary chat-send" type="submit" disabled={!connected || !text.trim() || sending} aria-label="Send message">
                        <Send size={16} /> <span>{sending ? "Sending" : "Send"}</span>
                    </button>
                </form>
            </section>
        </div>
    );
}

export default Chat;
