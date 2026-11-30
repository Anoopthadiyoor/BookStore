
import React, { useEffect, useState } from 'react'
import Header from '../Components/Header'
import { FaBackward, FaEye, FaCamera } from 'react-icons/fa6'
import { Link, useParams } from 'react-router-dom'
import { getSingleBookAPI ,buyBookAPI } from '../../services/allApi'
import axiosInstance from '../../api/axioInstance'
import { loadStripe } from '@stripe/stripe-js';

function View() {
  const [modal, setModal] = useState(false)
  const { id } = useParams()
  const [bookDetails, setBookDetails] = useState({})

  const getBookDetails = async () => {
    const result = await getSingleBookAPI(id)
    console.log(result)

    if (result.status === 200) {
      setBookDetails(result.data)
    }
  }
   const payment = async () => {
      //load stripe
      const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PK);
      
      //api call
      const result= await buyBookAPI(id)
      console.log(result)
      const {checkOut}=result.data
      window.location.href=checkOut
    }

  useEffect(() => {
    getBookDetails()
  }, [id])

  return (
    <>
      <Header />

      <div className='md:m-10 m-5'>

        <div className='border p-5 shadow border-gray-200'>

          <div className='md:grid grid-cols-4 gap-x-10'>

            {/* image */}

            <div className='col-span-1'>
              <img
                className='w-full'
                src={bookDetails.imageURL}
                alt="book"
              />
            </div>

            {/* book details */}

            <div className='col-span-3'>

              <div className='flex justify-between mt-5 md:mt-0'>

                <h3 className='text-2xl font-bold'>
                  {bookDetails.title}
                </h3>

                <button onClick={() => setModal(true)} className='text-gray-400'>
                  <FaEye />
                </button>

              </div>

              <h2 className='text-blue-700 font-bold text-xl my-5'>
                {bookDetails.author}
              </h2>

              <div className='md:grid grid-cols-3 gap-5 my-10'>

                <p className='font-bold'>Publisher : {bookDetails.publisher}</p>

                <p className='font-bold'>Language : {bookDetails.language}</p>

                <p className='font-bold'>No of pages : {bookDetails.pages}</p>

                <p className='font-bold'>Category : {bookDetails.category}</p>

                <p className='font-bold'>ISBN : {bookDetails.isbn}</p>

                <p className='font-bold'>Original Price : ₹{bookDetails.price}</p>

                <p className='font-bold'>Seller : {bookDetails.sellerEmail}</p>

              </div>

              <div className='md:my-10 my-4'>

                <h4 className='font-bold text-lg'>Abstract</h4>

                <p className='my-3 text-gray-600'>
                  {bookDetails.abstract}
                </p>

              </div>

              <div className='flex justify-end'>

                <Link
                  to={'/books'}
                  className='bg-blue-900 text-white p-2 font-black flex items-center'
                >
                  <FaBackward className='me-2' />
                  Back
                </Link>

                <button onClick={payment} className='bg-green-900 text-white p-2 font-black ms-5'>
                  Buy ₹{bookDetails.discountPrice}
                </button>

              </div>

            </div>

          </div>

        </div>
        {modal &&
          <div className='relative z-10 overflow-y-auto' onClick={() => setModal(false)}>
            <div className="bg-gray-500/75 fixed inset-0">
              <div className="flex justify-center items-center min-h-screen">
                <div className="bg-white rounded-2xl md:w-250 w-100">
                  {/* {/ modal title /} */}
                  <div className="bg-black text-white p-3">
                    <h3>Book Images</h3>
                  </div>
                  {/* modal body  */}
                  <div className="relative p-5">
                    <p className="text-blue-500 flex items-center"> <FaCamera className='me-2' /> Camera clicks of the book </p>
                    <div className="md:flex flex-wrap my-4">
                      {/* duplicate image */}
                      {
                        bookDetails?.uploadImages?.length > 0 ?
                          bookDetails?.uploadImages?.map(filename => (
                            <img
                              key={filename}
                              className='md:w-75 w-25 md:me-2 mb-3 md:mt-0'
                              src={`${axiosInstance.defaults.baseURL}uploads/${encodeURIComponent(filename)}`}
                              alt="book"
                            />
                          ))
                          :
                          <div className='my-5 font-semibold'>Images are not available!!!</div>
                      }
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

        }

      </div>

    </>
  )
}

export default View
