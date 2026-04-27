import './App.css'

function App() {
  return (
    <div className="sgds:flex sgds:flex-col sgds:min-h-screen">
      <sgds-masthead fluid></sgds-masthead>
      <sgds-mainnav fluid>
        <strong slot="brand">My App</strong>
      </sgds-mainnav>

      <div className="sgds-container sgds:py-2-xl sgds:flex-grow">
        <h1>Hello World</h1>
        <p>SGDS is now active</p>
      </div>

      <sgds-footer></sgds-footer>
    </div>
  )
}

export default App
