import React from 'react'
import Layout from './layout/Layout'
import SidebarProvider from './context/SidebarContext'
import SearchProvider from './context/SearchContext'

const App = () => {
  return (

    <SidebarProvider>
      <SearchProvider>
        <Layout />
      </SearchProvider>
    </SidebarProvider>
  )
}

export default App