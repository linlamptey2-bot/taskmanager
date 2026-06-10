import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchTasks } from '../features/tasks/tasksSlice';
import TaskCard from '../components/tasks/TaskCard';
import TaskForm from '../components/tasks/TaskForm';

const Dashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const { tasks, isLoading } = useSelector((state) => state.tasks);
  const [showCreate, setShowCreate] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (!user) { navigate('/login'); return; }
    dispatch(fetchTasks());
  }, [user, navigate, dispatch]);

  const filteredTasks = filter === 'all'
    ? tasks
    : tasks.filter((t) => t.status === filter);

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>My Tasks ({filteredTasks.length})</h2>
        <button onClick={() => setShowCreate(true)} style={styles.addBtn}>
          + Add Task
        </button>
      </div>

      <div style={styles.filters}>
        {['all', 'pending', 'in-progress', 'completed'].map((f) => (
          <button key={f} onClick={() => setFilter(f)}
            style={{ ...styles.filterBtn, background: filter === f ? '#2c3e50' : '#ecf0f1',
              color: filter === f ? '#fff' : '#333' }}>
            {f === 'all' ? 'All' : f.charAt(0).toUpperCase() + f.slice(1)}
          </button>
        ))}
      </div>

      {isLoading ? (
        <p style={styles.msg}>Loading tasks...</p>
      ) : filteredTasks.length === 0 ? (
        <p style={styles.msg}>No tasks found. Create your first task!</p>
      ) : (
        <div style={styles.taskList}>
          {filteredTasks.map((task) => (
            <TaskCard key={task._id} task={task} />
          ))}
        </div>
      )}

      {showCreate && <TaskForm onClose={() => setShowCreate(false)} />}
    </div>
  );
};

const styles = {
  container: { maxWidth: '800px', margin: '0 auto', padding: '24px' },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center',
    marginBottom: '20px' },
  title: { color: '#2c3e50', margin: 0 },
  addBtn: { padding: '10px 20px', background: '#27ae60', color: '#fff',
    border: 'none', borderRadius: '4px', cursor: 'pointer', fontSize: '0.95rem' },
  filters: { display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' },
  filterBtn: { padding: '6px 16px', border: 'none', borderRadius: '20px',
    cursor: 'pointer', fontSize: '0.85rem' },
  taskList: { display: 'flex', flexDirection: 'column' },
  msg: { color: '#999', textAlign: 'center', padding: '40px 0' },
};

export default Dashboard;
