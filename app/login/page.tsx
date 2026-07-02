'use client'

import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useRouter } from 'next/navigation'

const classOptions = [
  'Computer Science Engineering (CSE)',
  'Information Technology (IT)',
  'Artificial Intelligence & Data Science',
  'Electronics and Communication Engineering (ECE)',
  'Electrical and Electronics Engineering (EEE)',
  'Mechanical Engineering',
  'Civil Engineering',
  'Automobile Engineering',
  'Aeronautical Engineering',
  'Biomedical Engineering',
  'Robotics and Automation',
  'Cyber Security',
  'Agricultural Engineering',
  'B.Sc Computer Science',
  'B.Sc Information Technology',
  'B.Sc Mathematics',
  'B.Sc Physics',
  'B.Sc Chemistry',
  'B.Sc Artificial Intelligence',
  'B.Sc Data Science',
  'B.Com',
  'B.Com CA',
  'B.Com PA',
  'BBA',
  'BA English',
  'BA Tamil',
  'BA Economics',
  'BCA',
  'MCA',
  'M.Sc Computer Science',
  'M.Com',
  'MA English',
  'MBBS',
  'BDS',
  'B.Pharm',
  'Pharm D',
  'Nursing',
  'Physiotherapy',
  'Medical Laboratory Technology',
  'Radiology',
  'Optometry',
]

const subjectMap: Record<string, string[]> = {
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
  'B.Sc Computer Science': ['Programming', 'Database Systems', 'Data Structures', 'Web Development', 'Computer Networks'],
  'B.Sc Information Technology': ['IT Fundamentals', 'Web Programming', 'Database Management', 'Software Engineering', 'Cloud Basics'],
  'B.Sc Mathematics': ['Calculus', 'Algebra', 'Statistics', 'Discrete Mathematics', 'Numerical Methods'],
}

const getSubjectOptions = (course: string) => {
  return subjectMap[course] ?? ['Elective 1', 'Elective 2', 'Elective 3']
}

export default function Login() {
  const [email, setEmail] = useState('')
  const [name, setName] = useState('')
  const [role, setRole] = useState('student')
  const [studentClass, setStudentClass] = useState('')
  const [college, setCollege] = useState('')
  const [teacherCourse, setTeacherCourse] = useState('')
  const [teacherSubject, setTeacherSubject] = useState('')
  const [parentStudentName, setParentStudentName] = useState('')
  const { login } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await login(
      email,
      name,
      role,
      role === 'student' ? studentClass : role === 'parent' ? studentClass : undefined,
      role === 'student' ? college : role === 'parent' ? college : undefined,
      role === 'teacher' ? teacherCourse : undefined,
      role === 'teacher' ? teacherSubject : undefined,
      role === 'parent' ? parentStudentName : undefined
    )
    if (success) {
      if (role === 'student') router.push('/student/dashboard')
      else if (role === 'teacher') router.push('/teacher/dashboard')
      else if (role === 'parent') router.push('/parent/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4 py-10">
      <div className="w-full max-w-md rounded-[40px] border border-slate-200 bg-white/90 p-8 shadow-2xl shadow-slate-200/50 backdrop-blur-xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-semibold text-slate-900">SmartGrad Login</h1>
          <p className="mt-2 text-sm text-slate-500">Choose role and enter details (demo UI)</p>
        </div>
        <form className="space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-700">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@gmail.com"
                className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>
            <div>
              <label htmlFor="role" className="block text-sm font-medium text-slate-700">Role</label>
              <select
                id="role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              >
                <option value="student">Student</option>
                <option value="teacher">Teacher</option>
                <option value="parent">Parent</option>
              </select>
            </div>
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-slate-700">{role === 'teacher' ? 'Teacher Name' : role === 'parent' ? 'Parent Name' : 'Student Name'}</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={
                  role === 'teacher'
                    ? 'Enter teacher full name'
                    : role === 'parent'
                    ? 'Enter parent full name'
                    : 'Enter your full name'
                }
                className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {role === 'parent' && (
              <div>
                <label htmlFor="parentStudentName" className="block text-sm font-medium text-slate-700">Student Name</label>
                <input
                  id="parentStudentName"
                  name="parentStudentName"
                  type="text"
                  required
                  value={parentStudentName}
                  onChange={(e) => setParentStudentName(e.target.value)}
                  placeholder="Enter student full name"
                  className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            )}

            {role !== 'parent' && (
              <div>
                <label htmlFor="course" className="block text-sm font-medium text-slate-700">Course / Department</label>
                <select
                  id="course"
                  name="course"
                  value={role === 'teacher' ? teacherCourse : studentClass}
                  onChange={(e) => {
                    if (role === 'teacher') setTeacherCourse(e.target.value)
                    else setStudentClass(e.target.value)
                  }}
                  className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">Select Course / Department</option>
                  {classOptions.map((option) => (
                    <option key={option} value={option}>{option}</option>
                  ))}
                </select>
              </div>
            )}

            {role === 'teacher' && (
              <div>
                <label htmlFor="teacherSubject" className="block text-sm font-medium text-slate-700">Subject</label>
                <select
                  id="teacherSubject"
                  name="teacherSubject"
                  value={teacherSubject}
                  onChange={(e) => setTeacherSubject(e.target.value)}
                  className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">Select Subject</option>
                  {(teacherCourse ? getSubjectOptions(teacherCourse) : ['Choose a course first']).map((subject) => (
                    <option key={subject} value={subject}>{subject}</option>
                  ))}
                </select>
              </div>
            )}

            {(role === 'student' || role === 'parent') && (
              <div>
                <label htmlFor="college" className="block text-sm font-medium text-slate-700">College</label>
                <select
                  id="college"
                  name="college"
                  value={college}
                  onChange={(e) => setCollege(e.target.value)}
                  className="mt-2 block w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
                >
                  <option value="">Select College</option>
                  <option value="College of Engineering, Guindy">College of Engineering, Guindy</option>
                  <option value="Kumaraguru College of Technology">Kumaraguru College of Technology</option>
                  <option value="Sona College of Technology">Sona College of Technology</option>
                  <option value="Sri Ramakrishna Engineering College">Sri Ramakrishna Engineering College</option>
                  <option value="Chennai Institute of Technology">Chennai Institute of Technology</option>
                  <option value="KPR Institute of Engineering and Technology">KPR Institute of Engineering and Technology</option>
                  <option value="Excel Engineering College">Excel Engineering College</option>
                  <option value="PSG College of Arts and Science">PSG College of Arts and Science</option>
                  <option value="Sri Ramakrishna College of Arts & Science">Sri Ramakrishna College of Arts & Science</option>
                  <option value="Hindustan College of Arts & Science">Hindustan College of Arts & Science</option>
                  <option value="Dr. SNS Rajalakshmi College of Arts and Science">Dr. SNS Rajalakshmi College of Arts and Science</option>
                  <option value="Kongunadu Arts and Science College">Kongunadu Arts and Science College</option>
                  <option value="AVS College of Arts And Science">AVS College of Arts And Science</option>
                  <option value="SRM Arts and Science College">SRM Arts and Science College</option>
                </select>
              </div>
            )}
          </div>
          <button
            type="submit"
            className="w-full rounded-2xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white transition hover:bg-indigo-700"
          >
            Continue
          </button>
        </form>
      </div>
    </div>
  )
}