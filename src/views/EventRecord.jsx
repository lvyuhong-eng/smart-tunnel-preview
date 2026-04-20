import React, { useState } from 'react'
import { Card, Table, Tag, Space, Button, Input, Select, DatePicker, Form } from 'antd'
import { SearchOutlined, ReloadOutlined, PlusOutlined } from '@ant-design/icons'

const { RangePicker } = DatePicker

const EventRecord = () => {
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
      monitoring_device: '压力传感器#001',
      is_false_alarm: true,
      status: '已闭档'
    }
  ])

  const columns = [
    {
      title: '序号',
      dataIndex: 'key',
      width: 60
    },
    {
      title: '路线名称',
      dataIndex: 'route_name'
    },
    {
      title: '路段名称',
      dataIndex: 'section_name'
    },
    {
      title: '发生时间',
      dataIndex: 'occur_time',
      width: 180
    },
    {
      title: '事件名称',
      dataIndex: 'event_name'
    },
    {
      title: '事件大类',
      dataIndex: 'event_type'
    },
    {
      title: '事件小类',
      dataIndex: 'event_category'
    },
    {
      title: '事件概述',
      dataIndex: 'description',
      ellipsis: true
    },
    {
      title: '监测设备名称',
      dataIndex: 'monitoring_device'
    },
    {
      title: '是否误报',
      dataIndex: 'is_false_alarm',
      render: (val) => (
        <Tag color={val ? 'green' : 'red'}>{val ? '是' : '否'}</Tag>
      )
    },
    {
      title: '事件状态',
      dataIndex: 'status',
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
      <Card style={{ marginBottom: 16 }}>
        <Form layout="inline">
          <Form.Item label="路段">
            <Select placeholder="请选择" style={{ width: 150 }}>
              <Select.Option value="1">昆楚高速</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="事件名称">
            <Input placeholder="请输入" style={{ width: 150 }} />
          </Form.Item>
          <Form.Item label="事件类型">
            <Select placeholder="请选择" style={{ width: 150 }}>
              <Select.Option value="fire">火灾</Select.Option>
              <Select.Option value="blockage">拥堵</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="发生时间">
            <RangePicker />
          </Form.Item>
          <Form.Item label="事件处置人">
            <Input placeholder="请输入" style={{ width: 150 }} />
          </Form.Item>
          <Form.Item label="事件处置方式">
            <Select placeholder="请选择" style={{ width: 150 }}>
              <Select.Option value="1">方式 1</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="事件等级">
            <Select placeholder="请选择" style={{ width: 150 }}>
              <Select.Option value="1">一级</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="是否误报">
            <Select placeholder="请选择" style={{ width: 150 }}>
              <Select.Option value="true">是</Select.Option>
              <Select.Option value="false">否</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item label="事件状态">
            <Select placeholder="请选择" style={{ width: 150 }}>
              <Select.Option value="pending">待处置</Select.Option>
            </Select>
          </Form.Item>
          <Form.Item>
            <Space>
              <Button type="primary" icon={<SearchOutlined />}>
                搜索
              </Button>
              <Button icon={<ReloadOutlined />}>
                重置
              </Button>
            </Space>
          </Form.Item>
        </Form>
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
            showTotal: (total) => `共 ${total} 条数据`
          }}
          scroll={{ x: 1600 }}
        />
      </Card>
    </div>
  )
}

export default EventRecord
