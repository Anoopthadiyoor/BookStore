import React,{useContext} from 'react'
import { FaPowerOff } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom';
import { routeGuardContext } from '../../contextAPI/RouteGuard';

function AdminHeader() {
  const { role, setRole, authorisedUser, setauthorisedUser } = useContext(routeGuardContext)
  const navigate = useNavigate();
  const Logout = () => {
    sessionStorage.clear()
    setauthorisedUser(false)
    navigate('/')
  }

  return (
    <div>

      {/*header top  */}
      <div className='flex justify-between items-center p-3 md:px-20'>

        {/*logo  */}
        <div className='flex items-center'>
          <img width={'50px'} height={'50px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOUrml2qoLNVREPL1lCEDOIVlxBb4DPAcLqpjqJy9c0w&s=10" alt="logo" />
          <h1 className='text-2xl font-bold ms-2 md:hidden'>BookStore</h1>
        </div>


        {/* logout */}
        <button onClick={Logout} className='flex items-center  text-gary-600 px-3 py-2  bg-black text-white rounded border border-black text-sm '>
          <FaPowerOff className='ms-2' />
          Logout
        </button>
      </div>

      {/*header marquee */}
      <div className='w-full p-3 bg-black text-white'>
        <marquee > Welcome Admin,your all  set to manage and moniter the system .let's get into work!!</marquee>
      </div>


    </div>
  )
}

export default AdminHeader