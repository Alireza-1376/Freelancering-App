import http from "./httpService";

export const getOtp = (data) => {
    return http.post("/user/get-otp", data)
}

export const checkOtp = (data) => {
    return http.post("/user/check-otp", data)
}

export const completeProfile = (data) => {
    return http.post("/user/complete-profile", data)
}

export const getUser = () => {
    return http.get("/user/profile").then((data) => data.data.data)
}

export const logout = () => {
    return http.post("user/logout").then((data) => data.data)
}

export const getUsers = () => {
    return http.get("/admin/user/list").then((data) => data.data.data)
}

export const changeUsersStatus = ({userId , data}) => {
    return http.patch(`/admin/user/verify/${userId}` , data).then((data)=>data.data)
}