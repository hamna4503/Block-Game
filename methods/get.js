import axios from "axios"
export const getfromURL=async(URL)=>{
        const response=await axios.get(`${import.meta.env.VITE_SERVER_URL}${URL}`)
        return ({success:true,status:response.status,data:response?.data})
}
