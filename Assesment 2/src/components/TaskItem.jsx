import { memo } from 'react'

const TaskItem = memo(function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className="task-item">
      <label className="task-check">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
        />
        <span className={task.completed ? 'task-text done' : 'task-text'}>
          {task.title}
        </span>
      </label>
      <button type="button" className="delete-btn" onClick={() => onDelete(task.id)}>
        Delete
      </button>
    </li>
  )
})

export default TaskItem
