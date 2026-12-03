import React, { useState, useEffect } from "react";

import {
    getTasks,
    addTask,
    updateTask,
    deleteTask
} from "../services/TaskApi";

function Tasks() {

    const [tasks, setTasks] = useState([]);
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [attachment, setAttachment] = useState(null);
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Fetch tasks
    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data);
        } catch (error) {
            setMessage("Unable to fetch tasks");
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    // Validate image
    const handleImage = (e) => {

        const file = e.target.files[0];

        setAttachment(null);

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
            "image/gif"
        ];

        if (!allowedTypes.includes(file.type)) {
            setMessage("Only images are allowed");
            e.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setMessage("Image must be below 5 MB");
            e.target.value = "";
            return;
        }

        setAttachment(file);
        setMessage("");
    };

    // Create or update task
    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData();

        formData.append("title", title);
        formData.append("description", description);

        if (attachment) {
            formData.append("attachment", attachment);
        }

        try {
            setLoading(true);

            if (id) {
                await updateTask(id, formData);
                setMessage("Task updated successfully");
            } else {
                await addTask(formData);
                setMessage("Task created successfully");
            }

            setId("");
            setTitle("");
            setDescription("");
            setAttachment(null);

            e.target.reset();

            await fetchTasks();

        } catch (error) {
            setMessage(
                error.response?.data?.message ||
                "Task operation failed"
            );
        } finally {
            setLoading(false);
        }
    };

    // Edit task
    const handleEdit = (task) => {
        setId(task._id);
        setTitle(task.title);
        setDescription(task.description);
        setAttachment(null);
    };

    // Delete task
    const handleDelete = async (id) => {
        try {
            await deleteTask(id);
            setMessage("Task deleted successfully");
            fetchTasks();
        } catch (error) {
            setMessage("Unable to delete task");
        }
    };

    return (
        <div className="p-6 text-black">

            <h1 className="text-2xl font-bold mb-5">
                Campus Marketplace Tasks
            </h1>

            <form
                onSubmit={handleSubmit}
                className="bg-white p-5 rounded-lg
                           shadow space-y-4"
            >

                <input
                    type="text"
                    placeholder="Task title"
                    value={title}
                    onChange={(e) =>
                        setTitle(e.target.value)
                    }
                    className="border p-2 rounded w-full"
                    required
                />

                <textarea
                    placeholder="Task description"
                    value={description}
                    onChange={(e) =>
                        setDescription(e.target.value)
                    }
                    className="border p-2 rounded w-full"
                    required
                />

                <label className="block font-semibold">
                    Task Attachment (Maximum 5 MB)
                </label>

                <input
                    type="file"
                    accept="image/jpeg,image/png,image/webp,image/gif"
                    onChange={handleImage}
                    className="border p-2 rounded w-full"
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 text-white
                               px-5 py-2 rounded"
                >
                    {loading
                        ? "Uploading..."
                        : id
                            ? "Update Task"
                            : "Add Task"}
                </button>

                <p>{message}</p>

            </form>

            <div className="grid grid-cols-1
                            md:grid-cols-3 gap-4 mt-6">

                {tasks.map((task) => (

                    <div
                        key={task._id}
                        className="bg-white p-4
                                   rounded-lg shadow"
                    >

                        {task.attachment && (
                            <img
                                src={task.attachment}
                                alt={task.title}
                                className="w-full h-40
                                           object-cover
                                           rounded mb-3"
                            />
                        )}

                        <h2 className="text-lg font-bold">
                            {task.title}
                        </h2>

                        <p>{task.description}</p>

                        <p>Status: {task.status}</p>

                        <div className="flex gap-3 mt-4">

                            <button
                                onClick={() => handleEdit(task)}
                                className="bg-green-600
                                           text-white px-4
                                           py-2 rounded"
                            >
                                Edit
                            </button>

                            <button
                                onClick={() =>
                                    handleDelete(task._id)
                                }
                                className="bg-red-600
                                           text-white px-4
                                           py-2 rounded"
                            >
                                Delete
                            </button>

                        </div>

                    </div>
                ))}

            </div>

        </div>
    );
}

export default Tasks;