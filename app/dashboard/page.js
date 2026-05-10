"use client";

import { useEffect, useState } from "react";
import {
  FaTasks,
  FaPlus,
  FaTrash,
  FaSignOutAlt,
} from "react-icons/fa";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "Pending",
    priority: "Medium",
    assignedTo: "",
  });

  const fetchTasks = async () => {
    const res = await fetch("/api/tasks");
    const data = await res.json();

    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);

    await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    });

    setFormData({
      title: "",
      description: "",
      status: "Pending",
      priority: "Medium",
      assignedTo: "",
    });

    fetchTasks();

    setLoading(false);
  };

  const deleteTask = async (id) => {
    await fetch(`/api/tasks?id=${id}`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200">

      {/* Navbar */}
      <div className="bg-black text-white px-8 py-5 flex justify-between items-center shadow-xl">

        <div>
          <h1 className="text-3xl font-bold">
            Ethara AI Dashboard
          </h1>

          <p className="text-gray-300 text-sm mt-1">
            AI Team Task Management System
          </p>
        </div>

        <button
          onClick={() => {
            localStorage.removeItem("token");
            window.location.href = "/login";
          }}
          className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-5 py-3 rounded-2xl transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>

      <div className="p-8">

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-gray-500 text-lg">
              Total Tasks
            </h2>

            <div className="flex justify-between items-center mt-4">
              <h1 className="text-5xl font-bold">
                {tasks.length}
              </h1>

              <FaTasks className="text-5xl text-black" />
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-gray-500 text-lg">
              Completed Tasks
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-green-600">
              {
                tasks.filter(
                  (task) => task.status === "Completed"
                ).length
              }
            </h1>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <h2 className="text-gray-500 text-lg">
              Pending Tasks
            </h2>

            <h1 className="text-5xl font-bold mt-4 text-yellow-500">
              {
                tasks.filter(
                  (task) => task.status === "Pending"
                ).length
              }
            </h1>
          </div>

        </div>

        {/* Create Task Form */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 mb-10">

          <div className="flex items-center gap-3 mb-6">
            <FaPlus className="text-2xl" />

            <h2 className="text-3xl font-bold">
              Create New Task
            </h2>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid md:grid-cols-2 gap-5"
          >

            <input
              type="text"
              placeholder="Task Title"
              className="border border-gray-300 p-4 rounded-2xl outline-none focus:border-black"
              value={formData.title}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  title: e.target.value,
                })
              }
              required
            />

            <input
              type="text"
              placeholder="Assigned To"
              className="border border-gray-300 p-4 rounded-2xl outline-none focus:border-black"
              value={formData.assignedTo}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  assignedTo: e.target.value,
                })
              }
              required
            />

            <textarea
              placeholder="Task Description"
              className="border border-gray-300 p-4 rounded-2xl md:col-span-2 outline-none focus:border-black"
              rows="4"
              value={formData.description}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  description: e.target.value,
                })
              }
            />

            <select
              className="border border-gray-300 p-4 rounded-2xl outline-none focus:border-black"
              value={formData.status}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  status: e.target.value,
                })
              }
            >
              <option>Pending</option>
              <option>In Progress</option>
              <option>Completed</option>
            </select>

            <select
              className="border border-gray-300 p-4 rounded-2xl outline-none focus:border-black"
              value={formData.priority}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  priority: e.target.value,
                })
              }
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <button
              type="submit"
              className="bg-black hover:bg-gray-800 text-white py-4 rounded-2xl text-lg font-semibold md:col-span-2 transition shadow-lg"
            >
              {loading ? "Creating..." : "Create Task"}
            </button>

          </form>
        </div>

        {/* Empty State */}
        {tasks.length === 0 && (
          <div className="bg-white rounded-3xl shadow-xl p-10 text-center">
            <h2 className="text-3xl font-bold mb-4">
              No Tasks Yet
            </h2>

            <p className="text-gray-500 text-lg">
              Create your first task to start managing your team.
            </p>
          </div>
        )}

        {/* Tasks Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">

          {tasks.map((task) => (
            <div
              key={task._id}
              className="bg-white rounded-3xl shadow-xl p-6 hover:scale-[1.02] transition duration-300"
            >

              <div className="flex justify-between items-center mb-5">

                <span className="bg-black text-white px-4 py-2 rounded-xl text-sm">
                  {task.status}
                </span>

                <span
                  className={`px-4 py-2 rounded-xl text-sm font-semibold
                    ${
                      task.priority === "High"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "Medium"
                        ? "bg-yellow-100 text-yellow-600"
                        : "bg-green-100 text-green-600"
                    }`}
                >
                  {task.priority}
                </span>

              </div>

              <h2 className="text-2xl font-bold mb-3">
                {task.title}
              </h2>

              <p className="text-gray-600 mb-5 leading-relaxed">
                {task.description}
              </p>

              <div className="flex justify-between items-center">

                <p className="text-sm text-gray-500">
                  Assigned To: {task.assignedTo}
                </p>

                <button
                  onClick={() => deleteTask(task._id)}
                  className="flex items-center gap-2 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-xl transition"
                >
                  <FaTrash />
                  Delete
                </button>

              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}