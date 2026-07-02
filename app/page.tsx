'use client'

import { useEffect } from 'react'
import { useAuth } from './context/AuthContext'
import { useRouter } from 'next/navigation'

export default function Home() {
  const { user } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user) {
      router.push('/login')
    } else {
      if (user.role === 'student') router.push('/student/dashboard')
      else if (user.role === 'teacher') router.push('/teacher/dashboard')
      else if (user.role === 'parent') router.push('/parent/dashboard')
    }
  }, [user, router])

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900">Welcome to SmartGrad</h1>
        <p className="mt-4 text-lg text-gray-600">Redirecting...</p>
      </div>
    </div>
  )
}
