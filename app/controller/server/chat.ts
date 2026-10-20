import axios from "axios"

export const testChat = async () => {
    try{
        await axios.get<{status:boolean, data:string}>("http://localhost:8080/chat", {withCredentials:true})
        const res = await axios.get<{status:boolean, data:string}>("http://localhost:8080/", {withCredentials:true})
        console.log(res.data.data)
    }catch(e){
        if(e instanceof Error){
            console.log(e.message)
            return false
        }else{
            console.log("Unknown Error")
            return false
        }
    }
}