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
    return http.get("/user/profile")
}