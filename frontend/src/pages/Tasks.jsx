import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Check, Circle, Pencil, Sparkles, Trash2 } from "lucide-react";
import { toast } from "sonner";
import EmptyState from "../components/EmptyState";
import PageHeading from "../components/PageHeading";
import { summarizeTask } from "../services/AiApi";
import { createTask, deleteTask, getTasks, updateTask } from "../services/TaskApi";

function Tasks() {
    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [summary, setSummary] = useState("");
    const [editId, setEditId] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [summarizing, setSummarizing] = useState(false);
    const [loadError, setLoadError] = useState("");

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            if (!Array.isArray(data)) throw new Error("Tasks could not be read.");
            setTasks(data);
            setLoadError("");
        } catch (error) {
            const message = error.response?.data?.message || error.message || "Unable to load your tasks.";
            setLoadError(message);
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { void Promise.resolve().then(fetchTasks); }, []);

    const handleSummarize = async () => {
        if (!description.trim()) {
            toast.error("Add a task description before asking for a summary.");
            return;
        }
        setSummarizing(true);
        try {
            const result = await summarizeTask(description);
            setSummary(result.summary || "");
            if (result.message) toast.success(result.message);
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to generate an AI summary.");
        } finally {
            setSummarizing(false);
        }
    };

    const resetForm = () => {
        setTitle("");
        setDescription("");
        setSummary("");
        setEditId(null);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setSaving(true);
        try {
            const payload = { title, description, summary };
            const result = editId ? await updateTask(editId, payload) : await createTask(payload);
            toast.success(result.message || (editId ? "Task updated." : "Task created."));
            resetForm();
            await fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to save this task.");
        } finally {
            setSaving(false);
        }
    };

    const handleEdit = (task) => {
        setEditId(task._id);
        setTitle(task.title || "");
        setDescription(task.description || "");
        setSummary(task.summary || "");
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleComplete = async (task) => {
        try {
            const result = await updateTask(task._id, { status: "Completed" });
            toast.success(result.message || "Task marked complete.");
            await fetchTasks();
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to update this task.");
        }
    };

    const handleDelete = async (task) => {
        if (!window.confirm(`Delete “${task.title}”?`)) return;
        try {
            const result = await deleteTask(task._id);
            setTasks((current) => current.filter((item) => item._id !== task._id));
            toast.success(result.message || "Task removed.");
        } catch (error) {
            toast.error(error.response?.data?.message || "Unable to delete this task.");
        }
    };

    const pendingCount = tasks.filter((task) => task.status !== "Completed").length;

    return (
        <div className="page-stack">
            <PageHeading
                eyebrow="A little help getting it together"
                title="AI task studio"
                description="Capture what’s on your mind, then use the existing AI summarizer to make a long brief easier to tackle."
                actions={<span className="status-pill">{pendingCount} open {pendingCount === 1 ? "task" : "tasks"}</span>}
            />
            <div className="tasks-layout">
                <form className="surface-card task-form" onSubmit={handleSubmit}>
                    <div className="sell-form-intro">
                        <span className="sell-icon"><Sparkles size={18} /></span>
                        <div>
                            <h2 className="section-title">{editId ? "Shape this task" : "Make a little plan"}</h2>
                            <p className="section-subtitle">Your tasks stay tied to your campus account.</p>
                        </div>
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="task-title">Task title</label>
                        <input id="task-title" className="field" placeholder="What are you working on?" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={200} required />
                    </div>
                    <div className="form-field">
                        <label className="form-label" htmlFor="task-description">Description</label>
                        <textarea id="task-description" className="textarea-field" placeholder="Add the brief, details, or next steps…" value={description} onChange={(event) => { setDescription(event.target.value); setSummary(""); }} rows={5} maxLength={5000} required disabled={summarizing} />
                    </div>
                    <button className="button-secondary summarize-button" type="button" onClick={handleSummarize} disabled={summarizing}>
                        <Sparkles size={15} /> {summarizing ? "Thinking…" : "Summarize with AI"}
                    </button>
                    <div className="form-field">
                        <label className="form-label" htmlFor="task-summary">Summary <span className="muted-copy">(optional)</span></label>
                        <textarea id="task-summary" className="textarea-field summary-field" placeholder="Your AI summary will appear here…" value={summary} onChange={(event) => setSummary(event.target.value)} rows={3} maxLength={2000} />
                    </div>
                    <div className="form-actions">
                        <button className="button-primary" type="submit" disabled={saving || summarizing}>{saving ? "Saving…" : editId ? "Save changes" : "Add to my tasks"}</button>
                        {editId && <button className="button-secondary" type="button" onClick={resetForm}>Cancel</button>}
                    </div>
                </form>

                <section className="task-list-section">
                    <div className="panel-heading task-list-heading">
                        <div>
                            <h2 className="section-title">Your task list</h2>
                            <p className="section-subtitle">{tasks.length} saved {tasks.length === 1 ? "task" : "tasks"}</p>
                        </div>
                    </div>
                    {loading ? (
                        <div className="task-list">
                            {[1, 2, 3].map((item) => <div className="skeleton task-skeleton" key={item} />)}
                        </div>
                    ) : loadError ? (
                        <section className="surface-card">
                            <EmptyState icon={Sparkles} title="Your task list couldn’t load" description={loadError} action={<button className="button-secondary" type="button" onClick={() => { setLoading(true); void fetchTasks(); }}>Try again</button>} />
                        </section>
                    ) : tasks.length ? (
                        <div className="task-list">
                            {tasks.map((task) => {
                                const completed = task.status === "Completed";
                                return (
                                    <motion.article className={`surface-card task-card${completed ? " completed" : ""}`} key={task._id} layout>
                                        <span className={`task-status-icon${completed ? " is-complete" : ""}`}>{completed ? <Check size={14} /> : <Circle size={14} />}</span>
                                        <div className="task-card-main">
                                            <div className="task-card-title-row">
                                                <h3>{task.title}</h3>
                                                <span className={`task-state ${completed ? "done" : ""}`}>{task.status || "Pending"}</span>
                                            </div>
                                            <p className="task-card-description">{task.description}</p>
                                            {task.summary && <p className="task-summary"><Sparkles size={13} /><span>{task.summary}</span></p>}
                                            <div className="task-actions">
                                                {!completed && <button className="text-button" type="button" onClick={() => handleComplete(task)}><Check size={13} /> Complete</button>}
                                                <button className="text-button" type="button" onClick={() => handleEdit(task)}><Pencil size={13} /> Edit</button>
                                                <button className="text-button danger-text" type="button" onClick={() => handleDelete(task)}><Trash2 size={13} /> Delete</button>
                                            </div>
                                        </div>
                                    </motion.article>
                                );
                            })}
                        </div>
                    ) : (
                        <section className="surface-card">
                            <EmptyState icon={Sparkles} title="Nothing on your list yet" description="Start with the next small thing. Add a task and keep your week moving." />
                        </section>
                    )}
                </section>
            </div>
        </div>
    );
}

export default Tasks;
