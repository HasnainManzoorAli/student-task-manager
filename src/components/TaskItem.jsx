import { CheckIcon, EditIcon, TrashIcon, CalendarIcon } from './Icons.jsx'

function formatDate(dateStr) {
  if (!dateStr) return null
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
}

function isOverdue(dateStr, completed) {
  if (!dateStr || completed) return false
  const today = new Date().toISOString().split('T')[0]
  return dateStr < today
}

export default function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const overdue = isOverdue(task.dueDate, task.completed)

  return (
    <li className={`task-card ${task.completed ? 'completed' : ''}`}>
      <button
        className={`check-btn ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.completed ? 'Mark as not completed' : 'Mark as completed'}
      >
        {task.completed && <CheckIcon width={13} height={13} aria-hidden="true" />}
      </button>

      <div className="task-body">
        <p className={`task-title ${task.completed ? 'completed' : ''}`}>{task.title}</p>
        {task.description && <p className="task-desc">{task.description}</p>}

        <div className="task-meta">
          <span className={`badge badge-${task.priority}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
          {task.subject && <span className="badge badge-subject">{task.subject}</span>}
          {task.dueDate && (
            <span className={`due-tag ${overdue ? 'overdue' : ''}`}>
              <CalendarIcon width={13} height={13} aria-hidden="true" />
              {formatDate(task.dueDate)}
              {overdue && ' · overdue'}
            </span>
          )}
        </div>
      </div>

      <div className="task-actions">
        <button className="icon-btn" onClick={() => onEdit(task)} aria-label="Edit task">
          <EditIcon width={15} height={15} aria-hidden="true" />
        </button>
        <button
          className="icon-btn icon-btn-danger"
          onClick={() => onDelete(task.id)}
          aria-label="Delete task"
        >
          <TrashIcon width={15} height={15} aria-hidden="true" />
        </button>
      </div>
    </li>
  )
}
