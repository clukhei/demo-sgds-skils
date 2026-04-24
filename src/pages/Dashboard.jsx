import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

// Mock data for the past month
const mockEmployeeData = [
  { id: 1, name: 'Alice Johnson', department: 'HR', designation: 'Manager', tokenConsumption: 45000, creditBalance: 12000 },
  { id: 2, name: 'Bob Smith', department: 'Finance', designation: 'Senior Analyst', tokenConsumption: 52000, creditBalance: 8000 },
  { id: 3, name: 'Carol White', department: 'Productivity Team', designation: 'Specialist', tokenConsumption: 38000, creditBalance: 15000 },
  { id: 4, name: 'David Chen', department: 'Forward Deployed Team', designation: 'Lead', tokenConsumption: 61000, creditBalance: 5000 },
  { id: 5, name: 'Eve Martinez', department: 'HR', designation: 'Officer', tokenConsumption: 28000, creditBalance: 20000 },
  { id: 6, name: 'Frank Wilson', department: 'Finance', designation: 'Analyst', tokenConsumption: 35000, creditBalance: 18000 },
  { id: 7, name: 'Grace Lee', department: 'Productivity Team', designation: 'Junior', tokenConsumption: 22000, creditBalance: 25000 },
  { id: 8, name: 'Henry Brown', department: 'Forward Deployed Team', designation: 'Developer', tokenConsumption: 48000, creditBalance: 10000 },
]

// Calculate daily consumption for the past month (30 days)
const generateDailyConsumption = () => {
  const dates = []
  const consumption = []
  for (let i = 29; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    dates.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }))
    consumption.push(Math.floor(Math.random() * 150000) + 100000)
  }
  return { dates, consumption }
}

// Calculate consumption by department
const getDepartmentConsumption = () => {
  const departments = ['HR', 'Finance', 'Productivity Team', 'Forward Deployed Team']
  const consumption = departments.map(dept => {
    return mockEmployeeData
      .filter(emp => emp.department === dept)
      .reduce((sum, emp) => sum + emp.tokenConsumption, 0)
  })
  return { departments, consumption }
}

const SGDS_PALETTE = ['#00758d', '#ac1cdb', '#0e7c3d', '#0269d0', '#7e6917']
const TEXT_COLOR = '#1f2937'
const AXIS_LINE_COLOR = '#e5e7eb'

export default function Dashboard() {
  const dailyChartRef = useRef(null)
  const departmentChartRef = useRef(null)

  useEffect(() => {
    const { dates, consumption } = generateDailyConsumption()
    const dailyChart = echarts.init(dailyChartRef.current)
    dailyChart.setOption({
      color: SGDS_PALETTE,
      title: {
        text: 'Daily Token Consumption (Past 30 Days)',
        textStyle: { color: TEXT_COLOR, fontSize: 14, fontWeight: 600 }
      },
      tooltip: { trigger: 'axis' },
      grid: { left: '5%', right: '5%', bottom: '3%', top: '10%', containLabel: true },
      xAxis: {
        type: 'category',
        data: dates,
        boundaryGap: false,
        axisLabel: { color: TEXT_COLOR },
        axisLine: { lineStyle: { color: AXIS_LINE_COLOR } },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: TEXT_COLOR },
        axisLine: { lineStyle: { color: AXIS_LINE_COLOR } },
        splitLine: { lineStyle: { color: AXIS_LINE_COLOR } },
      },
      series: [
        {
          data: consumption,
          type: 'line',
          smooth: true,
          areaStyle: { color: 'rgba(0, 117, 141, 0.1)' },
        },
      ],
    })

    return () => dailyChart.dispose()
  }, [])

  useEffect(() => {
    const { departments, consumption } = getDepartmentConsumption()
    const deptChart = echarts.init(departmentChartRef.current)
    deptChart.setOption({
      color: SGDS_PALETTE,
      title: {
        text: 'Token Consumption by Department',
        textStyle: { color: TEXT_COLOR, fontSize: 14, fontWeight: 600 }
      },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '5%', right: '5%', bottom: '3%', top: '10%', containLabel: true },
      xAxis: {
        type: 'category',
        data: departments,
        axisLabel: { color: TEXT_COLOR },
        axisLine: { lineStyle: { color: AXIS_LINE_COLOR } },
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: TEXT_COLOR },
        axisLine: { lineStyle: { color: AXIS_LINE_COLOR } },
        splitLine: { lineStyle: { color: AXIS_LINE_COLOR } },
      },
      series: [
        {
          data: consumption,
          type: 'bar',
          itemStyle: {
            color: (params) => SGDS_PALETTE[params.dataIndex % SGDS_PALETTE.length],
          },
        },
      ],
    })

    return () => deptChart.dispose()
  }, [])

  // Sort employees by token consumption
  const sortedEmployees = [...mockEmployeeData].sort((a, b) => b.tokenConsumption - a.tokenConsumption)

  return (
    <div className="sgds:space-y-layout-lg">
      {/* Header */}
      <div className="sgds:mb-layout-lg">
        <h1 className="sgds:text-heading-2xl sgds:font-bold sgds:text-default sgds:mb-component-sm">Claude Token Usage Dashboard</h1>
        <p className="sgds:text-body-md sgds:text-default sgds:opacity-70">Past 30 days overview</p>
      </div>

      {/* Charts Grid */}
      <div className="sgds:space-y-layout-md sgds:w-full">
        {/* Daily Consumption Chart */}
        <div className="sgds:bg-white sgds:border sgds:border-muted sgds:p-component-lg sgds:rounded-lg sgds:w-full">
          <div ref={dailyChartRef} style={{ width: '100%', height: '500px' }}></div>
        </div>

        {/* Department Consumption Chart */}
        <div className="sgds:bg-white sgds:border sgds:border-muted sgds:p-component-lg sgds:rounded-lg sgds:w-full">
          <div ref={departmentChartRef} style={{ width: '100%', height: '500px' }}></div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div>
        <h2 className="sgds:text-heading-lg sgds:font-bold sgds:text-default sgds:mb-component-md">Employee Leaderboard</h2>
        <sgds-table tableBorder headerBackground responsive="md" className="sgds:border sgds:border-muted sgds:rounded-lg sgds:overflow-hidden">
          <sgds-table-row>
            <sgds-table-head>Rank</sgds-table-head>
            <sgds-table-head>Name</sgds-table-head>
            <sgds-table-head>Department</sgds-table-head>
            <sgds-table-head>Designation</sgds-table-head>
            <sgds-table-head>Token Consumption</sgds-table-head>
            <sgds-table-head>Credit Balance</sgds-table-head>
          </sgds-table-row>
          {sortedEmployees.map((emp, idx) => (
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
            </sgds-table-row>
          ))}
        </sgds-table>
      </div>

      {/* Call to Action */}
      <section className="sgds:py-layout-lg sgds:bg-surface-subtle sgds:mt-layout-lg sgds:-mx-component-lg sgds:px-component-lg sgds:rounded-lg">
        <div className="sgds:flex sgds:flex-col sgds:items-start sgds:text-left sgds:max-w-text">
          <div className="sgds:mb-xl">
            <div className="sgds:text-overline-md sgds:font-semibold sgds:uppercase sgds:mb-xs sgds:text-label-default">
              Optimize Usage
            </div>
            <h2 className="sgds:text-display-sm sgds:font-bold sgds:leading-2-xl sgds:text-default sgds:mb-component-sm">
              Request Additional Credits
            </h2>
            <p className="sgds:text-subtitle-sm sgds:font-light sgds:text-default sgds:opacity-70">
              Increase your team's token allocation to support growing usage across departments.
            </p>
          </div>
          <sgds-button variant="primary" tone="brand" size="md">
            <a href="/request-credits" style={{ textDecoration: 'none', color: 'inherit' }}>
              Submit Request
            </a>
          </sgds-button>
        </div>
      </section>
    </div>
  )
}
