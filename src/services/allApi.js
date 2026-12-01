import commonApi from "./commonApi";
import baseurl from "./baseurl";



export const addSignup = async(data)=>{

    return await commonApi("POST",`${baseurl}/signup`,data)
}

export const signinApi = async(data)=>{
    return await commonApi("POST",`${baseurl}/signin`,data)
}