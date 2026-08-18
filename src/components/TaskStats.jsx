export default function TaskStats({ remaining, total }) {
  return (
    <h2 className="task-title">MY TASKS ({remaining} remaining / {total} total)</h2>
  )
}
