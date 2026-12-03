import React from 'react'
import { FaDatabase } from 'react-icons/fa'
import { FaGear } from 'react-icons/fa6'
import { FaChartSimple } from 'react-icons/fa6'
import { Link } from 'react-router-dom'
import axiosInstance from '../../api/axioInstance'
import { useState } from 'react'
import { useEffect } from 'react'


function Adminsidebar() {
  const [username, setUsername] = useState("")
  const [dp, setDP] = useState("")

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))
      setDP(user.profilePic)
      setUsername(user.username)
    }
  })

  return (
    <div>

      <div className='bg-blue-100 md:min-h-screen h-fit py-10'>
        {/*image */}
        <div className='flex justify-center items-center'>
          <img width={'40px'} src={dp == '' ? "https://cdn-icons-png.flaticon.com/512/3135/3135715.png" : dp.startsWith("https://lh3.googleusercontent.com/") ? dp : `${axiosInstance.defaults.baseURL}/uploads/${dp}`} alt="profile" style={{ width: '200px', height: "200px", borderRadius: '50%' }} />


        </div>
        {/*name */}
        <h3 className='text-xl font-bold my-5 text-center'>Admin</h3>
        {/*link*/}
        <div className='mt-10 flex flex-col justify-center items-center'>

          <div className='mt-3'>
            <Link to={'/admin/dashboard'} className='flex items-center'><FaChartSimple className='me-2' />Dashboard</Link>
          </div>
          <div className='mt-3'>
            <Link to={'/admin/resource'} className='flex items-center'><FaDatabase className='me-2' />Resource</Link>
          </div>
          <div className='mt-3'>
            <Link to={'/admin/settings'} className='flex items-center'><FaGear className='me-2' />Settings</Link>
          </div>
        </div>
      </div>



    </div>
  )
}

export default Adminsidebar