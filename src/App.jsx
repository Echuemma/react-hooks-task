import { useContext } from 'react';
import { ThemeProvider, ThemeContext } from './ThemeContext';
import useTasks from "./useTasks";
import TaskForm from './TaskForm';
import './App.css';

function TaskItem({ task, onToggle, onDelete }) {
  const priorityColors = {
    Low: '#10b981',
    Medium: '#f59e0b',
    High: '#ef4444'
  };

  return (
    <div className={`task-item ${task.completed ? 'completed' : ''}`}>
      <div className="task-content">
        <div className="task-header">
          <h3>{task.title}</h3>
          <span 
            className="priority-badge"
            style={{ backgroundColor: priorityColors[task.priority] }}
          >
            {task.priority}
          </span>
        </div>
        {task.description && <p className="task-description">{task.description}</p>}
      </div>
      
      <div className="task-actions">
        <button 
          onClick={() => onToggle(task.id)}
          className={`btn ${task.completed ? 'btn-undo' : 'btn-complete'}`}
        >
          {task.completed ? '↺ Undo' : '✓ Done'}
        </button>
        <button 
          onClick={() => onDelete(task.id)}
          className="btn btn-delete"
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const { theme, toggleTheme } = useContext(ThemeContext);
  
  return (
    <button onClick={toggleTheme} className="theme-toggle">
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  );
}

function App() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { theme } = useContext(ThemeContext);

  const activeTasks = tasks.filter(task => !task.completed);
  const completedTasks = tasks.filter(task => task.completed);

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        <header className="app-header">
          <h1>Personal Task Manager</h1>
          <ThemeToggle />
        </header>

        <TaskForm onAddTask={addTask} />

        <div className="tasks-summary">
          <span>{activeTasks.length} active</span>
          <span>{completedTasks.length} completed</span>
          <span>{tasks.length} total</span>
        </div>

        {tasks.length === 0 ? (
          <div className="empty-state">
            <p>No tasks yet. Add your first task above!</p>
          </div>
        ) : (
          <>
            {activeTasks.length > 0 && (
              <div className="tasks-section">
                <h2>Active Tasks</h2>
                {activeTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))}
              </div>
            )}

            {completedTasks.length > 0 && (
              <div className="tasks-section">
                <h2>Completed Tasks</h2>
                {completedTasks.map(task => (
                  <TaskItem
                    key={task.id}
                    task={task}
                    onToggle={toggleTask}
                    onDelete={deleteTask}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function AppWrapper() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}