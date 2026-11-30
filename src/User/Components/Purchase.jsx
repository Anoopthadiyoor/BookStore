import React from 'react'
import { getUserPurchaseBookAPI } from '../../services/allApi'
import { useState } from 'react'
import { useEffect } from 'react'

function Purchase() {
  const [purchaseBooks, setPurchaseBooks] = useState([])

  const getPurchasedBooks = async () => {
    const result = await getUserPurchaseBookAPI()
    if (result.status == 200) {
      setPurchaseBooks(result.data)
    }
  }

  useEffect(() => {
    getPurchasedBooks()
  })

  return (
    <>
      <div className='p-10 my-15 shadow rounded'>
        {/*duplicate uploaded book */}

        {purchaseBooks.length > 0 ? purchaseBooks.map(book => (
          <div className='p-3 rounded mt-4 bg-gray-100'>
            <div className='md:grid items-center grid-cols-[3fr_1fr]'>
              <div className='px-4'>

                <h1 className='text-2xl'>{book.title}</h1>
                <h2 className='text-xl'>{book.author}</h2>
                <h3 className='text-lg text-blue-500'> ${book?.discountPrice  }</h3>
                <p className='text-justify mt-5 '><span className='font-semibold'>{book.abstract}</span>:</p>
                {/*status image */}
                <div className='flex mt-3'>
                  <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCEtU8qkYjUazgCOA2zOlfVA7YaKtUumGaAPYpX1zH1Q&s=10" alt="pending" width={'120'} height={'120'} />

                </div>

              </div>
              <div className='px-4 mt-4 md:mt-0'><img src="img" alt="no-image" className='w-full' />


              </div>
            </div>
          </div>

        )) : <p>you havent purchased any books</p>

        }
      </div>

    </>
  )
}

export default Purchase