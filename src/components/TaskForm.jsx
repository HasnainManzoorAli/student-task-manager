import { useState, useEffect } from 'react'

const EMPTY_TASK = {
  title: '',
  description: '',
  subject: '',
  priority: 'medium',
  dueDate: '',
}

export default function TaskForm({ initialTask, onSubmit, onCancel }) {
  const [form, setForm] = useState(EMPTY_TASK)
  const [error, setError] = useState('')

  useEffect(() => {
    setForm(initialTask ? { ...EMPTY_TASK, ...initialTask } : EMPTY_TASK)
  }, [initialTask])

  function handleChange(field, value) {
    setForm((f) => ({ ...f, [field]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!form.title.trim()) {
      setError('Give the task a title before saving.')
      return
    }
    onSubmit(form)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-field">
        <label htmlFor="task-title">Task title *</label>
        <input
          id="task-title"
          type="text"
          placeholder="e.g. Finish DSA assignment 3"
          value={form.title}
          onChange={(e) => handleChange('title', e.target.value)}
          autoFocus
        />
      </div>

      <div className="form-field">
        <label htmlFor="task-desc">Description</label>
        <input
          id="task-desc"
          type="text"
          placeholder="Optional details…"
          value={form.description}
          onChange={(e) => handleChange('description', e.target.value)}
        />
      </div>

      <div className="form-row">
        <div className="form-field">
          <label htmlFor="task-subject">Subject</label>
          <input
            id="task-subject"
            type="text"
            placeholder="e.g. DSA, ML, Physics"
            value={form.subject}
            onChange={(e) => handleChange('subject', e.target.value)}
          />
        </div>

        <div className="form-field">
          <label htmlFor="task-priority">Priority</label>
          <select
            id="task-priority"
            value={form.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="task-due">Due date</label>
        <input
          id="task-due"
          type="date"
          value={form.dueDate}
          onChange={(e) => handleChange('dueDate', e.target.value)}
        />
      </div>

      {error && <p className="form-error">{error}</p>}

      <div className="form-actions">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="btn btn-primary">
          {initialTask ? 'Save changes' : 'Add task'}
        </button>
      </div>
    </form>
  )
}
