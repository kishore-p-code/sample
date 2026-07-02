'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

type User = {
  id: string
  name: string
  role: 'student' | 'teacher' | 'parent'
  email: string
  studentClass?: string
  college?: string
  teacherCourse?: string
  teacherSubject?: string
  studentName?: string
}

type AuthContextType = {
  user: User | null
  login: (
    email: string,
    name: string,
    role: string,
    studentClass?: string,
    college?: string,
    teacherCourse?: string,
    teacherSubject?: string,
    studentName?: string
  ) => Promise<boolean>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)

  const login = async (
    email: string,
    name: string,
    role: string,
    studentClass?: string,
    college?: string,
    teacherCourse?: string,
    teacherSubject?: string,
    studentName?: string
  ) => {
    // Mock login - in real app, call API
    if (email && name) {
      setUser({
        id: '1',
        name,
        role: role as 'student' | 'teacher' | 'parent',
        email,
        studentClass,
        college,
        teacherCourse,
        teacherSubject,
        studentName,
      })
      return true
    }
    return false
  }

  const logout = () => {
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}