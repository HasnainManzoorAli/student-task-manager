import { useState, useMemo, useEffect } from 'react'
import { useLocalStorage } from './hooks/useLocalStorage.js'
import StatsBar from './components/StatsBar.jsx'
import SearchFilterBar from './components/SearchFilterBar.jsx'
import TaskForm from './components/TaskForm.jsx'
import TaskList from './components/TaskList.jsx'
import { PlusIcon, SunIcon, MoonIcon } from './components/Icons.jsx'
import './App.css'

const SAMPLE_TASKS = [
  {
    id: 1,
    title: 'Complete DSA assignment',
    description: 'Implement BFS and DFS on a binary tree',
    subject: 'DSA',
    priority: 'high',
    dueDate: '2026-06-22',
    completed: false,
  },
  {
    id: 2,
    title: 'Review linear regression notes',
    description: 'Gradient descent and feature scaling',
    subject: 'ML',
    priority: 'medium',
    dueDate: '2026-06-19',
    completed: true,
  },
  {
    id: 3,
    title: 'Submit physics lab report',
    description: '',
    subject: 'Physics',
    priority: 'low',
    dueDate: '2026-06-27',
    completed: false,
  },
]

export default function App() {
  const [tasks, setTasks] = useLocalStorage('stm-tasks', SAMPLE_TASKS)
  const [theme, setTheme] = useLocalStorage('stm-theme', 'light')

  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('all')
  const [showForm, setShowForm] = useState(false)
  const [editingTask, setEditingTask] = useState(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  function openAddForm() {
    setEditingTask(null)
    setShowForm(true)
  }

  function openEditForm(task) {
    setEditingTask(task)
    setShowForm(true)
  }

  function closeForm() {
    setShowForm(false)
    setEditingTask(null)
  }

  function handleSubmit(formData) {
    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? { ...t, ...formData } : t))
      )
    } else {
      setTasks((prev) => [
        ...prev,
        { ...formData, id: Date.now(), completed: false },
      ])
    }
    closeForm()
  }

  function toggleComplete(id) {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id))
  }

  const filteredTasks = useMemo(() => {
    let result = tasks

    if (filter === 'active') result = result.filter((t) => !t.completed)
    if (filter === 'completed') result = result.filter((t) => t.completed)

    if (search.trim()) {
      const q = search.toLowerCase()
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.subject.toLowerCase().includes(q) ||
          t.description.toLowerCase().includes(q)
      )
    }

    // Sort by due date (soonest first); tasks with no due date go last.
    return [...result].sort((a, b) => {
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return a.dueDate.localeCompare(b.dueDate)
    })
  }, [tasks, filter, search])

  const total = tasks.length
  const completed = tasks.filter((t) => t.completed).length
  const active = total - completed

  return (
    <div className="app-shell">
      <h1 className="sr-only">Student task manager</h1>

      <header className="app-header">
        <div>
          <h1 className="app-title">Task manager</h1>
          <p className="app-subtitle">Stay on top of your coursework</p>
        </div>
        <div className="header-actions">
          <button
            className="icon-btn theme-toggle"
            onClick={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
          >
            {theme === 'light' ? <MoonIcon width={16} height={16} /> : <SunIcon width={16} height={16} />}
          </button>
          <button className="btn btn-primary" onClick={openAddForm}>
            <PlusIcon width={16} height={16} aria-hidden="true" />
            Add task
          </button>
        </div>
      </header>

      <StatsBar total={total} active={active} completed={completed} />

      <SearchFilterBar
        search={search}
        onSearchChange={setSearch}
        filter={filter}
        onFilterChange={setFilter}
      />

      {showForm && (
        <div className="form-card">
          <TaskForm initialTask={editingTask} onSubmit={handleSubmit} onCancel={closeForm} />
        </div>
      )}

      <TaskList
        tasks={filteredTasks}
        onToggle={toggleComplete}
        onEdit={openEditForm}
        onDelete={deleteTask}
        isSearching={search.trim().length > 0}
      />
    </div>
  )
}
