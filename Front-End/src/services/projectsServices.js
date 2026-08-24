import http from "./httpService"

export const getOwnerProjects = () => {
    return http.get("/project/owner-projects").then(data => data.data)
}

export const deleteOwnerProject = (id) => {
    return http.delete(`/project/${id}`).then(data => data.data)
}