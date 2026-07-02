'use client'

import { useAuth } from '../../context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import ClassAverageAnalysis from '../../components/ClassAverageAnalysis'
import TopperTracking from '../../components/TopperTracking'
import StudentAssignmentSummary from '../../components/StudentAssignmentSummary'
import StudentAttendanceSummary from '../../components/StudentAttendanceSummary'
import SubjectMarksBoard from '../../components/SubjectMarksBoard'

export default function TeacherDashboard() {
  const { user, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user || user.role !== 'teacher') {
      router.push('/login')
    }
  }, [user, router])

  if (!user || user.role !== 'teacher') return null

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Teacher Dashboard</h1>
            <p className="mt-2 text-sm text-gray-600">Welcome, {user.name}</p>
            {user.teacherCourse && user.teacherSubject && (
              <p className="mt-1 text-sm text-slate-500">Teaching {user.teacherSubject} for {user.teacherCourse}</p>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
          >
            Logout
          </button>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0 space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <ClassAverageAnalysis course={user.teacherCourse} subject={user.teacherSubject} />
            <TopperTracking />
            <SubjectMarksBoard />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <StudentAssignmentSummary />
            <StudentAttendanceSummary />
          </div>
        </div>
      </main>
    </div>
  )
}