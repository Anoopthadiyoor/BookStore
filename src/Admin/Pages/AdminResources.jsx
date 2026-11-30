import React, { useState ,useEffect} from 'react'
import AdminHeader from '../Components/AdminHeader'
import Adminsidebar from '../Components/Adminsidebar'
import { getAllBooksAPI, getAllUsersAPI ,updateStatusAPI} from '../../services/allApi'
import axiosInstance from '../../api/axioInstance'

function AdminResources() {
  const [currentTab, setCurrentTab] = useState(1)
  const [allBooks,setAllBooks]=useState([])
  const [allUsers,setAllUsers]=useState([])

  const getAllBooks= async()=>{
    const result =await getAllBooksAPI()
    if(result.status==200){
      setAllBooks(result.data)
    }
  }

    const getAllUsers= async()=>{
    const result =await getAllUsersAPI()
    if(result.status==200){
      setAllUsers(result.data)
      console.log(result)
    }
  }
  useEffect(()=>{
    if(currentTab==2){
      getAllUsers()
    }else{
      getAllBooks()
    }
  },[currentTab])

  const updateBooks=async(id)=>{
    const result = await updateStatusAPI(id)
    if (result.status==200){
      getAllBooks()
      console.log("Book approved")
    }
  }


  return (
    <>
      <AdminHeader />
      <div className="md:grid grid-cols-5 gap-2" >
        <div className="col-span-1">
          <Adminsidebar />
        </div>
        <div className="col-span-4 min-w-0 p-10">
          <h1 className='text-3xl font-bold text-center mb-10 '>All resources</h1>

          {/* tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg' >
            <p onClick={() => setCurrentTab(1)} className={currentTab == 1 ? 'p-4 border-gray-300 border-l border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Books</p>
            <p onClick={() => setCurrentTab(2)} className={currentTab == 2 ? 'p-4 border-gray-300 border-l border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Users</p>
          </div>

          {/* tab content */}
          {
            currentTab==1&&
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 w-full my-5">
              {/* duplicate according to book */}

              {allBooks.length>0? allBooks.map(book=>(<div key={book._id} className="shadow rounded p-3 m-4 md:my-0">
                <img src={book.imageURL} alt="book" width={'100%'} height={'300px'} />
                <div className="flex flex-col justify-center items-center mt-4">
                  <h2 className='text-blue-700 font-bold text-xl '>{book.author}</h2>
                  <h3 className='text-lg'>{book.title}</h3>
                  <p className='font-bold text-red-500'>{book.discountPrice}</p>
                  {/* approve button /check mark icon */}
                  <button onClick={()=>updateBooks(book._id)} className='bg-green-600 text-white p-2 mt-2 w-full'>Approve</button>
                  <img  width={'50%'} className='mt-2'  src="" alt="" />
                </div>
              </div>))  :<p>NO booksadded yet </p> }
            </div>
          }
          {
            currentTab==2&&
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 w-full my-5">
              {/* duplicate according to users */} 

              {allUsers.length>0 ? allUsers.map(user=>(<div key={user._id} className="rounded bg-gray-200 p-2 m-2 ">
                <p className='text-red-500 font-bold text-md'>ID:{user._id}</p> 
                <div className="flex mt-3 items-center  ">
                  <img width={'80px'} height={'80px'} src={user?.profilePic==""?"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTSkIECpK7y-lgbZbYQbjRgQqj3hLEnrAdIAihjyscU-Q&s=10":user?.profilePic.startsWith("https://lh3.googleusercontent.com/")?user?.profilePic:`${axiosInstance.defaults.baseURL}`} alt="user" style={{borderRadius:'505'}} />
                  <div className="flex flex-col ml-3 w-full">
                    <h4 className='text-blue-400 font-bold text-md'>{user.username}</h4>
                    <p className='text-xs'>{user.email}</p>
                  </div>
                </div>
              </div>)):<p>No users ........</p>
                }
            </div>
          }
        </div>
      </div>

    </>
  )
}

export default AdminResources
