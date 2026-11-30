
import React from 'react'
import { useState, useEffect } from 'react'
import { getUserBooksAPI, removeBooksAPI } from '../../services/allApi'

function SellBookStatus() {
  const [uploadBooks, setUploadBooks] = useState([])

  const getUserUploadBooks = async () => {
    const result = await getUserBooksAPI()
    if (result.status == 200) {
      setUploadBooks(result.data)
    }
  }

  const removeBooks=async(id)=>{
    const result= await removeBooksAPI(id)
    if(result.status==200){
      getUserUploadBooks()
    }
  }

  useEffect(() => {
    getUserUploadBooks()
  }, [])

  console.log(uploadBooks)

  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/* duplicate uploaded book */}

        {uploadBooks.length > 0 ? uploadBooks.map(book => (
          <div className='p-3 rounded mt-4 bg-gray-100' key={book._id}>
            <div className='md:grid items-center grid-cols-[3fr_1fr]'>
              <div className='px-4'>

                <h1 className='text-2xl'>{book.title}</h1>
                <h2 className='text-xl'>{book.author}</h2>
                <h3 className='text-lg text-blue-500'>{book.price}</h3>

                <p className='text-justify mt-5'>
                  <span className='font-semibold'>{book.abstract}</span>:
                </p>

                {/* status image */}
                <div className='flex mt-3'>
                  { book.status=="pending"?
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSR4W3MlT_LDuUlmyID4Yu3ZdAs-SMJ-ECCiJR1iEOQpA&s=10" alt="pending" width={'120'} height={'120'} />
                  :
                  book.status=="approved"?
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS7OfCmDp9lGKSkFyu3NE5lCEIJoCDN12406TKZuTDEFA&s=10" alt="approved" width={'120'} height={'120'} />
                  :
                  <img src="https://png.pngtree.com/png-vector/20250801/ourmid/pngtree-distressed-red-sold-out-stamp-with-stars-png-image_16958308.webp" alt="sold" width={'120'} height={'120'} />
                  }
                </div>

              </div>

              <div className='px-4 mt-4 md:mt-0'>
                <img src={book.imageURL} alt="" className='w-full' />

                <div className='mt-4 flex justify-end'>
                  <button className='bg-red-600 text-white p-2 rounded' onClick={()=>removeBooks(book._id)}>
                    Delete
                  </button>
                </div>
              </div>

            </div>
          </div>
        )) : <p>no books uploaded</p>}

      </div>
    </>
  )
}

export default SellBookStatus
