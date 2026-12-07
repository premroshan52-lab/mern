import { useState, useEffect } from "react";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "../services/TaskApi";

import { summarizeTask } from "../services/AiApi";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [summary, setSummary] = useState("");
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);
    const [editId, setEditId] = useState(null);

    const fetchTasks = async () => {
        try {
            setTasks(await getTasks());
        } catch (error) {
            setMessage("Unable to fetch tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleSummarize = async () => {

        if (!description.trim()) {
            setMessage("Enter task description");
            return;
        }

        setLoading(true);
        setMessage("");

        try {
            const data = await summarizeTask(description);

            setSummary(data.summary);
            setMessage(data.message);

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to generate summary"
            );

        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const form = {
                title,
                description,
                summary
            };

            const data = editId
                ? await updateTask(editId, form)
                : await createTask(form);

            setMessage(data.message);

            setTitle("");
            setDescription("");
            setSummary("");
            setEditId(null);

            fetchTasks();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Unable to save task"
            );
        }
    };

    const handleEdit = (task) => {
        setEditId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setSummary(task.summary || "");
    };

    const handleComplete = async (id) => {
        try {
            const data = await updateTask(id, {
                status: "Completed"
            });

            setMessage(data.message);
            fetchTasks();

        } catch (error) {
            setMessage("Unable to update task");
        }
    };

    const handleDelete = async (id) => {
        try {
            const data = await deleteTask(id);

            setMessage(data.message);
            fetchTasks();

        } catch (error) {
            setMessage("Unable to delete task");
        }
    };

    return (
        <div className="max-w-3xl mx-auto">

            <h2 className="text-2xl font-bold mb-5">
                Marketplace Tasks
            </h2>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-5 rounded shadow space-y-4"
            >
                <input
                    placeholder="Task Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="border p-3 w-full rounded"
                    maxLength={200}
                    required
                />

                <textarea
                    placeholder="Enter task description"
                    value={description}
                    onChange={(e) => {
                        setDescription(e.target.value);
                        setSummary("");
                    }}
                    className="border p-3 w-full rounded"
                    rows={5}
                    maxLength={5000}
                    disabled={loading}
                    required
                />

                <button
                    type="button"
                    onClick={handleSummarize}
                    disabled={loading}
                    className="bg-purple-600 text-white px-4 py-2 rounded disabled:opacity-50"
                >
                    {loading
                        ? "Generating..."
                        : "Generate AI Summary"}
                </button>

                <textarea
                    placeholder="AI generated summary"
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    className="border p-3 w-full rounded bg-gray-50"
                    rows={3}
                    maxLength={2000}
                />

                <button
                    disabled={loading}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    {editId ? "Update Task" : "Save Task"}
                </button>

                <p>{message}</p>
            </form>

            <h2 className="text-xl font-bold my-5">
                Task List
            </h2>

            {tasks.map((task) => (
                <div
                    key={task._id}
                    className="bg-white p-4 rounded shadow mb-3"
                >
                    <h3 className="font-bold">{task.title}</h3>

                    <p className="my-2">{task.description}</p>

                    <p className="bg-purple-50 p-3 rounded">
                        <strong>AI Summary: </strong>
                        {task.summary || "No summary"}
                    </p>

                    <p className="my-2">
                        Status: {task.status}
                    </p>

                    <div className="flex flex-wrap gap-2">

                        <button
                            onClick={() => handleEdit(task)}
                            disabled={loading}
                            className="bg-blue-500 text-white px-3 py-1 rounded"
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleComplete(task._id)}
                            className="bg-green-600 text-white px-3 py-1 rounded"
                        >
                            Complete
                        </button>

                        <button
                            onClick={() => handleDelete(task._id)}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            Delete
                        </button>

                    </div>
                </div>
            ))}
        </div>
    );
}

export default Tasks;