import React from 'react'
import Header from '../Header/Header'
import CreateTaskList from './Other/CreateTaskList'
import AdminAllTAsk from './Other/AdminAllTAsk'
const AdminDashboard = (props) => {
  return (
    <>
    <div className='h-screen w-screen p-10'>
        <Header changeuser={props.changeuser}/>
       <CreateTaskList/>
       <AdminAllTAsk/>
    </div>
    </>
  )
}

export default AdminDashboard
