import { useState } from "react"
import { useAppContext } from "../Context/AppContext"

export default function Tasks() {
  const { tasks, setTasks, topics } = useAppContext()

  const [title, setTitle] = useState("")
  const [selectedTopicId, setSelectedTopicId] = useState(null)
  const [priority, setPriority] = useState("low")

  const [statusFilter, setStatusFilter] = useState("all")
  const [priorityFilter, setPriorityFilter] = useState("all")
  const [search, setSearch] = useState("")

  // add task
  function addTask() {
    if (!title || !selectedTopicId) return

    const newTask = {
      id: crypto.randomUUID() ,
      title,
      topicId: selectedTopicId,
      completed: false,
      priority
    }

    setTasks(prev => [...prev, newTask])

    setTitle("")
  }

  // toggle complete
  function toggleComplete(id) {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    )
  }

  function deleteTask(id) {
  setTasks(prev => prev.filter(task => task.id !== id))
}

  const filteredTasks = tasks
  .filter(task => {
    if (statusFilter === "completed") return task.completed
    if (statusFilter === "pending") return !task.completed
    return true
  })
  .filter(task => {
    if (priorityFilter === "all") return true
    return task.priority === priorityFilter
  })
  .filter(task => {
    return task.title.toLowerCase().includes(search.toLowerCase())
  })

  return (
    <div className="card">
      <h2 className="page-title">Tasks Management</h2>

      {/* Add Task */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 className="section-title">Add New Task</h3>
        <div className="input-group">
          <input
            className="input-field"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task description"
            style={{ flex: 2 }}
          />

          <select className="input-field" onChange={(e) => setSelectedTopicId(e.target.value)}>
            <option value="">Select Topic</option>
            {topics.map(topic => (
              <option key={topic.id} value={topic.id}>
                {topic.name}
              </option>
            ))}
          </select>

          <select className="input-field" onChange={(e) => setPriority(e.target.value)}>
            <option value="low">Low Priority</option>
            <option value="medium">Medium Priority</option>
            <option value="high">High Priority</option>
          </select>

          <button className="btn" onClick={addTask}>Add Task</button>
        </div>
      </div>

      <hr className="divider" />

      {/* Filters */}
      <div className="card" style={{ marginBottom: '24px' }}>
        <h3 className="section-title" style={{ fontSize: '1.2rem' }}>Filters & Search</h3>
        <div className="input-group" style={{ marginBottom: 0 }}>
          <select className="input-field" onChange={(e) => setStatusFilter(e.target.value)}>
            <option value="all">All Status</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>

          <select className="input-field" onChange={(e) => setPriorityFilter(e.target.value)}>
            <option value="all">All Priorities</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <input
            className="input-field"
            placeholder="Search tasks..."
            onChange={(e) => setSearch(e.target.value)}
            style={{ flex: 2 }}
          />
        </div>
      </div>

      {/* Task List */}
      <div>
        <h3 className="section-title">Your Tasks</h3>
        {filteredTasks.length === 0 ? (
          <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
            <p style={{ color: 'var(--text-secondary)' }}>No tasks found matching your criteria.</p>
          </div>
        ) : (
          filteredTasks.map(task => (
            <div className={`task-item ${task.completed ? 'completed' : ''}`} key={task.id}>
              <div className="task-info">
                <span className="task-title">{task.title}</span>
                <div className="task-meta">
                  <span className={`badge badge-${task.priority}`}>{task.priority}</span>
                  <span className={`badge badge-status-${task.completed ? 'done' : 'pending'}`}>
                    {task.completed ? '✅ Done' : '⏳ Pending'}
                  </span>
                  <span style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>
                    Topic: {topics.find(t => t.id === task.topicId)?.name || 'Unknown'}
                  </span>
                </div>
              </div>
              <div className="task-actions">
                <button 
                  className="btn btn-sm" 
                  style={{ backgroundColor: task.completed ? 'var(--text-secondary)' : 'var(--success-color)' }}
                  onClick={() => toggleComplete(task.id)}
                >
                  {task.completed ? 'Undo' : 'Complete'}
                </button>
                <button className="btn btn-sm btn-danger" onClick={() => deleteTask(task.id)}>
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}