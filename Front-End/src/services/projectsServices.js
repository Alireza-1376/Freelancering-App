import http from "./httpService"

export const getOwnerProjects = () => {
    return http.get("/project/owner-projects").then(data => data.data)
}

export const getProjects = (qs) => {
    return http.get(`/project/list${qs}`).then(data => data.data)
}

export const deleteOwnerProject = (id) => {
    return http.delete(`/project/${id}`).then(data => data.data)
}

export const addProject = (data) => {
    return http.post("/project/add", data).then(data => data.data)
}

export const editProject = ({ id, data }) => {
    return http.patch(`/project/update/${id}`, data).then(data => data.data)
}

export const toggleStatus = ({ id, data }) => {
    return http.patch(`/project/${id}`, data).then(data => data.data)
}

export const getSingleProject = (id) => {
    return http.get(`/project/${id}`).then(data => data.data)
}