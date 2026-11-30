import React, { useState, useEffect } from 'react'
import Header from '../Components/Header'
import { FaBars } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { bookspageAPI } from '../../services/allApi'
import { searchContext } from '../../contextAPI/contextShare'
import { useContext } from 'react'

function Books() {
  const [token, setToken] = useState("")
  const [allBooks, setallBooks] = useState([])
  const [toggle, setToggle] = useState(false)
  const [categorylist, setCategoryList] = useState([])
  const [dummyAllbooks, setDummyAllbooks] = useState([])
  const { searchkey ,setSearchKey } = useContext(searchContext)

  useEffect(() => {
    if (sessionStorage.getItem("token")) {
      const userToken = sessionStorage.getItem("token")
      setToken(userToken)
      getBooks()
    }
  }, [searchkey])

  const getBooks = async () => {
    const result = await bookspageAPI(searchkey)
    console.log(result)

    if (result.status == 200) {
      setallBooks(result.data)
      setDummyAllbooks(result.data)
      const temporaryCategoryList = result.data.map(item => item.category)
      //console.log(temporaryCategoryList)
       setCategoryList([...new Set(temporaryCategoryList)])
    }
  }

  const filterCategory = (category) => {
    if (category != 'all') {
      setallBooks(dummyAllbooks?.filter(item => item.category == category))
    } else {
      getBooks()
    }
  }

  return (
    <>
      <Header />

      {token ? <div>

        {/* Heading and Search */}
        <div className="flex flex-col justify-center items-center my-5">
          <h1 className="text-3xl font-bold my-5">All Books</h1>

          <div className="flex my-5">
            <input  value={searchkey}  onChange={(e)=>setSearchKey(e.target.value)} type="text" className="p-2 border border-gray-200 w-72 md:w-100" placeholder="Search By Book Title"/>

            <button className="p-2 bg-blue-800 text-white">
              Search
            </button>
          </div>
        </div>

        {/* Filter and Book Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-5 p-5 md:px-40 mb-10">

          {/* Filter */}
          <div className="col-span-1">
            <div className="flex justify-between">
              <h1 className="text-2xl font-bold">Filter</h1>
              <button onClick={() => setToggle(!toggle)} className="font-bold text-2xl md:hidden">
                <FaBars />
              </button>
            </div>

            {/* Filter Category */}
            <div className={toggle ? 'block' : 'hidden md:block'}>
              <div className="mt-3">

                <input   onChange={() => filterCategory('all')}
 type="radio" name="filter" id="no-filter" />
                <label className="ms-3" htmlFor="no-filter">
                  All
                </label>
              </div>

              { categorylist.map(category => (
                <div key={category} className="mt-3">
                  <input onClick={()=>filterCategory(category)} type="radio" name="filter" id="category" />
                  <label className="ms-3" htmlFor={category}>
                    {category}
                  </label>
                </div>
              ))
              }
            </div>
          </div>

          {/* Book Cards */}
          <div className="col-span-1 md:col-span-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-5 md:mt-0">

              {/* duplicate according to books */}

              {allBooks.length > 0 ? allBooks.map(books => (
                <div className="shadow rounded p-3" key={books._id}>
                  <img
                    className="w-full h-72 object-contain"
                    src={books.imageURL}
                    alt="book"
                  />

                  <div className="flex flex-col justify-center items-center mt-4">
                    <h2 className="text-blue-700 font-bold text-xl">
                      {books.author}
                    </h2>

                    <h3 className="text-lg">{books.title}</h3>

                    <Link
                      to={`/book/${books._id}`}
                      className="bg-blue-800 p-2 text-white mt-2 rounded"
                    >
                      View Book
                    </Link>
                  </div>
                </div>
              ))
                : <p>Nothing to display...</p>
              }

            </div>
          </div>
        </div>
      </div>

        :
        <div className="w-full h-screen flex justify-center items-center flex-col">
          <img className='w-50' src="https://cdn.pixabay.com/animation/2023/06/13/15/12/15-12-30-710_512.gif" alt="login icon" />
          <p className="text-lg font-bold my-15">
            Please <Link to={'/login'} className='text-blue-600 underline'>Login</Link> To Explore More...
          </p>
        </div>

      }
    </>
  )
}

export default Books
