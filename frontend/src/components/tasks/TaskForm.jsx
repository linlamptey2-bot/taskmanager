import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { createTask, updateTask } from '../../features/tasks/tasksSlice';

const TaskForm = ({ task = null, onClose }) => {
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    status: task?.status || 'pending',
    priority: task?.priority || 'medium',
    dueDate: task?.dueDate ? task.dueDate.substring(0, 10) : '',
  });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (task) {
      dispatch(updateTask({ id: task._id, taskData: formData }));
    } else {
      dispatch(createTask(formData));
    }
    onClose();
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <h3 style={styles.title}>{task ? 'Edit Task' : 'Create Task'}</h3>
        <form onSubmit={handleSubmit}>
          <div style={styles.field}>
            <label>Title *</label>
            <input name="title" value={formData.title} onChange={handleChange}
              required style={styles.input} placeholder="Task title" />
          </div>
          <div style={styles.field}>
            <label>Description</label>
            <textarea name="description" value={formData.description}
              onChange={handleChange} style={{ ...styles.input, height: '80px' }}
              placeholder="Optional description" />
          </div>
          <div style={styles.row}>
            <div style={styles.field}>
              <label>Status</label>
              <select name="status" value={formData.status} onChange={handleChange} style={styles.input}>
                <option value="pending">Pending</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div style={styles.field}>
              <label>Priority</label>
              <select name="priority" value={formData.priority} onChange={handleChange} style={styles.input}>
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>
          <div style={styles.field}>
            <label>Due Date</label>
            <input type="date" name="dueDate" value={formData.dueDate}
              onChange={handleChange} style={styles.input} />
          </div>
          <div style={styles.actions}>
            <button type="button" onClick={onClose} style={styles.cancelBtn}>Cancel</button>
            <button type="submit" style={styles.submitBtn}>
              {task ? 'Update' : 'Create'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const styles = {
  overlay: { position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)',
    display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 },
  modal: { background: '#fff', padding: '32px', borderRadius: '8px',
    width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' },
  title: { marginBottom: '20px', color: '#2c3e50' },
  field: { marginBottom: '16px', display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 },
  row: { display: 'flex', gap: '16px' },
  input: { padding: '10px', border: '1px solid #ddd', borderRadius: '4px',
    fontSize: '0.95rem', width: '100%', boxSizing: 'border-box' },
  actions: { display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' },
  cancelBtn: { padding: '10px 20px', background: '#95a5a6', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer' },
  submitBtn: { padding: '10px 20px', background: '#2c3e50', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer' },
};

export default TaskForm;
