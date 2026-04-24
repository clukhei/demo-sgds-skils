import { useState, useRef, useEffect } from 'react'

// Mock data
const mockEmployeeData = [
  { id: 1, name: 'Alice Johnson', department: 'HR', designation: 'Manager', tokenConsumption: 45000, creditBalance: 12000 },
  { id: 2, name: 'Bob Smith', department: 'Finance', designation: 'Senior Analyst', tokenConsumption: 52000, creditBalance: 8000 },
  { id: 3, name: 'Carol White', department: 'Productivity Team', designation: 'Specialist', tokenConsumption: 38000, creditBalance: 15000 },
  { id: 4, name: 'David Chen', department: 'Forward Deployed Team', designation: 'Lead', tokenConsumption: 61000, creditBalance: 5000 },
  { id: 5, name: 'Eve Martinez', department: 'HR', designation: 'Officer', tokenConsumption: 28000, creditBalance: 20000 },
  { id: 6, name: 'Frank Wilson', department: 'Finance', designation: 'Analyst', tokenConsumption: 35000, creditBalance: 18000 },
  { id: 7, name: 'Grace Lee', department: 'Productivity Team', designation: 'Junior', tokenConsumption: 22000, creditBalance: 25000 },
  { id: 8, name: 'Henry Brown', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 48000, creditBalance: 10000 },
  { id: 9, name: 'Iris Wong', department: 'HR', designation: 'Recruiter', tokenConsumption: 32000, creditBalance: 16000 },
  { id: 10, name: 'Jack Kumar', department: 'Finance', designation: 'Manager', tokenConsumption: 58000, creditBalance: 7000 },
  { id: 11, name: 'Karen Li', department: 'Productivity Team', designation: 'Lead', tokenConsumption: 44000, creditBalance: 11000 },
  { id: 12, name: 'Leo Tan', department: 'Forward Deployed Team', designation: 'Specialist', tokenConsumption: 39000, creditBalance: 14000 },
  { id: 13, name: 'Mia Thompson', department: 'HR', designation: 'Officer', tokenConsumption: 25000, creditBalance: 22000 },
  { id: 14, name: 'Noah Garcia', department: 'Finance', designation: 'Junior Analyst', tokenConsumption: 30000, creditBalance: 19000 },
  { id: 15, name: 'Olivia Rodriguez', department: 'Productivity Team', designation: 'Coordinator', tokenConsumption: 26000, creditBalance: 23000 },
  { id: 16, name: 'Peter Kim', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 55000, creditBalance: 6000 },
  { id: 17, name: 'Quinn Lopez', department: 'HR', designation: 'Specialist', tokenConsumption: 29000, creditBalance: 21000 },
  { id: 18, name: 'Rachel Chen', department: 'Finance', designation: 'Senior Analyst', tokenConsumption: 53000, creditBalance: 8500 },
  { id: 19, name: 'Samuel Davis', department: 'Productivity Team', designation: 'Manager', tokenConsumption: 42000, creditBalance: 13000 },
  { id: 20, name: 'Tina Anderson', department: 'Forward Deployed Team', designation: 'Lead', tokenConsumption: 59000, creditBalance: 5500 },
  { id: 21, name: 'Uma Patel', department: 'HR', designation: 'Manager', tokenConsumption: 46000, creditBalance: 10000 },
  { id: 22, name: 'Victor Martinez', department: 'Finance', designation: 'Analyst', tokenConsumption: 34000, creditBalance: 18500 },
  { id: 23, name: 'Wendy Zhang', department: 'Productivity Team', designation: 'Specialist', tokenConsumption: 36000, creditBalance: 16000 },
  { id: 24, name: 'Xavier Smith', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 50000, creditBalance: 9000 },
  { id: 25, name: 'Yuki Yamamoto', department: 'HR', designation: 'Officer', tokenConsumption: 27000, creditBalance: 21500 },
  { id: 26, name: 'Zoe Brown', department: 'Finance', designation: 'Senior Analyst', tokenConsumption: 54000, creditBalance: 7500 },
  { id: 27, name: 'Adam Johnson', department: 'Productivity Team', designation: 'Lead', tokenConsumption: 40000, creditBalance: 14000 },
  { id: 28, name: 'Bella Williams', department: 'Forward Deployed Team', designation: 'Specialist', tokenConsumption: 43000, creditBalance: 12000 },
  { id: 29, name: 'Chris Taylor', department: 'HR', designation: 'Officer', tokenConsumption: 31000, creditBalance: 17000 },
  { id: 30, name: 'Diana Moore', department: 'Finance', designation: 'Analyst', tokenConsumption: 33000, creditBalance: 19000 },
  { id: 31, name: 'Eric Jackson', department: 'Productivity Team', designation: 'Specialist', tokenConsumption: 37000, creditBalance: 15500 },
  { id: 32, name: 'Fiona Martin', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 51000, creditBalance: 8500 },
  { id: 33, name: 'George Lee', department: 'HR', designation: 'Manager', tokenConsumption: 47000, creditBalance: 11500 },
  { id: 34, name: 'Hannah Harris', department: 'Finance', designation: 'Senior Analyst', tokenConsumption: 55000, creditBalance: 6500 },
  { id: 35, name: 'Isaac Young', department: 'Productivity Team', designation: 'Coordinator', tokenConsumption: 23000, creditBalance: 24000 },
  { id: 36, name: 'Julia King', department: 'Forward Deployed Team', designation: 'Lead', tokenConsumption: 58000, creditBalance: 5800 },
  { id: 37, name: 'Kevin Wright', department: 'HR', designation: 'Officer', tokenConsumption: 26500, creditBalance: 22000 },
  { id: 38, name: 'Linda Scott', department: 'Finance', designation: 'Junior Analyst', tokenConsumption: 31500, creditBalance: 18500 },
  { id: 39, name: 'Michael Green', department: 'Productivity Team', designation: 'Manager', tokenConsumption: 41000, creditBalance: 13500 },
  { id: 40, name: 'Nicole Adams', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 52000, creditBalance: 9000 },
  { id: 41, name: 'Oscar Nelson', department: 'HR', designation: 'Specialist', tokenConsumption: 30000, creditBalance: 19500 },
  { id: 42, name: 'Patricia Miller', department: 'Finance', designation: 'Analyst', tokenConsumption: 33500, creditBalance: 18800 },
  { id: 43, name: 'Quincy Edwards', department: 'Productivity Team', designation: 'Lead', tokenConsumption: 43000, creditBalance: 12500 },
  { id: 44, name: 'Ryan Collins', department: 'Forward Deployed Team', designation: 'Specialist', tokenConsumption: 46000, creditBalance: 10500 },
  { id: 45, name: 'Sophia Stewart', department: 'HR', designation: 'Officer', tokenConsumption: 28500, creditBalance: 20500 },
  { id: 46, name: 'Thomas Sanchez', department: 'Finance', designation: 'Senior Analyst', tokenConsumption: 56000, creditBalance: 6800 },
  { id: 47, name: 'Ursula Morris', department: 'Productivity Team', designation: 'Specialist', tokenConsumption: 35000, creditBalance: 17000 },
  { id: 48, name: 'Victor Rogers', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 49000, creditBalance: 9500 },
  { id: 49, name: 'Wendy Reed', department: 'HR', designation: 'Manager', tokenConsumption: 48000, creditBalance: 11000 },
  { id: 50, name: 'Xavier Bell', department: 'Finance', designation: 'Analyst', tokenConsumption: 34500, creditBalance: 18200 },
]

const ITEMS_PER_PAGE = 10

export default function RequestCredits() {
  const [selectedEmployee, setSelectedEmployee] = useState(null)
  const [showModal, setShowModal] = useState(false)
  const [formData, setFormData] = useState({ credits: '', reason: '' })
  const [showToast, setShowToast] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const toastRef = useRef(null)
  const paginationRef = useRef(null)

  const sortedEmployees = [...mockEmployeeData].sort((a, b) => b.tokenConsumption - a.tokenConsumption)

  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE
  const paginatedEmployees = sortedEmployees.slice(startIndex, startIndex + ITEMS_PER_PAGE)

  useEffect(() => {
    const pagination = paginationRef.current
    if (pagination) {
      const handlePageChange = (e) => {
        setCurrentPage(e.detail.currentPage)
      }
      pagination.addEventListener('sgds-page-change', handlePageChange)
      return () => pagination.removeEventListener('sgds-page-change', handlePageChange)
    }
  }, [])

  const handleRequestClick = (employee) => {
    setSelectedEmployee(employee)
    setShowModal(true)
    setFormData({ credits: '', reason: '' })
  }

  const handleFormChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Simulate form submission
    console.log('Request submitted:', {
      employeeId: selectedEmployee.id,
      employeeName: selectedEmployee.name,
      creditsRequested: formData.credits,
      reason: formData.reason,
    })

    // Close modal
    setShowModal(false)

    // Show toast
    setShowToast(true)
    if (toastRef.current) {
      toastRef.current.createToast({
        message: 'Request sent successfully!',
        type: 'success',
        duration: 3000,
      })
    }

    // Reset form
    setFormData({ credits: '', reason: '' })
  }

  const handleCloseModal = () => {
    setShowModal(false)
    setSelectedEmployee(null)
  }

  return (
    <div className="sgds:space-y-layout-lg">
      {/* Header */}
      <div className="sgds:mb-layout-lg">
        <h1 className="sgds:text-heading-2xl sgds:font-bold sgds:text-default sgds:mb-component-sm">Request Credits</h1>
        <p className="sgds:text-body-md sgds:text-muted">Manage credit requests for employees</p>
      </div>

      {/* Table */}
      <div>
        <h2 className="sgds:text-heading-lg sgds:font-bold sgds:text-default sgds:mb-component-md">Employee Credits</h2>
        <sgds-table tableBorder headerBackground responsive="md" className="sgds:border sgds:border-muted sgds:rounded-lg sgds:overflow-hidden">
          <sgds-table-row>
            <sgds-table-head>Rank</sgds-table-head>
            <sgds-table-head>Name</sgds-table-head>
            <sgds-table-head>Department</sgds-table-head>
            <sgds-table-head>Designation</sgds-table-head>
            <sgds-table-head>Token Consumption</sgds-table-head>
            <sgds-table-head>Credit Balance</sgds-table-head>
            <sgds-table-head>Action</sgds-table-head>
          </sgds-table-row>
          {paginatedEmployees.map((emp, idx) => (
            <sgds-table-row key={emp.id}>
              <sgds-table-cell>{idx + 1}</sgds-table-cell>
              <sgds-table-cell>{emp.name}</sgds-table-cell>
              <sgds-table-cell>{emp.department}</sgds-table-cell>
              <sgds-table-cell>{emp.designation}</sgds-table-cell>
              <sgds-table-cell>{emp.tokenConsumption.toLocaleString()}</sgds-table-cell>
              <sgds-table-cell>
                <sgds-badge tone={emp.creditBalance > 10000 ? 'success' : 'warning'}>
                  {emp.creditBalance.toLocaleString()}
                </sgds-badge>
              </sgds-table-cell>
              <sgds-table-cell>
                <sgds-link>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault()
                      handleRequestClick(emp)
                    }}
                  >
                    Request Credits
                  </a>
                </sgds-link>
              </sgds-table-cell>
            </sgds-table-row>
          ))}
        </sgds-table>
        <div className="sgds:flex sgds:justify-end sgds:mt-component-md">
          <sgds-pagination
            ref={paginationRef}
            dataLength={sortedEmployees.length}
            itemsPerPage={ITEMS_PER_PAGE}
            currentPage={currentPage}
          ></sgds-pagination>
        </div>
      </div>

      {/* Modal */}
      {showModal && selectedEmployee && (
        <sgds-modal title={`Request Credits - ${selectedEmployee.name}`} open onsgds-close={handleCloseModal}>
          <div className="sgds:space-y-component-md">
            {/* Current Balance Info */}
            <div className="sgds:bg-surface-overlay sgds:p-component-md sgds:rounded-lg sgds:border sgds:border-muted">
              <p className="sgds:text-body-md sgds:text-muted sgds:mb-component-xs">Current Credit Balance</p>
              <p className="sgds:text-heading-lg sgds:font-semibold sgds:text-default">
                {selectedEmployee.creditBalance.toLocaleString()} credits
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="sgds:space-y-component-md">
              <sgds-input
                label="Credits to Request"
                name="credits"
                type="number"
                placeholder="Enter number of credits"
                value={formData.credits}
                onsgds-input={handleFormChange}
                required
              />

              <sgds-textarea
                label="Reason for Request"
                name="reason"
                placeholder="Explain why these credits are needed..."
                value={formData.reason}
                onsgds-input={handleFormChange}
                required
              />

              {/* Form Actions */}
              <div className="sgds:flex sgds:gap-component-md sgds:justify-end sgds:pt-component-md">
                <sgds-button variant="outline" onClick={handleCloseModal}>
                  Cancel
                </sgds-button>
                <sgds-button variant="primary" type="submit">
                  Send Request
                </sgds-button>
              </div>
            </form>
          </div>
        </sgds-modal>
      )}

      {/* Toast Container */}
      <sgds-toast-group ref={toastRef}></sgds-toast-group>
    </div>
  )
}
