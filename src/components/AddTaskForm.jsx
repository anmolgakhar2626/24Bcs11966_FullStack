export default function AddTaskForm({ value, onChange, onSubmit }) {
  return (
    <form className="task-form" onSubmit={onSubmit}>
      <label htmlFor="new-task" className="sr-only">
        New task
      </label>
      <input
        id="new-task"
        type="text"
        value={value}
        onChange={onChange}
        placeholder="New task"
      />
      <button type="submit">Add Task</button>
    </form>
  )
}
