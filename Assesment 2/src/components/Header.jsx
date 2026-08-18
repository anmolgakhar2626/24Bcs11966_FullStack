import { useUser } from '../context/StudentContext'

export default function Header() {
  const user = useUser()

  return (
    <header className="app-header">
      <h1>STUDYHUB</h1>
      <p className="welcome-text">Welcome, {user.name} ({user.year})</p>
    </header>
  )
}
