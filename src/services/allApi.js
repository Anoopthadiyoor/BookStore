import apiService from "../api/apiService";

//registerApi: called by auth componen when register buton clicked 


export const registerAPI=async(userData)=>{
    return await apiService("POST",'/register',userData)
}

//loginApi: called by auth component when login buton clicked 
export const loginAPI=async(userData)=>{
    return await apiService("POST",'/login',userData)
}

//googleloginApi: called by auth component when googlelogin buton clicked 


export const googleloginAPI=async(userData)=>{
    return await apiService("POST",'/googlelogin',userData)
}

//updateUserAPI-called by edit component when update button is clicked

export const updateUserAPI=async(userId,userData)=>{
    return await apiService("PUT",`/edit-user/${userId}`,userData)
}


//addbooksapi called by upload book component when upload button clicked

export const addBookAPI=async(bookDetails)=>{
    return await apiService("POST",`/books`,bookDetails)
}

//HomeBooksAPI -called by home componentwhe component is loaded

export const HomeBooksAPI=async()=>{
    return await apiService('GET','/home-books')
}

//bookspageAPi - called by books component when  component loaded
export const bookspageAPI=async(searchKey)=>{
    return await apiService("GET",`/all-books?search=${searchKey}`,{})
}

//getuserBooksAPI - called by bookstatus component when component loaded
export const getUserBooksAPI=async()=>{
 return await apiService("GET", "/user-books", {})
}

//getUserPurchaseBookAPI=called by purchase book component when component loaded
export const getUserPurchaseBookAPI=async()=>{
    return await apiService("GET",'bought-books',{})
}

// removeBooksAPI = called by bookstatus component when delete button clicked

export const removeBooksAPI=async(bookId)=>{
    return await apiService("DELETE",`/books/${bookId}`,{})
}

// getSingleBookAPI

export const getSingleBookAPI = async (id) => {
    return await apiService("GET", `/book/${id}`, {})
}

//updateAdmin Api called by admin component  when update buttn clicked

export const updateAdminAPI=async(adminId,adminData)=>{
    return await apiService("PUT",`/profile/${adminId}`,adminData)
}

//getAllBooksAPI called by admin  resource component when component loaded
export const getAllBooksAPI = async()=>{
    return await apiService("GET",`/books-list`,{})
}

//getAllusersAPI called by admin  resource component when component loaded
export const getAllUsersAPI = async()=>{
    return await apiService("GET",`/users-list`,{})
}

//updateStatusAPI -called by admin resource component whenn aprove button clicked
export const  updateStatusAPI=async (id)=>{
    return await apiService("PUT",`/status/${id}`,{})

}

//buyBookAPI - called by view component when buy button clicked
export const buyBookAPI=async(id)=>{
    return await apiService("PUT",`/books/${id}/buy`,{})
}

//generateBookAPI called by upload book component when title typed

export const generateBookAPI=async(title)=>{
    return await apiService("POST",`/books-ai`,{title})
}