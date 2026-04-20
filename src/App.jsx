import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { Layout } from 'antd'
import Dashboard from './views/Dashboard'
import EventRecord from './views/EventRecord'
import EquipmentMonitor from './views/EquipmentMonitor'
import AlertManagement from './views/AlertManagement'

const { Content } = Layout

function App() {
  return (
    <Router>
      <Layout style={{ minHeight: '100vh' }}>
        <Content>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/events" element={<EventRecord />} />
            <Route path="/equipment" element={<EquipmentMonitor />} />
            <Route path="/alerts" element={<AlertManagement />} />
          </Routes>
        </Content>
      </Layout>
    </Router>
  )
}

export default App
