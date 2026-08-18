import { createContext, useContext } from 'react'

export const student = {
  name: 'Anmol Kumar',
  email: 'anmolgakhar2@gmail.com',
  year: '3rd Year',
}

const StudentContext = createContext(null)

export function StudentProvider({ children }) {
  return (
    <StudentContext.Provider value={student}>{children}</StudentContext.Provider>
  )
}

export function useUser() {
  const context = useContext(StudentContext)

  if (!context) {
    throw new Error('useUser must be used inside StudentProvider')
  }

  return context
}
