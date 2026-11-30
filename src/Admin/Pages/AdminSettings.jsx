
import React, { useState, useEffect } from 'react'
import AdminHeader from '../Components/AdminHeader'
import Adminsidebar from '../Components/Adminsidebar'
import { FaPen } from 'react-icons/fa'
import { updateAdminAPI } from '../../services/allApi'
import { ToastContainer, toast } from 'react-toastify'
import axiosInstance from '../../api/axioInstance'

function AdminSettings() {

  const [userDetails, setUserDetails] = useState({
    username: "",
    password: "",
    cPassword: "",
    profilePic: "",
    bio: "",
    role: "",
    id: ""
  })

  const [existingPicture, setExistingPicture] = useState("")
  const [preview, setPreview] = useState("")
  const [imgFileType, setImgFileType] = useState(false)
  const [pswdType, setPswdType] = useState(true)

  useEffect(() => {
    if (sessionStorage.getItem("user")) {
      const user = JSON.parse(sessionStorage.getItem("user"))

      setUserDetails({
        ...userDetails,
        username: user.username,
        bio: user.bio,
        role: user.role,
        id: user._id
      })

      setExistingPicture(user.profilePic)
    }
  }, [])

  // password match
  const checkPswdMatch = (data) => {
    setUserDetails(prev => ({ ...prev, cPassword: data }))
    setPswdType(userDetails.password === data)
  }

  // image upload
  const handleImageUpload = (e) => {
    const imgFile = e.target.files[0]

    if (imgFile && imgFile.type.startsWith('image/')) {
      setUserDetails({ ...userDetails, profilePic: imgFile })
      setPreview(URL.createObjectURL(imgFile))
      setImgFileType(true)
    } else {
      setImgFileType(false)
      toast.info("Only image files are accepted")
    }
  }

  // reset form
  const handleResetForm = () => {
    const user = JSON.parse(sessionStorage.getItem("user"))

    setUserDetails({
      username: user.username,
      password: "",
      cPassword: "",
      profilePic: "",
      bio: user.bio || "",
      role: user.role,
      id: user._id
    })

    setExistingPicture(user.profilePic)
    setPreview("")
    setImgFileType(false)
    setPswdType(true)
  }

  // update admin profile
  const handleUpdateProfile = async () => {

    const { username, password, cPassword, profilePic, bio, role, id } = userDetails

    if (!username || !password || !cPassword) {
      toast.info("Please complete missing fields")
    }
    else if (!pswdType) {
      toast.info("Password and confirm password must be same")
    }
    else {
      const reqBody = new FormData()

      for (let key in userDetails) {
        if (key !== "profilePic") {
          reqBody.append(key, userDetails[key])
        } else {
          preview
            ? reqBody.append("profilePic", profilePic)
            : reqBody.append("profilePic", existingPicture)
        }
      }

      const result = await updateAdminAPI(id, reqBody)

      if (result?.status === 200) {
        toast.success("Admin profile updated")

        sessionStorage.clear()

        setTimeout(() => {
          window.location.href = "/login"
        }, 2500)
      }
    }
  }

  return (
    <>
      <AdminHeader />

      <div className="md:grid grid-cols-5 gap-2">

        <div className="col-span-1">
          <Adminsidebar />
        </div>

        <div className="col-span-4 p-10">

          <h1 className='text-3xl font-bold text-center mb-10'>
            Settings
          </h1>

          <div className="md:grid grid-cols-2 items-center">

            <div>
              <h2 className='text-xl mb-5 font-bold'>
                Welcome, Admin 👋
              </h2>

              <p className='text-justify'>
                This is your personal administration space where you can manage your account details and update your profile information securely.
              </p>
            </div>

            <div className='flex justify-center items-center flex-col m-10 bg-blue-100 p-5 rounded'>

              <label htmlFor="userProfile">

                <input
                  onChange={handleImageUpload}
                  type="file"
                  id='userProfile'
                  hidden
                  accept="image/*"
                />

                <img
                  style={{ width: '100px', height: '100px', borderRadius: '50%' }}
                  className="border border-gray-300"
                  src={
                    preview
                      ? preview
                      : existingPicture
                        ? `${axiosInstance.defaults.baseURL}/uploads/${existingPicture}`
                        : "https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-797704_1280.png"
                  }
                  alt="admin"
                />

                <button
                  type="button"
                  className="bg-black text-white px-3 py-2 rounded"
                  style={{ marginLeft: '50px', marginTop: '-15px' }}
                >
                  <FaPen />
                </button>

              </label>

              {!imgFileType &&
                <div className="mt-5 text-yellow-500 text-sm">
                  *Only accept image file
                </div>
              }

              {/* username */}
              <div className="mt-10 mb-3 w-full px-5">
                <input
                  value={userDetails.username}
                  onChange={e => setUserDetails({ ...userDetails, username: e.target.value })}
                  type="text"
                  placeholder="Username"
                  className="w-full border border-gray-300 rounded p-2"
                />
              </div>

              {/* new password */}
              <div className="mb-3 w-full px-5">
                <input
                  value={userDetails.password}
                  onChange={e => setUserDetails({ ...userDetails, password: e.target.value })}
                  type="password"
                  placeholder="New Password"
                  className="w-full border border-gray-300 rounded p-2"
                />
              </div>

              {/* confirm password */}
              <div className="mb-3 w-full px-5">
                <input
                  value={userDetails.cPassword}
                  onChange={e => checkPswdMatch(e.target.value)}
                  type="password"
                  placeholder="Confirm Password"
                  className="w-full border border-gray-300 rounded p-2"
                />
              </div>

              {!pswdType &&
                <div className="mb-3 text-yellow-500 text-sm">
                  Password and confirm password must be same
                </div>
              }

              {/* bio */}
              <div className="mb-3 w-full px-5">
                <input
                  value={userDetails.bio}
                  onChange={e => setUserDetails({ ...userDetails, bio: e.target.value })}
                  type="text"
                  placeholder="Bio"
                  className="w-full border border-gray-300 rounded p-2"
                />
              </div>

              {/* buttons */}
              <div className="flex justify-end w-full px-5 mt-5">

                <button
                  type="button"
                  className="bg-yellow-600 text-white py-2 px-3 rounded"
                  onClick={handleResetForm}
                >
                  RESET
                </button>

                <button
                  type="button"
                  className="bg-green-600 text-white py-2 px-3 rounded ms-5"
                  onClick={handleUpdateProfile}
                >
                  UPDATE
                </button>

              </div>

            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={3000} theme="colored" />

    </>
  )
}

export default AdminSettings
