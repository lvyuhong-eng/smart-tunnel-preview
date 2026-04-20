import React, { useState } from 'react'
import { Card, Table, Tag, Space, Button, Modal, Form, Input, Select } from 'antd'
import { ExclamationCircleOutlined, BellOutlined } from '@ant-design/icons'

const AlertManagement = () => {
  const [alerts, setAlerts] = useState([
    {
      key: '1',
      alert_id: 'ALERT_000001',
      equipment_name: '管道压力传感器#002',
      equipment_type: 'pipe_pressure',
      location: '勤丰特长隧道-K11+500',
      alert_value: 0.3,
      threshold: 0.5,
      alert_level: 'warning',
      status: 'active',
      occur_time: '2026-01-20 10:15:00'
    },
    {
      key: '2',
      alert_id: 'ALERT_000002',
      equipment_name: '低位水池液位传感器#001',
      equipment_type: 'water_tank_low',
      location: '勤丰特长隧道 - 出口',
      alert_value: 15,
      threshold: 20,
      alert_level: 'critical',
      status: 'active',
      occur_time: '2026-01-20 10:16:00'
    }
  ])

  const columns = [
    {
      title: '告警编号',
      dataIndex: 'alert_id',
      width: 120
    },
    {
      title: '设备名称',
      dataIndex: 'equipment_name'
    },
    {
      title: '设备类型',
      dataIndex: 'equipment_type',
      render: (type) => {
        const typeMap = {
          pipe_pressure: '管道压力',
          water_tank_low: '低位水池',
          water_tank_high: '高位水池',
          fire_hydrant: '消防栓'
        }
        return typeMap[type] || type
      }
    },
    {
      title: '安装位置',
      dataIndex: 'location'
    },
    {
      title: '告警值',
      key: 'alert_value',
      render: (_, record) => {
        const unit = record.equipment_type.includes('pressure') ? 'MPa' : '%'
        return `${record.alert_value} ${unit}`
      }
    },
    {
      title: '阈值',
      key: 'threshold',
      render: (_, record) => {
        const unit = record.equipment_type.includes('pressure') ? 'MPa' : '%'
        return `${record.threshold} ${unit}`
      }
    },
    {
      title: '告警等级',
      dataIndex: 'alert_level',
      render: (level) => {
        const levelMap = {
          info: { color: 'blue', text: '信息' },
          warning: { color: 'orange', text: '预警' },
          critical: { color: 'red', text: '严重' },
          emergency: { color: 'purple', text: '紧急' }
        }
        const config = levelMap[level] || { color: 'default', text: level }
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status) => {
        const statusMap = {
          active: { color: 'red', text: '未处理' },
          acknowledged: { color: 'blue', text: '已确认' },
          resolved: { color: 'green', text: '已解决' }
        }
        const config = statusMap[status] || { color: 'default', text: status }
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '发生时间',
      dataIndex: 'occur_time',
      width: 180
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button
            type="link"
            size="small"
            onClick={() => handleAcknowledge(record)}
          >
            确认
          </Button>
          <Button
            type="link"
            size="small"
            onClick={() => handleResolve(record)}
          >
            解决
          </Button>
        </Space>
      )
    }
  ]

  const handleAcknowledge = (record) => {
    console.log('Acknowledge alert:', record.alert_id)
  }

  const handleResolve = (record) => {
    console.log('Resolve alert:', record.alert_id)
  }

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Card
        title={
          <Space>
            <BellOutlined />
            <span>告警列表</span>
          </Space>
        }
        extra={
          <Statistic
            title="活跃告警"
            value={alerts.filter(a => a.status === 'active').length}
            prefix={<ExclamationCircleOutlined />}
            valueStyle={{ color: '#ff4d4f', fontSize: '20px' }}
          />
        }
      >
        <Table
          columns={columns}
          dataSource={alerts}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条数据`
          }}
          scroll={{ x: 1400 }}
        />
      </Card>
    </div>
  )
}

export default AlertManagement
