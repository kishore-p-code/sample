'use client'

import jsPDF from 'jspdf'

export default function PDFReport() {
  const generatePDF = () => {
    const doc = new jsPDF()
    doc.text('SmartGrad Report Card', 20, 20)
    doc.text('Student: John Doe', 20, 30)
    doc.text('Attendance: 95%', 20, 40)
    doc.text('Average Marks: 85%', 20, 50)
    doc.save('report.pdf')
  }

  return (
    <div className="bg-white overflow-hidden shadow rounded-lg">
      <div className="p-5">
        <h3 className="text-lg leading-6 font-medium text-gray-900">Smart Report</h3>
        <button
          onClick={generatePDF}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Download PDF Report
        </button>
      </div>
    </div>
  )
}