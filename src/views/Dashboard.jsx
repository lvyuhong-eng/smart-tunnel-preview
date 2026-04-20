import React, { useState, useEffect } from 'react'
import { Card, Row, Col, Statistic, Table, Tag, Button, Space } from 'antd'
import {
  ExclamationCircleOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  PlusOutlined
} from '@ant-design/icons'
import axios from 'axios'

const Dashboard = () => {
  const [statistics, setStatistics] = useState({
    total_events: 78,
    active_alerts: 5,
    handling_events: 123,
    completed_events: 5,
    closed_events: 5
  })

  const [events, setEvents] = useState([
    {
      key: '1',
      route_name: '昆楚高速',
      section_name: '勤丰特长隧道',
      occur_time: '2026-01-20 10:18:06',
      event_name: 'Y2026001',
      event_type: '火灾',
      event_category: '小型火灾',
      description: '说明说明说明说明说明说明说明说明...',
      monitoring_device: '/',
      is_false_alarm: true,
      status: '已闭档'
    },
    {
      key: '2',
      route_name: '昆楚高速',
      section_name: '勤丰特长隧道',
      occur_time: '2026-01-20 10:18:06',
      event_name: 'Y2026002',
      event_type: '拥堵',
      event_category: '一般拥堵',
      description: '说明说明说明说明说明说明说明说明...',
      monitoring_device: '/',
      is_false_alarm: false,
      status: '待处置'
    },
    {
      key: '3',
      route_name: '昆楚高速',
      section_name: '勤丰特长隧道',
      occur_time: '2026-01-20 10:18:06',
      event_name: 'Y2026003',
      event_type: '拥堵',
      event_category: '严重拥堵',
      description: '说明说明说明说明说明说明说明说明...',
      monitoring_device: '/',
      is_false_alarm: false,
      status: '处置中'
    },
    {
      key: '4',
      route_name: '昆楚高速',
      section_name: '勤丰特长隧道',
      occur_time: '2026-01-20 10:18:06',
      event_name: 'Y2026004',
      event_type: '事故',
      event_category: '一般事故',
      description: '说明说明说明说明说明说明说明说明...',
      monitoring_device: '/',
      is_false_alarm: true,
      status: '已完成'
    }
  ])

  const columns = [
    {
      title: '序号',
      dataIndex: 'key',
      key: 'key',
      width: 60
    },
    {
      title: '路线名称',
      dataIndex: 'route_name',
      key: 'route_name'
    },
    {
      title: '路段名称',
      dataIndex: 'section_name',
      key: 'section_name'
    },
    {
      title: '发生时间',
      dataIndex: 'occur_time',
      key: 'occur_time',
      width: 180
    },
    {
      title: '事件名称',
      dataIndex: 'event_name',
      key: 'event_name'
    },
    {
      title: '事件大类',
      dataIndex: 'event_type',
      key: 'event_type'
    },
    {
      title: '事件小类',
      dataIndex: 'event_category',
      key: 'event_category'
    },
    {
      title: '事件概述',
      dataIndex: 'description',
      key: 'description',
      ellipsis: true
    },
    {
      title: '监测设备名称',
      dataIndex: 'monitoring_device',
      key: 'monitoring_device'
    },
    {
      title: '是否误报',
      dataIndex: 'is_false_alarm',
      key: 'is_false_alarm',
      render: (is_false_alarm) => (
        <Tag color={is_false_alarm ? 'green' : 'red'}>
          {is_false_alarm ? '是' : '否'}
        </Tag>
      )
    },
    {
      title: '事件状态',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colorMap = {
          '已闭档': 'green',
          '待处置': 'orange',
          '处置中': 'blue',
          '已完成': 'success'
        }
        return <Tag color={colorMap[status] || 'default'}>{status}</Tag>
      }
    },
    {
      title: '操作',
      key: 'action',
      render: (_, record) => (
        <Space size="small">
          <Button type="link" size="small">
            {record.status === '待处置' ? '事件处置' : '查看'}
          </Button>
        </Space>
      )
    }
  ]

  return (
    <div style={{ padding: '24px', background: '#f0f2f5', minHeight: '100vh' }}>
      <Card style={{ marginBottom: 24 }}>
        <Row gutter={16}>
          <Col span={4}>
            <Statistic
              title="事件合计"
              value={statistics.total_events}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
          <Col span={4}>
            <Statistic
              title="待处置事件"
              value={statistics.active_alerts}
              prefix={<ExclamationCircleOutlined />}
              valueStyle={{ color: '#ff4d4f' }}
            />
          </Col>
          <Col span={4}>
            <Statistic
              title="待核实事件"
              value={statistics.handling_events}
              prefix={<FileTextOutlined />}
              valueStyle={{ color: '#faad14' }}
            />
          </Col>
          <Col span={4}>
            <Statistic
              title="处置中事件"
              value={statistics.completed_events}
              prefix={<ClockCircleOutlined />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Col>
          <Col span={4}>
            <Statistic
              title="已闭档事件"
              value={statistics.closed_events}
              prefix={<CheckCircleOutlined />}
              valueStyle={{ color: '#52c41a' }}
            />
          </Col>
        </Row>
      </Card>

      <Card
        title={
          <Space>
            <Button type="primary" icon={<PlusOutlined />}>
              添加事件
            </Button>
            <Button>导入</Button>
            <Button>导出</Button>
          </Space>
        }
      >
        <Table
          columns={columns}
          dataSource={events}
          pagination={{
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total) => `共 ${total} 条数据`,
            pageSizeOptions: ['10', '20', '50', '100']
          }}
          scroll={{ x: 1600 }}
        />
      </Card>
    </div>
  )
}

export default Dashboard
