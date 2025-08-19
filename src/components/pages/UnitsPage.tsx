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
  Transfer
} from 'antd'
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { Unit, CreateUnitData, UpdateUnitData, Project, Feature } from '@/types/database'
import { supabase } from '@/lib/supabase'

const { Option } = Select

interface TransferItem {
  key: string
  title: string
  description?: string
}

export default function UnitsPage() {
  const [units, setUnits] = useState<Unit[]>([])
  const [projects, setProjects] = useState<{project_id: number, name: string}[]>([])
  const [features, setFeatures] = useState<Feature[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingUnit, setEditingUnit] = useState<Unit | null>(null)
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([])
  const [form] = Form.useForm()

  useEffect(() => {
    fetchUnits()
    fetchProjects()
    fetchFeatures()
  }, [])

  const fetchUnits = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('units')
        .select(`
          *,
          projects (name),
          unit_features_junction (
            features (*)
          )
        `)
        .order('unit_id', { ascending: false })

      if (error) throw error
      setUnits(data || [])
    } catch (error) {
      message.error('Failed to fetch units')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchProjects = async () => {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('project_id, name')
        .order('name')

      if (error) throw error
      setProjects(data || [])
    } catch (error) {
      console.error('Error fetching projects:', error)
    }
  }

  const fetchFeatures = async () => {
    try {
      const { data, error } = await supabase
        .from('features')
        .select('*')
        .order('feature_name')

      if (error) throw error
      setFeatures(data || [])
    } catch (error) {
      console.error('Error fetching features:', error)
    }
  }

  const fetchUnitFeatures = async (unitId: number) => {
    try {
      const { data, error } = await supabase
        .from('unit_features_junction')
        .select('feature_id')
        .eq('unit_id', unitId)

      if (error) throw error
      return data?.map(item => item.feature_id.toString()) || []
    } catch (error) {
      console.error('Error fetching unit features:', error)
      return []
    }
  }

  const handleCreate = () => {
    setEditingUnit(null)
    setSelectedFeatures([])
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = async (unit: Unit) => {
    setEditingUnit(unit)
    form.setFieldsValue(unit)
    const unitFeatures = await fetchUnitFeatures(unit.unit_id)
    setSelectedFeatures(unitFeatures)
    setModalVisible(true)
  }

  const handleDelete = async (unitId: number) => {
    try {
      const { error } = await supabase
        .from('units')
        .delete()
        .eq('unit_id', unitId)

      if (error) throw error
      message.success('Unit deleted successfully')
      fetchUnits()
    } catch (error) {
      message.error('Failed to delete unit')
      console.error('Error:', error)
    }
  }

  const handleSubmit = async (values: CreateUnitData | UpdateUnitData) => {
    try {
      let unitId: number

      if (editingUnit) {
        const { error } = await supabase
          .from('units')
          .update(values)
          .eq('unit_id', editingUnit.unit_id)

        if (error) throw error
        unitId = editingUnit.unit_id
        message.success('Unit updated successfully')
      } else {
        const { data, error } = await supabase
          .from('units')
          .insert([values])
          .select('unit_id')
          .single()

        if (error) throw error
        unitId = data.unit_id
        message.success('Unit created successfully')
      }

      // Update unit features
      await updateUnitFeatures(unitId, selectedFeatures)

      setModalVisible(false)
      fetchUnits()
    } catch (error) {
      message.error(`Failed to ${editingUnit ? 'update' : 'create'} unit`)
      console.error('Error:', error)
    }
  }

  const updateUnitFeatures = async (unitId: number, featureIds: string[]) => {
    try {
      // Delete existing features
      await supabase
        .from('unit_features_junction')
        .delete()
        .eq('unit_id', unitId)

      // Insert new features
      if (featureIds.length > 0) {
        const insertData = featureIds.map(featureId => ({
          unit_id: unitId,
          feature_id: parseInt(featureId)
        }))

        const { error } = await supabase
          .from('unit_features_junction')
          .insert(insertData)

        if (error) throw error
      }
    } catch (error) {
      console.error('Error updating unit features:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available': return 'green'
      case 'Sold': return 'red'
      case 'Reserved': return 'orange'
      default: return 'default'
    }
  }

  const columns: ColumnsType<Unit> = [
    {
      title: 'Unit Name',
      dataIndex: 'unit_name',
      key: 'unit_name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Project',
      dataIndex: ['projects', 'name'],
      key: 'project_name',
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
      title: 'Floor',
      dataIndex: 'floor',
      key: 'floor',
    },
    {
      title: 'Area (sqm)',
      dataIndex: 'area_sqm',
      key: 'area_sqm',
    },
    {
      title: 'Bedrooms',
      dataIndex: 'bedrooms',
      key: 'bedrooms',
    },
    {
      title: 'Bathrooms',
      dataIndex: 'bathrooms',
      key: 'bathrooms',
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
            title="Are you sure you want to delete this unit?"
            onConfirm={() => handleDelete(record.unit_id)}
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

  const transferDataSource: TransferItem[] = features.map(feature => ({
    key: feature.feature_id.toString(),
    title: feature.feature_name,
  }))

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <h1 style={{ fontSize: '24px', margin: 0 }}>Units</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Add Unit
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={units}
        rowKey="unit_id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingUnit ? 'Edit Unit' : 'Create Unit'}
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
            name="project_id"
            label="Project"
            rules={[{ required: true, message: 'Please select a project' }]}
          >
            <Select placeholder="Select project">
              {projects.map(project => (
                <Option key={project.project_id} value={project.project_id}>
                  {project.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            name="unit_name"
            label="Unit Name"
            rules={[{ required: true, message: 'Please enter unit name' }]}
          >
            <Input placeholder="e.g., شقة 01" />
          </Form.Item>

          <Form.Item
            name="status"
            label="Status"
            rules={[{ required: true, message: 'Please select status' }]}
          >
            <Select placeholder="Select status">
              <Option value="Available">Available</Option>
              <Option value="Sold">Sold</Option>
              <Option value="Reserved">Reserved</Option>
            </Select>
          </Form.Item>

          <Form.Item
            name="floor"
            label="Floor"
          >
            <Input placeholder="e.g., الدور الارضي" />
          </Form.Item>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
            <Form.Item
              name="area_sqm"
              label="Area (sqm)"
            >
              <InputNumber min={0} step={0.01} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="bedrooms"
              label="Bedrooms"
            >
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>

            <Form.Item
              name="bathrooms"
              label="Bathrooms"
            >
              <InputNumber min={0} style={{ width: '100%' }} />
            </Form.Item>
          </div>

          <Form.Item
            name="floor_plan_pdf_url"
            label="Floor Plan PDF URL"
          >
            <Input placeholder="Enter PDF URL" />
          </Form.Item>

          <Form.Item label="Features">
            <Transfer
              dataSource={transferDataSource}
              targetKeys={selectedFeatures}
              onChange={(targetKeys) => setSelectedFeatures(targetKeys as string[])}
              render={item => item.title}
              listStyle={{
                width: 300,
                height: 300,
              }}
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingUnit ? 'Update' : 'Create'} Unit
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
