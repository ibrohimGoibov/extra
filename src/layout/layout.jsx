import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Layout = () => {
  return (
    <div>
        <ul>
            <li><Link to={'/redux'}>Redux</Link></li>
            <li><Link to={'/jotai'}>Jotai</Link></li>
            <li><Link to={'/zustand'}>Zustand</Link></li>
        </ul>
        <Outlet />
    </div>
  )
}

export default Layout