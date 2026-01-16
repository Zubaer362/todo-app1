import React, { useState } from 'react';

const TaskItem = ({ task, onUpdate, onDelete }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleToggleComplete = async () => {
    setIsUpdating(true);
    await onUpdate(task._id, { completed: !task.completed });
    setIsUpdating(false);
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete(task._id);
    }
  };

  const handleUpdateSubmit = async (updatedData) => {
    setIsUpdating(true);
    await onUpdate(task._id, updatedData);
    setIsUpdating(false);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white p-4 rounded-lg shadow mb-4">
        <TaskForm
          initialData={task}
          onSubmit={handleUpdateSubmit}
          isLoading={isUpdating}
        />
        <button
          onClick={() => setIsEditing(false)}
          className="mt-2 w-full bg-gray-200 text-gray-800 py-2 px-4 rounded hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className={`bg-white p-4 rounded-lg shadow mb-4 border-l-4 ${task.completed ? 'border-green-500' : 'border-blue-500'}`}>
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <div className="flex items-center">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggleComplete}
              disabled={isUpdating}
              className="h-5 w-5 text-blue-600 rounded"
            />
            <h3 className={`ml-3 text-lg font-semibold ${task.completed ? 'line-through text-gray-500' : 'text-gray-800'}`}>
              {task.title}
            </h3>
          </div>
          {task.description && (
            <p className="mt-2 text-gray-600">{task.description}</p>
          )}
          <p className="mt-2 text-sm text-gray-500">
            {new Date(task.createdAt).toLocaleDateString()}
          </p>
        </div>
        <div className="flex space-x-2 ml-4">
          <button
            onClick={() => setIsEditing(true)}
            disabled={isUpdating}
            className="text-blue-600 hover:text-blue-800 disabled:opacity-50"
          >
            Edit
          </button>
          <button
            onClick={handleDelete}
            disabled={isUpdating}
            className="text-red-600 hover:text-red-800 disabled:opacity-50"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskItem;