import TaskItem from './TaskItem.jsx'
import { ClipboardIcon } from './Icons.jsx'

export default function TaskList({ tasks, onToggle, onEdit, onDelete, isSearching }) {
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <ClipboardIcon width={32} height={32} aria-hidden="true" />
        <p>{isSearching ? 'No tasks match your search.' : 'No tasks here yet. Add one to get started.'}</p>
      </div>
    )
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem key={task.id} task={task} onToggle={onToggle} onEdit={onEdit} onDelete={onDelete} />
      ))}
    </ul>
  )
}
