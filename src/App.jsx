import { useState } from 'react'
import Dashboard from './pages/Dashboard'
import RequestCredits from './pages/RequestCredits'
import SignUp from './pages/SignUp'

function App() {
  const [currentPage, setCurrentPage] = useState('dashboard')

  return (
    <div>
      <div className="sgds:sticky sgds:top-0 sgds:z-50">
        <sgds-masthead fluid></sgds-masthead>
        <sgds-mainnav fluid>
          <strong slot="brand">Claude Token Dashboard</strong>
          <sgds-mainnav-item active={currentPage === 'dashboard'}>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('dashboard') }}>
              Dashboard
            </a>
          </sgds-mainnav-item>
          <sgds-mainnav-item active={currentPage === 'request'}>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('request') }}>
              Request Credits
            </a>
          </sgds-mainnav-item>
          <sgds-mainnav-item active={currentPage === 'signup'}>
            <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('signup') }}>
              Sign Up
            </a>
          </sgds-mainnav-item>
        </sgds-mainnav>
      </div>

      <div className="sgds:flex sgds:flex-col sgds:w-full sgds:min-h-[calc(100vh-108px)] sgds:bg-surface-default">
        <div className="sgds-container-sidebar sgds:py-layout-md sgds:flex-1">
          {currentPage === 'dashboard' && <Dashboard />}
          {currentPage === 'request' && <RequestCredits />}
          {currentPage === 'signup' && <SignUp />}
        </div>
      </div>

      <sgds-footer></sgds-footer>
    </div>
  )
}

export default App
