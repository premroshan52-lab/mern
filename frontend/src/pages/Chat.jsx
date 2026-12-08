import { useState, useEffect, useRef } from "react";
import { Send, MessageCircle } from "lucide-react";
import socket from "../services/socket";

function Chat({ user, messages = [], connected }) {

    const [text, setText] = useState("");
    const [error, setError] = useState("");
    const [sending, setSending] = useState(false);

    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({
            behavior: "smooth"
        });
    }, [messages]);

    const sendMessage = (e) => {
        e.preventDefault();

        if (!text.trim() || !connected || sending) {
            return;
        }

        setError("");
        setSending(true);

        socket.timeout(5000).emit(
            "sendMessage",
            text,
            (err, response) => {

                setSending(false);

                if (err) {
                    setError("Message delivery could not be confirmed");
                    return;
                }

                if (!response?.success) {
                    setError(response?.message || "Message failed");
                    return;
                }

                setText("");
            }
        );
    };

    return (
        <div className="p-4">

            <div className="flex justify-between items-center mb-5">

                <div>
                    <h1 className="text-3xl font-bold">
                        Workspace Chat
                    </h1>

                    <p className="text-gray-500">
                        Chat with campus marketplace members
                    </p>
                </div>

                <span className={`text-sm px-3 py-1 rounded-full ${
                    connected
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                }`}>
                    {connected ? "Connected" : "Offline"}
                </span>

            </div>

            <div className="bg-white shadow rounded-lg">

                <div className="flex items-center gap-3 border-b p-4">

                    <MessageCircle className="text-blue-600" />

                    <h2 className="font-semibold">
                        General Chat
                    </h2>

                </div>

                <div className="h-96 overflow-y-auto p-5 space-y-4">

                    {messages.length === 0 && (
                        <p className="text-center text-gray-400">
                            Start a conversation
                        </p>
                    )}

                    {messages.map((msg) => {

                        const ownMessage =
                            msg.userId === String(user?._id || user?.id);

                        return (
                            <div
                                key={msg.id}
                                className={`flex ${
                                    ownMessage
                                        ? "justify-end"
                                        : "justify-start"
                                }`}
                            >

                                <div className={`max-w-[80%] rounded-lg p-3 break-words ${
                                    ownMessage
                                        ? "bg-blue-600 text-white"
                                        : "bg-gray-100 text-black"
                                }`}>

                                    <p className="text-xs font-semibold mb-1">
                                        {msg.name} · {msg.role}
                                    </p>

                                    <p>{msg.text}</p>

                                    <p className="text-xs opacity-70 mt-2">
                                        {new Date(msg.time).toLocaleTimeString()}
                                    </p>

                                </div>

                            </div>
                        );
                    })}

                    <div ref={bottomRef}></div>

                </div>

                {error && (
                    <p className="text-red-500 px-4 text-sm">
                        {error}
                    </p>
                )}

                <form
                    onSubmit={sendMessage}
                    className="flex gap-3 border-t p-4"
                >

                    <input
                        type="text"
                        value={text}
                        maxLength={500}
                        onChange={(e) => setText(e.target.value)}
                        placeholder="Type a message..."
                        className="flex-1 min-w-0 border rounded-lg p-3 outline-none"
                    />

                    <button
                        type="submit"
                        disabled={!connected || !text.trim() || sending}
                        className="bg-blue-600 text-white px-5 rounded-lg flex items-center gap-2 disabled:opacity-50"
                    >

                        <Send size={18} />

                        {sending ? "Sending..." : "Send"}

                    </button>

                </form>

            </div>

        </div>
    );
}

export default Chat;