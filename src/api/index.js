import axios from 'axios'

const API_BASE_URL = '/api'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000
})

export const monitoringApi = {
  getEquipment: (type) => api.get(`/monitoring/equipment?type=${type || ''}`),
  registerEquipment: (data) => api.post('/monitoring/equipment', data),
  getRealtimeData: () => api.get('/monitoring/realtime'),
  submitSensorData: (data) => api.post('/monitoring/data', data)
}

export const alertApi = {
  getAlerts: (status) => api.get(`/alerts?status=${status || ''}`),
  setThreshold: (data) => api.post('/alerts/threshold', data),
  acknowledgeAlert: (id) => api.put(`/alerts/${id}/acknowledge`),
  resolveAlert: (id) => api.put(`/alerts/${id}/resolve`)
}

export const eventApi = {
  getEvents: (status, type) =>
    api.get(`/events?status=${status || ''}&event_type=${type || ''}`),
  createEvent: (data) => api.post('/events', data),
  updateEventStatus: (id, status) =>
    api.put(`/events/${id}/status`, { status })
}

export const dashboardApi = {
  getStatistics: () => api.get('/dashboard/statistics')
}

export default api
