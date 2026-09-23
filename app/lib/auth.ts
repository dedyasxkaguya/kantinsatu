import axios from "axios";

export const logout = async () => {
    try{
        const response = await axios.post<{status:boolean}>('/api/auth/logout')
        const data = response.data
        return data.status
    }catch{
        return false;
    }
}