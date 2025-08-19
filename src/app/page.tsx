'use client'

import { useState } from 'react'
import { Layout, Menu, Button, theme } from 'antd'
import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  HomeOutlined,
  BuildOutlined,
  AppstoreOutlined,
  TagsOutlined,
} from '@ant-design/icons'
import ProjectsPage from '@/components/pages/ProjectsPage'
import UnitsPage from '@/components/pages/UnitsPage'
import FeaturesPage from '@/components/pages/FeaturesPage'

const { Header, Sider, Content } = Layout

export default function HomePage() {
  const [collapsed, setCollapsed] = useState(false)
  const [selectedKey, setSelectedKey] = useState('1')
  const {
    token: { colorBgContainer, borderRadiusLG },
  } = theme.useToken()

  const menuItems = [
    {
      key: '1',
      icon: <HomeOutlined />,
      label: 'Dashboard',
    },
    {
      key: '2',
      icon: <BuildOutlined />,
      label: 'Projects',
    },
    {
      key: '3',
      icon: <AppstoreOutlined />,
      label: 'Units',
    },
    {
      key: '4',
      icon: <TagsOutlined />,
      label: 'Features',
    },
  ]

  const renderContent = () => {
    switch (selectedKey) {
      case '1':
        return (
          <div>
            <h1 style={{ fontSize: '24px', marginBottom: '16px' }}>Dashboard</h1>
            <p>Welcome to the Real Estate CMS Dashboard</p>
          </div>
        )
      case '2':
        return <ProjectsPage />
      case '3':
        return <UnitsPage />
      case '4':
        return <FeaturesPage />
      default:
        return <div>Page not found</div>
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider trigger={null} collapsible collapsed={collapsed}>
        <div style={{ 
          height: 32, 
          margin: 16, 
          background: 'rgba(255, 255, 255, 0.2)',
          borderRadius: 6,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: 'white',
          fontWeight: 'bold'
        }}>
          {collapsed ? 'RE' : 'Real Estate CMS'}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[selectedKey]}
          items={menuItems}
          onClick={({ key }) => setSelectedKey(key)}
        />
      </Sider>
      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }}>
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: '16px',
              width: 64,
              height: 64,
            }}
          />
        </Header>
        <Content
          style={{
            margin: '24px 16px',
            padding: 24,
            minHeight: 280,
            background: colorBgContainer,
            borderRadius: borderRadiusLG,
          }}
        >
          {renderContent()}
        </Content>
      </Layout>
    </Layout>
  )
}
