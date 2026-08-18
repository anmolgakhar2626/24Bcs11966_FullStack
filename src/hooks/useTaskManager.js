import { useCallback, useMemo, useReducer, useState } from 'react'

const initialTasks = [
  { id: 1, title: 'Finish DBMS assignment', completed: false },
  { id: 2, title: 'Revise Graphs', completed: false },
  { id: 3, title: 'Submit Assignment', completed: true },
]

function taskReducer(tasks, action) {
  switch (action.type) {
    case 'ADD_TASK': {
      const title = action.payload.trim()

      if (!title) {
        return tasks
      }

      return [
        ...tasks,
        {
          id: Date.now(),
          title,
          completed: false,
        },
      ]
    }
    case 'TOGGLE_TASK':
      return tasks.map((task) =>
        task.id === action.payload
          ? { ...task, completed: !task.completed }
          : task,
      )
    case 'DELETE_TASK':
      return tasks.filter((task) => task.id !== action.payload)
    default:
      return tasks
  }
}

export default function useTaskManager() {
  const [tasks, dispatch] = useReducer(taskReducer, initialTasks)
  const [newTask, setNewTask] = useState('')

  const handleAddTask = useCallback(
    (event) => {
      event.preventDefault()

      const trimmed = newTask.trim()

      if (!trimmed) {
        return
      }

      dispatch({ type: 'ADD_TASK', payload: trimmed })
      setNewTask('')
    },
    [newTask],
  )

  const toggleTask = useCallback((taskId) => {
    dispatch({ type: 'TOGGLE_TASK', payload: taskId })
  }, [])

  const deleteTask = useCallback((taskId) => {
    dispatch({ type: 'DELETE_TASK', payload: taskId })
  }, [])

  const stats = useMemo(() => {
    const remaining = tasks.filter((task) => !task.completed).length

    return {
      remaining,
      total: tasks.length,
    }
  }, [tasks])

  const orderedTasks = useMemo(
    () =>
      [...tasks].sort(
        (a, b) => Number(a.completed) - Number(b.completed),
      ),
    [tasks],
  )

  return {
    tasks,
    newTask,
    setNewTask,
    handleAddTask,
    toggleTask,
    deleteTask,
    stats,
    orderedTasks,
  }
}
