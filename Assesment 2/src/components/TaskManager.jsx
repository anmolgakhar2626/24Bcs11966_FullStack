import AddTaskForm from './AddTaskForm'
import TaskList from './TaskList'
import TaskStats from './TaskStats'
import useTaskManager from '../hooks/useTaskManager'

export default function TaskManager() {
  const { newTask, setNewTask, handleAddTask, toggleTask, deleteTask, stats, orderedTasks } =
    useTaskManager()

  return (
    <section className="task-panel">
      <TaskStats remaining={stats.remaining} total={stats.total} />

      <AddTaskForm
        value={newTask}
        onChange={(event) => setNewTask(event.target.value)}
        onSubmit={handleAddTask}
      />

      <TaskList tasks={orderedTasks} onToggle={toggleTask} onDelete={deleteTask} />
    </section>
  )
}
