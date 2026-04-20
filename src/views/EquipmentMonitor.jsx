import React, { useState } from 'react'
import { Card, Table, Tag, Statistic, Row, Col } from 'antd'
import { GaugeOutlined, DropletOutlined, FireOutlined } from '@ant-design/icons'

const EquipmentMonitor = () => {
  const [equipmentData] = useState([
    {
      key: '1',
      name: '消防栓#001',
      type: 'fire_hydrant',
      location: '勤丰特长隧道 -K10+200',
      status: 'normal',
      pressure: 0.8,
      last_check: '2026-01-20 10:00:00'
    },
    {
      key: '2',
      name: '管道压力传感器#002',
      type: 'pipe_pressure',
      location: '勤丰特长隧道-K11+500',
      status: 'warning',
      pressure: 0.3,
      last_check: '2026-01-20 10:00:00'
    },
    {
      key: '3',
      name: '高位水池液位传感器#001',
      type: 'water_tank_high',
      location: '勤丰特长隧道 - 入口',
      status: 'normal',
      level: 85,
      last_check: '2026-01-20 10:00:00'
    },
    {
      key: '4',
      name: '低位水池液位传感器#001',
      type: 'water_tank_low',
      location: '勤丰特长隧道 - 出口',
      status: 'alarm',
      level: 15,
      last_check: '2026-01-20 10:00:00'
    }
  ])

  const columns = [
    {
      title: '设备编号',
      dataIndex: 'key',
      width: 80
    },
    {
      title: '设备名称',
      dataIndex: 'name'
    },
    {
      title: '设备类型',
      dataIndex: 'type',
      render: (type) => {
        const typeMap = {
          fire_hydrant: '消防栓',
          pipe_pressure: '管道压力',
          water_tank_high: '高位水池',
          water_tank_low: '低位水池'
        }
        return typeMap[type] || type
      }
    },
    {
      title: '安装位置',
      dataIndex: 'location'
    },
    {
      title: '实时数据',
      key: 'realtime_data',
      render: (_, record) => {
        if (record.pressure) {
          return `${record.pressure} MPa`
        }
        if (record.level) {
          return `${record.level}%`
        }
        return '-'
      }
    },
    {
      title: '状态',
      dataIndex: 'status',
      render: (status) => {
        const statusMap = {
          normal: { color: 'green', text: '正常' },
          warning: { color: 'orange', text: '预警' },
          alarm: { color: 'red', text: '告警' },
          offline: { color: 'gray', text: '离线' }
        }
        const config = statusMap[status] || { color: 'default', text: status }
        return <Tag color={config.color}>{config.text}</Tag>
      }
    },
    {
      title: '最后检测时间',
      dataIndex: 'last_check',
      width: 180
    }
  ]

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Row gutter={16} style={{ marginBottom: 16 }}>
        <Col span={6}>
          <Card>
            <Statistic
              title="设备总数"
              value={equipmentData.length}
              prefix={<GaugeOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="正常运行"
              value={equipmentData.filter(e => e.status === 'normal').length}
              prefix={<GaugeOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="预警设备"
              value={equipmentData.filter(e => e.status === 'warning').length}
              prefix={<DropletOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Card>
        </Col>
        <Col span={6}>
          <Card>
            <Statistic
              title="告警设备"
              value={equipmentData.filter(e => e.status === 'alarm').length}
              prefix={<FireOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="消防设备实时监控">
        <Table
          columns={columns}
          dataSource={equipmentData}
          pagination={false}
          scroll={{ x: 1200 }}
        />
      </Card>
    </div>
  )
}

export default EquipmentMonitor
