import './App.css'
import Header from './components/Header'
import ProfilePanel from './components/ProfilePanel'
import TaskManager from './components/TaskManager'
import { StudentProvider } from './context/StudentContext'

function App() {
  return (
    <StudentProvider>
      <div className="studyhub-app">
        <Header />
        <ProfilePanel />
        <TaskManager />
      </div>
    </StudentProvider>
  )
}

export default App
