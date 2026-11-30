import React, { useState } from 'react'
import { FaUser } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { useFormik } from 'formik'
import * as Yup from 'yup'
import { ToastContainer, toast } from 'react-toastify';
import { googleloginAPI, loginAPI, registerAPI } from '../services/allApi'
import { FaEye } from "react-icons/fa";
import { FaEyeSlash } from "react-icons/fa";
import { GoogleLogin } from '@react-oauth/google'
import { jwtDecode } from 'jwt-decode'
import { routeGuardContext } from '../contextAPI/RouteGuard'
import { useContext } from 'react'


function Auth({ insideRegister }) {
  const [togglePassword, setTogglePassword] = useState(false)
const {role, setRole, authorisedUser, setauthorisedUser} = useContext(routeGuardContext)
  const navigate = useNavigate()

  const formik = useFormik({
    initialValues: {
      username: "demo",
      email: "",
      password: ""
    },
    validationSchema: Yup.object({
      username: Yup.string().min(3, "must be atleast 3 characters").required("username required"),
      email: Yup.string().email("Invalid Email").required("Email required"),
      password: Yup.string().required("password required")
    }),
    onSubmit: (values, { resetForm }) => {
      console.log(values);
      if (insideRegister) {
        console.log("register api call")
        handleRegister(values)
      }
      else {
        console.log("Login api call")
        handleLogin(values)
      }
      resetForm()
    }

  })

  const handleRegister = async (userData) => {
    const result = await registerAPI(userData)
    console.log(result)
    if (result.status == 201) {
      toast.success("user registered")
      navigate('/login')
    } else {
      toast.error(result.response)
    }
  }

  const handleLogin = async (userData) => {
    const result = await loginAPI(userData)
    console.log(result)
    if (result.status == 200) {
      toast.success("login successfull")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))
      setTimeout(() => {
        if (result.data.user.role == "admin") {
          navigate('/admin/dashboard')
          setRole("admin")
        } else {
          navigate('/')
          setRole("user")
        }
      }, 2500)
    } else {
      toast.error(result.response)

    }
  }

  const handleGoogleLogin = async (credentialResponse) => {
    console.log('inside google login');
    console.log(credentialResponse);
    const { email, name, picture } = jwtDecode(credentialResponse.credential)
    console.log(email, name, picture);


    //api call

    const result = await googleloginAPI({ email, username: name, password: "googlepassword", picture })
    console.log(result);
    if (result.status == 200) {
      toast.success("login successfull")
      sessionStorage.setItem("token", result.data.token)
      sessionStorage.setItem("user", JSON.stringify(result.data.user))
      if (result.data.user.role == "admin") {
        navigate('/admin/dashboard')
        setRole("admin")

      } else {
        navigate('/')
        setRole("user")

      }
    }





  }




  return (
    <>
      <div className="w-full min-h-screen flex justify-center items-center bg-[url(landing.jpg)] bg-cover bg-center text-white">
        <div className="p-10 bg-black">
          <h1 className='text-center font-bold text-3xl'>BOOK STORE</h1>
          <div style={{ width: '400px' }} className='bg-blacktext-white p-5 flex justify-center items-center flex-col my-5'>
            <div className="border mb-5 flex justify-center items-center" style={{ width: '80px', height: '80px', borderRadius: '50%' }}>
              <FaUser className='text-3xl' />
            </div>

            <h1 className='text-2xl'>{insideRegister ? "Register" : "Login"}</h1>

            <form className='my-5 w-full ' onSubmit={formik.handleSubmit}>

              {/* username */}
              {insideRegister && <>
                <input name='username' value={formik.values.username} onChange={formik.handleChange} type="text" className="bg-white p-2 w-full rounded mt-5 mb-3 text-black " placeholder='Username ' />
                <div className="mb-3 text-xs text-yellow-400">{formik.errors.username}</div>
              </>}

              {/* email */}
              <input name='email' value={formik.values.email} onChange={formik.handleChange} type="text" className="bg-white p-2 w-full rounded mt-5 mb-3 text-black " placeholder='E Mail' />
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.email}</div>


              {/* password */}
              <div className="flex items-center">
                <input name='password' value={formik.values.password} onChange={formik.handleChange} className="bg-white p-2 w-full rounded mt-5 mb-3 text-black " placeholder='Password' type={togglePassword ? "text" : "password"} />

                {togglePassword ? <FaEyeSlash onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '10px', marginLeft: '-30px' }} />

                  :
                  <FaEye onClick={() => setTogglePassword(!togglePassword)} className='text-gray-500 cursor-pointer' style={{ marginTop: '10px', marginLeft: '-30px' }} />

                }
              </div>
              <div className="mb-3 text-xs text-yellow-400">{formik.errors.password}</div>

              {/*Forget password */}
              <div className="flex justify-between mb-5">
                <p className='text-xs text-white-500'>Never share your password with others</p>
                {!insideRegister && <button className='text-xs underline'>Forget password</button>}
              </div>

              {/* login/register button  */}
              <div className="text-center">
                {insideRegister ?
                  <button type='submit' className='bg-green-700 p-2 w-full rounded '>Register</button>
                  :
                  <button type='sumbit' className='bg-green-700 p-2 w-full rounded ' >Login</button>
                }

              </div>



              {/* Google Authentication */}
              {!insideRegister && <div className='my-5 text-center'>
                <p>--------------- or --------------</p>
                <div className='mt-2 flex justify-center items-center w-full'>
                  <GoogleLogin
                    onSuccess={credentialResponse => {
                      handleGoogleLogin(credentialResponse)
                    }}
                    onError={() => {
                      console.log('Login Failed');
                    }}
                  />
                </div>
              </div>}

              {/*  new / already existing user */}

              <div className="my-5 text-center">
                {insideRegister ?
                  <p className='text-blue-500'>Existing user ? <Link to={'/login'} className='underline ms-5'>Login</Link></p>
                  :
                  <p className='text-blue-500'>New User? <Link to={'/register'} className='underline ms-5'>Register</Link></p>
                }
              </div>


            </form>

          </div>
        </div>

        {/* toast */}

        <ToastContainer position="top-right" autoclose={3000} theme="colored" />


      </div>

    </>
  )
}

export default Auth