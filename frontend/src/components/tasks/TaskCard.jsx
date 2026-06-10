import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { deleteTask } from '../../features/tasks/tasksSlice';
import TaskForm from './TaskForm';

const priorityColors = { low: '#27ae60', medium: '#f39c12', high: '#e74c3c' };
const statusColors = { pending: '#95a5a6', 'in-progress': '#3498db', completed: '#27ae60' };

const TaskCard = ({ task }) => {
  const dispatch = useDispatch();
  const [showEdit, setShowEdit] = useState(false);

  return (
    <>
      <div style={styles.card}>
        <div style={styles.header}>
          <h4 style={styles.title}>{task.title}</h4>
          <div style={styles.badges}>
            <span style={{ ...styles.badge, background: priorityColors[task.priority] }}>
              {task.priority}
            </span>
            <span style={{ ...styles.badge, background: statusColors[task.status] }}>
              {task.status}
            </span>
          </div>
        </div>

        {task.description && (
          <p style={styles.description}>{task.description}</p>
        )}

        {task.dueDate && (
          <p style={styles.dueDate}>
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </p>
        )}

        <div style={styles.actions}>
          <button onClick={() => setShowEdit(true)} style={styles.editBtn}>Edit</button>
          <button onClick={() => dispatch(deleteTask(task._id))} style={styles.deleteBtn}>
            Delete
          </button>
        </div>
      </div>

      {showEdit && <TaskForm task={task} onClose={() => setShowEdit(false)} />}
    </>
  );
};

const styles = {
  card: { background: '#fff', padding: '20px', borderRadius: '8px',
    boxShadow: '0 1px 4px rgba(0,0,0,0.1)', marginBottom: '12px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
    marginBottom: '8px' },
  title: { margin: 0, color: '#2c3e50', fontSize: '1rem' },
  badges: { display: 'flex', gap: '8px', flexShrink: 0 },
  badge: { color: '#fff', padding: '2px 10px', borderRadius: '12px', fontSize: '0.75rem',
    textTransform: 'capitalize' },
  description: { color: '#666', fontSize: '0.9rem', marginBottom: '8px' },
  dueDate: { color: '#999', fontSize: '0.8rem', marginBottom: '8px' },
  actions: { display: 'flex', gap: '8px', marginTop: '12px' },
  editBtn: { padding: '6px 14px', background: '#3498db', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
  deleteBtn: { padding: '6px 14px', background: '#e74c3c', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.85rem' },
};

export default TaskCard;
