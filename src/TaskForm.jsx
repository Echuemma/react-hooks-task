import { useState } from 'react';

function TaskForm({ onAddTask }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      setErrors({ title: 'Task title cannot be empty!' });
      return;
    }

    onAddTask({
      title: title.trim(),
      description: description.trim(),
      priority
    });

    setTitle('');
    setDescription('');
    setPriority('Medium');
    setErrors({});
  };

  return (
    <div className="task-form">
      <div className="form-group">
        <input
          type="text"
          placeholder="Task title (e.g., Walk the dog)"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            if (errors.title) setErrors({});
          }}
          className="input-field"
        />
        {errors.title && <span className="error-message">{errors.title}</span>}
      </div>

      <div className="form-group">
        <textarea
          placeholder="Description (optional)"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="input-field"
          rows="2"
        />
      </div>

      <div className="form-row">
        <select 
          value={priority} 
          onChange={(e) => setPriority(e.target.value)}
          className="select-field"
        >
          <option value="Low">Low Priority</option>
          <option value="Medium">Medium Priority</option>
          <option value="High">High Priority</option>
        </select>

        <button onClick={handleSubmit} className="btn btn-primary">
          Add Task
        </button>
      </div>
    </div>
  );
}

export default TaskForm;