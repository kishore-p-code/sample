'use client'

import { useAuth } from '../../context/AuthContext'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useState } from 'react'
import AttendanceCard from '../../components/AttendanceCard'
import MarksOverview from '../../components/MarksOverview'
import SubjectPerformance from '../../components/SubjectPerformance'
import AssignmentStatus from '../../components/AssignmentStatus'
import WeakSubjectsAlert from '../../components/WeakSubjectsAlert'
import AIPrediction from '../../components/AIPrediction'
import AIRecommendation from '../../components/AIRecommendation'
import PDFReport from '../../components/PDFReport'
import PortalCard from '../../components/PortalCard'

export default function StudentDashboard() {
  const [selectedPortal, setSelectedPortal] = useState('Leave Applications')
  const [leaveType, setLeaveType] = useState('')
  const [fromDate, setFromDate] = useState('')
  const [toDate, setToDate] = useState('')
  const [reason, setReason] = useState('')
  const [submittedLeave, setSubmittedLeave] = useState<null | { leaveType: string; fromDate: string; toDate: string; reason: string; days: number }>(null)
  const { user, logout } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!user || user.role !== 'student') {
      router.push('/login')
    }
  }, [user, router])

  if (!user || user.role !== 'student') return null

  const handleLogout = () => {
    logout()
    router.push('/login')
  }

  const portalOptions = [
    { title: 'Overview', description: 'View the overview portal and control the dashboard content one by one.' },
    { title: 'Timetable', description: 'View the timetable portal and control the dashboard content one by one.' },
    { title: 'Marks', description: 'View the marks portal and control the dashboard content one by one.' },
    { title: 'Subjects', description: 'View the subjects portal and control the dashboard content one by one.' },
    { title: 'Assignments', description: 'View the assignments portal and control the dashboard content one by one.' },
    { title: 'Leave Applications', description: 'View the leave applications portal and control the dashboard content one by one.' },
    { title: 'AI Recommendations', description: 'View the AI recommendations portal and control the dashboard content one by one.' },
    { title: 'Smart Reports', description: 'View the smart reports portal and control the dashboard content one by one.' },
  ]

  const courseSubjects = () => {
    const course = user.studentClass || ''
    const subjectsMap: Record<string, string[]> = {
      'Computer Science Engineering (CSE)': ['Data Structures', 'Algorithms', 'Operating Systems', 'Database Systems', 'Computer Networks'],
      'Information Technology (IT)': ['Web Technologies', 'Networking', 'Database Management', 'Cloud Computing', 'Cyber Security'],
      'Artificial Intelligence & Data Science': ['Machine Learning', 'Data Mining', 'Python Programming', 'Statistics', 'AI Ethics'],
      'Electronics and Communication Engineering (ECE)': ['Analog Circuits', 'Digital Electronics', 'Signal Processing', 'Communication Systems', 'Microprocessors'],
      'Electrical and Electronics Engineering (EEE)': ['Circuit Theory', 'Power Systems', 'Control Systems', 'Electrical Machines', 'Energy Management'],
      'Mechanical Engineering': ['Thermodynamics', 'Strength of Materials', 'Fluid Mechanics', 'Manufacturing Processes', 'Machine Design'],
      'Civil Engineering': ['Structural Analysis', 'Surveying', 'Geotechnical Engineering', 'Concrete Technology', 'Transportation Engineering'],
      'Automobile Engineering': ['Automotive Engines', 'Vehicle Dynamics', 'Auto Electronics', 'Manufacturing Systems', 'Emission Control'],
      'Aeronautical Engineering': ['Aerodynamics', 'Flight Mechanics', 'Propulsion', 'Aircraft Structures', 'Aerospace Materials'],
      'Biomedical Engineering': ['Biomaterials', 'Medical Imaging', 'Bioinstrumentation', 'Biomechanics', 'Rehabilitation Engineering'],
      'Robotics and Automation': ['Robotics', 'Control Systems', 'Sensors and Actuators', 'Automation', 'Embedded Systems'],
      'Cyber Security': ['Network Security', 'Ethical Hacking', 'Cryptography', 'Digital Forensics', 'Security Policies'],
      'Agricultural Engineering': ['Soil & Water Conservation', 'Irrigation Engineering', 'Farm Machinery', 'Renewable Energy', 'Post Harvest Technology'],
      'B.Sc Computer Science': ['Programming', 'Database Systems', 'Data Structures', 'Web Development', 'Computer Networks'],
      'B.Sc Information Technology': ['IT Fundamentals', 'Web Programming', 'Database Management', 'Software Engineering', 'Cloud Basics'],
      'B.Sc Mathematics': ['Calculus', 'Algebra', 'Statistics', 'Discrete Mathematics', 'Numerical Methods'],
      'B.Sc Physics': ['Classical Mechanics', 'Electromagnetism', 'Quantum Physics', 'Thermodynamics', 'Optics'],
      'B.Sc Chemistry': ['Organic Chemistry', 'Inorganic Chemistry', 'Physical Chemistry', 'Analytical Chemistry', 'Biochemistry'],
      'B.Sc Artificial Intelligence': ['AI Foundations', 'Machine Learning', 'Neural Networks', 'Python for AI', 'Data Science'],
      'B.Sc Data Science': ['Statistics', 'R Programming', 'Data Visualization', 'Machine Learning', 'Big Data'],
      'B.Com': ['Financial Accounting', 'Business Law', 'Marketing', 'Taxation', 'Economics'],
      'B.Com CA': ['Accounting', 'Auditing', 'Taxation', 'Cost Accounting', 'Business Mathematics'],
      'B.Com PA': ['Accounting', 'Payroll Management', 'Income Tax', 'Business Law', 'Commerce'],
      'BBA': ['Management', 'Business Communication', 'Marketing', 'Finance', 'Human Resources'],
      'BA English': ['English Literature', 'Writing Skills', 'Communication', 'Poetry', 'Drama'],
      'BA Tamil': ['Tamil Literature', 'Language Skills', 'Culture', 'Folklore', 'Translation'],
      'BA Economics': ['Microeconomics', 'Macroeconomics', 'Statistics', 'Public Finance', 'Development Economics'],
      'BCA': ['Programming', 'Database Systems', 'Software Engineering', 'Computer Networks', 'Operating Systems'],
      'MCA': ['Advanced Programming', 'Database Systems', 'Software Architecture', 'Data Analytics', 'Network Security'],
      'M.Sc Computer Science': ['Advanced Algorithms', 'AI', 'Machine Learning', 'Distributed Systems', 'Research Methodology'],
      'M.Com': ['Advanced Accounting', 'Business Taxation', 'Finance', 'Marketing Management', 'Research Methods'],
      'MA English': ['Literature Studies', 'Critical Theory', 'Research Writing', 'Language Studies', 'Contemporary Literature'],
      'MBBS': ['Anatomy', 'Physiology', 'Biochemistry', 'Pathology', 'Pharmacology'],
      'BDS': ['Dental Anatomy', 'Oral Pathology', 'Prosthodontics', 'Orthodontics', 'Periodontics'],
      'B.Pharm': ['Pharmaceutics', 'Pharmacology', 'Pharmaceutical Chemistry', 'Pharmacognosy', 'Biochemistry'],
      'Pharm D': ['Clinical Pharmacy', 'Pharmacotherapeutics', 'Pharmacology', 'Hospital Pharmacy', 'Medicinal Chemistry'],
      'Nursing': ['Anatomy', 'Physiology', 'Microbiology', 'Nursing Fundamentals', 'Community Health'],
      'Physiotherapy': ['Anatomy', 'Biomechanics', 'Physiotherapy Techniques', 'Rehabilitation', 'Kinesiology'],
      'Medical Laboratory Technology': ['Clinical Biochemistry', 'Hematology', 'Microbiology', 'Pathology', 'Immunology'],
      'Radiology': ['Imaging Techniques', 'Radiation Physics', 'Radiographic Procedures', 'Patient Care', 'Radiobiology'],
      'Optometry': ['Optics', 'Ophthalmic Techniques', 'Visual Science', 'Eye Anatomy', 'Contact Lenses'],
    }
    return subjectsMap[course] ?? ['English', 'Mathematics', 'Science', 'Social Studies']
  }

  const timetableEntries = () => {
    const subjects = courseSubjects()
    const periodSubjects = [
      subjects[0] || 'English',
      subjects[1] || 'Mathematics',
      subjects[2] || 'Science',
      subjects[3] || 'Social Studies',
      subjects[4] || 'Language',
    ]
    const teachers = ['Mr. Sharma', 'Ms. Patel', 'Mrs. Kumar', 'Mr. Singh', 'Ms. Gupta', 'Mr. Verma']
    const rooms = ['101', '102', '103', '104', '105', 'Lab-1']

    return [
      { period: '1', time: '8:00 - 8:45', subject: periodSubjects[0], teacher: teachers[0], room: rooms[0] },
      { period: '2', time: '8:45 - 9:30', subject: periodSubjects[1], teacher: teachers[1], room: rooms[1] },
      { period: '3', time: '9:30 - 10:15', subject: periodSubjects[2], teacher: teachers[2], room: rooms[2] },
      { period: '4', time: '10:15 - 10:30', subject: 'Break', teacher: '-', room: 'Playground' },
      { period: '5', time: '10:30 - 11:15', subject: periodSubjects[3], teacher: teachers[3], room: rooms[3] },
      { period: '6', time: '11:15 - 12:00', subject: periodSubjects[4], teacher: teachers[4], room: rooms[4] },
      { period: '7', time: '12:00 - 12:45', subject: subjects[5] || 'Computer Science', teacher: teachers[5], room: rooms[5] },
      { period: '8', time: '12:45 - 1:30', subject: 'Lunch Break', teacher: '-', room: 'Cafeteria' },
    ]
  }

  const calculateLeaveDays = () => {
    if (!fromDate || !toDate) return 0
    const from = new Date(fromDate)
    const to = new Date(toDate)
    const diff = to.getTime() - from.getTime()
    return diff >= 0 ? Math.floor(diff / (1000 * 60 * 60 * 24)) + 1 : 0
  }

  const handleLeaveSubmit = () => {
    const days = calculateLeaveDays()
    setSubmittedLeave({ leaveType, fromDate, toDate, reason, days })
    setLeaveType('')
    setFromDate('')
    setToDate('')
    setReason('')
  }

  const portalContent = () => {
    switch (selectedPortal) {
      case 'Overview':
        return (
          <div className="space-y-3">
            <p className="text-sm text-slate-600">This portal gives a quick snapshot of your current progress, attendance, rank, assignments and weak subjects for your selected course.</p>
            <div className="grid gap-4 sm:grid-cols-2">
              {summaryMetrics.map((metric) => (
                <div key={metric.title} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                  <p className="text-sm font-medium text-slate-500">{metric.title}</p>
                  <p className="mt-3 text-2xl font-semibold text-slate-900">{metric.value}</p>
                </div>
              ))}
            </div>
          </div>
        )
      case 'Timetable':
        return (
          <div className="overflow-x-auto rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">Daily Period Timetable</p>
                <p className="text-sm text-slate-600">Course-specific subjects, teachers, and room assignment for your selected class.</p>
              </div>
              <div className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">{user.studentClass || 'General'} Schedule</div>
            </div>
            <table className="min-w-full text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100">
                  <th className="py-3 px-3 font-medium text-slate-700">Period</th>
                  <th className="py-3 px-3 font-medium text-slate-700">Time</th>
                  <th className="py-3 px-3 font-medium text-slate-700">Subject</th>
                  <th className="py-3 px-3 font-medium text-slate-700">Teacher</th>
                  <th className="py-3 px-3 font-medium text-slate-700">Room</th>
                </tr>
              </thead>
              <tbody>
                {timetableEntries().map((entry) => (
                  <tr key={entry.period} className="border-b border-slate-200 last:border-b-0 hover:bg-slate-50">
                    <td className="py-3 px-3 text-slate-700 font-semibold">{entry.period}</td>
                    <td className="py-3 px-3 text-slate-700">{entry.time}</td>
                    <td className="py-3 px-3 text-slate-700">{entry.subject}</td>
                    <td className="py-3 px-3 text-slate-700">{entry.teacher}</td>
                    <td className="py-3 px-3 text-slate-700">{entry.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      case 'Marks':
        return (
          <div className="grid gap-4 sm:grid-cols-2">
            {courseSubjects().slice(0, 4).map((subject) => (
              <div key={subject} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-medium text-slate-500">{subject}</p>
                <p className="mt-3 text-2xl font-semibold text-slate-900">{Math.floor(70 + Math.random() * 25)}%</p>
              </div>
            ))}
          </div>
        )
      case 'Subjects':
        return (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {courseSubjects().map((subject) => (
              <div key={subject} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-base font-semibold text-slate-900">{subject}</p>
              </div>
            ))}
          </div>
        )
      case 'Assignments':
        return (
          <div className="space-y-4">
            {courseSubjects().slice(0, 4).map((subject, index) => (
              <div key={subject} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900">{subject} Assignment</p>
                  <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-700">Due in {3 + index} days</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">Complete the task and review your concepts in {subject}.</p>
              </div>
            ))}
          </div>
        )
      case 'Leave Applications':
        return (
          <div className="space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-3">
                <span className="text-2xl">📄</span>
                <div>
                  <h4 className="text-lg font-semibold text-slate-900">Leave Application</h4>
                  <p className="text-sm text-slate-600">Apply for leave, track approval status, and review recent requests.</p>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <div className="grid gap-4 lg:grid-cols-2">
                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700">Leave Type</span>
                  <select
                    value={leaveType}
                    onChange={(e) => setLeaveType(e.target.value)}
                    className="h-12 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 text-slate-900 focus:border-indigo-500 focus:outline-none"
                  >
                    <option value="">Select Leave Type</option>
                    <option value="Medical Leave">Medical Leave</option>
                    <option value="Personal Leave">Personal Leave</option>
                    <option value="Exam Leave">Exam Leave</option>
                    <option value="Other">Other</option>
                  </select>
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700">From Date</span>
                  <input
                    type="date"
                    value={fromDate}
                    onChange={(e) => setFromDate(e.target.value)}
                    className="h-12 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700">To Date</span>
                  <input
                    type="date"
                    value={toDate}
                    onChange={(e) => setToDate(e.target.value)}
                    className="h-12 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 text-slate-900 focus:border-indigo-500 focus:outline-none"
                  />
                </label>

                <label className="space-y-2">
                  <span className="text-sm font-medium text-slate-700">Number of Days</span>
                  <input
                    type="text"
                    value={calculateLeaveDays() ? `${calculateLeaveDays()} day(s)` : ''}
                    readOnly
                    placeholder="Auto-calculated"
                    className="h-12 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 text-slate-500"
                  />
                </label>
              </div>

              <label className="mt-4 space-y-2">
                <span className="text-sm font-medium text-slate-700">Reason</span>
                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  rows={4}
                  placeholder="Please provide detailed reason for leave..."
                  className="w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 focus:border-indigo-500 focus:outline-none"
                />
              </label>

              <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="text-sm text-slate-600">
                  <p className="font-medium text-slate-800">Support Documents</p>
                  <p>Upload attachments only after approval request is started.</p>
                </div>
                <button
                  type="button"
                  onClick={handleLeaveSubmit}
                  className="inline-flex items-center justify-center rounded-3xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
                >
                  Submit Request
                </button>
              </div>
            </div>

            {submittedLeave && (
              <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-sm font-semibold text-slate-900">Your request has been submitted</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Leave Type</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{submittedLeave.leaveType}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-wide text-slate-500">From</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{submittedLeave.fromDate}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-wide text-slate-500">To</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{submittedLeave.toDate}</p>
                  </div>
                  <div className="rounded-3xl bg-white p-4 shadow-sm">
                    <p className="text-xs uppercase tracking-wide text-slate-500">Days</p>
                    <p className="mt-2 text-sm font-semibold text-slate-900">{submittedLeave.days}</p>
                  </div>
                </div>
                <div className="mt-4 rounded-3xl bg-white p-4 shadow-sm">
                  <p className="text-xs uppercase tracking-wide text-slate-500">Reason</p>
                  <p className="mt-2 text-sm text-slate-700">{submittedLeave.reason}</p>
                </div>
              </div>
            )}
          </div>
        )
      case 'AI Recommendations':
        return (
          <div className="space-y-4">
            {courseSubjects().slice(0, 3).map((subject) => (
              <div key={subject} className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
                <p className="font-semibold text-slate-900">{subject}</p>
                <p className="mt-2 text-sm text-slate-600">Focus on key concepts and practice problems in {subject} to improve your score.</p>
              </div>
            ))}
          </div>
        )
      case 'Smart Reports':
        return (
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-5">
            <p className="text-sm text-slate-600">Generate a smart report card for your selected course and review attendance, marks, and feedback.</p>
            <button className="mt-4 inline-flex rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">Download Report</button>
          </div>
        )
      default:
        return null
    }
  }

  const summaryMetrics = [
    { title: 'Attendance', value: '92%', note: 'On track' },
    { title: 'Current Rank', value: '#7', note: 'Class rank' },
    { title: 'Assignments Pending', value: '3', note: 'Due soon' },
    { title: 'Weak Subjects', value: '2', note: 'Needs focus' },
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-slate-900">Student Dashboard</h1>
          <p className="mt-2 text-sm text-slate-600">Attendance · Marks · Subject Performance · Assignments</p>
        </div>
      </header>
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <section className="space-y-6">
          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm text-slate-500">Select one portal option to view details</p>
            <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {portalOptions.map((option) => (
                <PortalCard
                  key={option.title}
                  title={option.title}
                  description={option.description}
                  status={selectedPortal === option.title ? 'Selected' : 'Open'}
                  selected={selectedPortal === option.title}
                  onClick={() => setSelectedPortal(option.title)}
                />
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-slate-100 p-6 shadow-sm">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="text-xl font-semibold text-slate-900">Welcome back, {user.name}! 👋</h2>
                <p className="mt-2 text-sm text-slate-600">{user.studentClass ? `Course: ${user.studentClass}` : ''}</p>
              </div>
              <div className="rounded-3xl bg-white px-5 py-4 shadow-sm">
                <p className="text-sm text-slate-500">Logged in as</p>
                <p className="mt-1 text-base font-semibold text-slate-900">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">{selectedPortal} Portal</h3>
            <div className="mt-5">{portalContent()}</div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {summaryMetrics.map((metric) => (
              <div key={metric.title} className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm font-medium text-slate-500">{metric.title}</p>
                <p className="mt-4 text-3xl font-semibold text-slate-900">{metric.value}</p>
                <p className="mt-2 text-sm text-slate-500">{metric.note}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-8 grid gap-6 xl:grid-cols-2">
          <AttendanceCard />
          <MarksOverview />
          <AssignmentStatus />
          <SubjectPerformance />
          <WeakSubjectsAlert />
          <AIPrediction />
          <AIRecommendation />
          <PDFReport />
        </section>
      </main>
    </div>
  )
}