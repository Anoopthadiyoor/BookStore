import axios from 'axios'
const axiosInstance=axios.create({
    baseURL:'http://localhost:3000/',
        // baseURL:'https://bookserver-edjd.onrender.com/',
    timeout:10000
})


//Response inteceptors : Handling token by append header
axiosInstance.interceptors.request.use(
    (config)=>{
        const token=sessionStorage.getItem("token")
        if(token){
            config.headers.Authorization=`Bearer ${token}`
        }
        return config
    },
    (error)=>{
        return Promise.reject(error);
    }
)


//resopnse interceptors:handling global /common Errors
axiosInstance.interceptors.response.use(
    (response)=>{
        console.log("Response Recieved");
        return response
        
    },
    (error)=>{
        if(error.response){
            const status=error.response.status
            if(status==401)
            {
                console.log("Unauthorised Access - Invalid Token!!");
                
            }
            else if(status==404)
            {
                console.log("Api not found!!!");
                
            }
            else if(status==500)
            {
                console.log("Server Error!!!");
                
            }
            else if(error.request)
            {
                console.log("Client Error");
                return error.request
                
            }
            else{
                console.log("error  :" +error.message);
                
            }
            return Promise.reject(error);
        }
    }
)
export default axiosInstance