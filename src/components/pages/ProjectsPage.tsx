'use client'

import { useState, useEffect } from 'react'
import { 
  Table, 
  Button, 
  Modal, 
  Form, 
  Input, 
  Select, 
  InputNumber, 
  message,
  Space,
  Popconfirm,
  Tag,
  Upload
} from 'antd'
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined,
  UploadOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { Project, CreateProjectData, UpdateProjectData } from '@/types/database'
import { supabase } from '@/lib/supabase'

const { TextArea } = Input
const { Option } = Select

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      message.error('Failed to fetch projects')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingProject(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = (project: Project) => {
    setEditingProject(project)
    form.setFieldsValue(project)
    setModalVisible(true)
  }

  const handleDelete = async (projectId: number) => {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('project_id', projectId)

      if (error) throw error
      message.success('Project deleted successfully')
      fetchProjects()
    } catch (error) {
      message.error('Failed to delete project')
      console.error('Error:', error)
    }
  }

  const handleSubmit = async (values: CreateProjectData | UpdateProjectData) => {
    try {
      if (editingProject) {
        const { error } = await supabase
          .from('projects')
          .update(values)
          .eq('project_id', editingProject.project_id)

        if (error) throw error
        message.success('Project updated successfully')
      } else {
        const { error } = await supabase
          .from('projects')
          .insert([values])

        if (error) throw error
        message.success('Project created successfully')
      }

      setModalVisible(false)
      fetchProjects()
    } catch (error) {
      message.error(`Failed to ${editingProject ? 'update' : 'create'} project`)
      console.error('Error:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Selling': return 'green'
      case 'Sold Out': return 'red'
      case 'Coming Soon': return 'blue'
      default: return 'default'
    }
  }

  const columns: ColumnsType<Project> = [
    {
      title: 'Name',
      dataIndex: 'name',
      key: 'name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: (status) => (
        <Tag color={getStatusColor(status)}>{status}</Tag>
      ),
    },
    {
      title: 'Property Type',
      dataIndex: 'property_type',
      key: 'property_type',
    },
    {
      title: 'Neighborhood',
      dataIndex: 'neighborhood',
      key: 'neighborhood',
    },
    {
      title: 'Buildings',
      dataIndex: 'building_count',
      key: 'building_count',
    },
    {
      title: 'Units',
      dataIndex: 'unit_count',
      key: 'unit_count',
    },
    {
      title: 'Starting Area (sqm)',
      dataIndex: 'starting_area_sqm',
      key: 'starting_area_sqm',
    },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEdit(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this project?"
            onConfirm={() => handleDelete(record.project_id)}
            okText="Yes"
            cancelText="No"
          >
            <Button
              type="primary"
              danger
              size="small"
              icon={<DeleteOutlined />}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: '24px', margin: 0 }}>Projects</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Add Project
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={projects}
        rowKey="project_id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingProject ? 'Edit Project' : 'Create Project'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={800}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="name"
            label="Project Name"
            rules={[{ required: true, message: 'Please enter project name' }]}
          >
            <Input placeholder="Enter project name" />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select placeholder="Select status">
              <Option value="Selling">Selling</Option>
              <Option value="Sold Out">Sold Out</Option>
              <Option value="Coming Soon">Coming Soon</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="property_type"
            label="Property Type"
          >
            <Input placeholder="e.g., شقق سكنية" />
          </Form.Item>

          <Form.Item
            name="neighborhood"
            label="Neighborhood"
          >
            <Input placeholder="e.g., حي النرجس" />
          </Form.Item>

          <Form.Item
            name="card_image_url"
            label="Card Image URL"
          >
            <Input placeholder="Enter image URL" />
          </Form.Item>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <Form.Item
              name="building_count"
              label="Building Count"
            >
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="unit_count"
              label="Unit Count"
            >
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="starting_area_sqm"
              label="Starting Area (sqm)"
            >
              <InputNumber min={0} step={0.01} style={{ width: '100%' }} />
            </Form.Item>
          </div>

          <Form.Item
            name="summary"
            label="Project Summary"
          >
            <TextArea rows={4} placeholder="Enter project description" />
          </Form.Item>

          <Form.Item
            name="location_address"
            label="Location Address"
          >
            <Input placeholder="Enter full address" />
          </Form.Item>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Form.Item
              name="location_lat"
              label="Latitude"
            >
              <InputNumber step={0.000001} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="location_lng"
              label="Longitude"
            >
              <InputNumber step={0.000001} style={{ width: '100%' }} />
            </Form.Item>
          </div>

          <Form.Item
            name="project_file_url"
            label="Project File URL"
          >
            <Input placeholder="PDF download link" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingProject ? 'Update' : 'Create'} Project
              </Button>
              <Button onClick={() => setModalVisible(false)}>
                Cancel
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}
