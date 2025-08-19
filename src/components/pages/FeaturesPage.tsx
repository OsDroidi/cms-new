'use client'

import { useState, useEffect } from 'react'
import { 
  Table, 
  Button, 
  Modal, 
  Form, 
  Input, 
  message,
  Space,
  Popconfirm
} from 'antd'
import { 
  PlusOutlined, 
  EditOutlined, 
  DeleteOutlined
} from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import { Feature, CreateFeatureData, UpdateFeatureData } from '@/types/database'
import { supabase } from '@/lib/supabase'

export default function FeaturesPage() {
  const [features, setFeatures] = useState<Feature[]>([])
  const [loading, setLoading] = useState(false)
  const [modalVisible, setModalVisible] = useState(false)
  const [editingFeature, setEditingFeature] = useState<Feature | null>(null)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchFeatures()
  }, [])

  const fetchFeatures = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('features')
        .select('*')
        .order('feature_name')

      if (error) throw error
      setFeatures(data || [])
    } catch (error) {
      message.error('Failed to fetch features')
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = () => {
    setEditingFeature(null)
    form.resetFields()
    setModalVisible(true)
  }

  const handleEdit = (feature: Feature) => {
    setEditingFeature(feature)
    form.setFieldsValue(feature)
    setModalVisible(true)
  }

  const handleDelete = async (featureId: number) => {
    try {
      const { error } = await supabase
        .from('features')
        .delete()
        .eq('feature_id', featureId)

      if (error) throw error
      message.success('Feature deleted successfully')
      fetchFeatures()
    } catch (error) {
      message.error('Failed to delete feature')
      console.error('Error:', error)
    }
  }

  const handleSubmit = async (values: CreateFeatureData | UpdateFeatureData) => {
    try {
      if (editingFeature) {
        const { error } = await supabase
          .from('features')
          .update(values)
          .eq('feature_id', editingFeature.feature_id)

        if (error) throw error
        message.success('Feature updated successfully')
      } else {
        const { error } = await supabase
          .from('features')
          .insert([values])

        if (error) throw error
        message.success('Feature created successfully')
      }

      setModalVisible(false)
      fetchFeatures()
    } catch (error) {
      message.error(`Failed to ${editingFeature ? 'update' : 'create'} feature`)
      console.error('Error:', error)
    }
  }

  const columns: ColumnsType<Feature> = [
    {
      title: 'Feature ID',
      dataIndex: 'feature_id',
      key: 'feature_id',
      width: 100,
    },
    {
      title: 'Feature Name',
      dataIndex: 'feature_name',
      key: 'feature_name',
      render: (text) => <strong>{text}</strong>,
    },
    {
      title: 'Actions',
      key: 'actions',
      width: 200,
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
            title="Are you sure you want to delete this feature?"
            description="This will also remove the feature from all units that have it."
            onConfirm={() => handleDelete(record.feature_id)}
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
        <h1 style={{ fontSize: '24px', margin: 0 }}>Features</h1>
        <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>
          Add Feature
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={features}
        rowKey="feature_id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />

      <Modal
        title={editingFeature ? 'Edit Feature' : 'Create Feature'}
        open={modalVisible}
        onCancel={() => setModalVisible(false)}
        footer={null}
        width={500}
      >
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
        >
          <Form.Item
            name="feature_name"
            label="Feature Name"
            rules={[
              { required: true, message: 'Please enter feature name' },
              { max: 255, message: 'Feature name cannot exceed 255 characters' }
            ]}
          >
            <Input placeholder="e.g., موقف, غرفة خادمة, مدخل خاص" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                {editingFeature ? 'Update' : 'Create'} Feature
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
