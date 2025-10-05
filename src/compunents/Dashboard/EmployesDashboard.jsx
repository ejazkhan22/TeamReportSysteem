import React from 'react'
import Header from '../Header/Header'
import TaskListNumber from '../TaskListsNumber/TaskListNumber'
import Tasklist from '../TaskList/Tasklist'

const EmployesDashboard = (props) => {
  return (
  <>
 <div className='p-10 bg-[#1C1C1C] h-screen'>

    <Header changeuser={props.changeuser} data={props.data}/>
    <TaskListNumber data={props.data}/>
    <Tasklist data={props.data}/>
 </div>
  
  
  </>
  )
}

export default EmployesDashboard