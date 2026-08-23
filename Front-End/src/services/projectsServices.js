import http from "./httpService"

export const getOwnerProjects = async () => {
    return await http.get("/project/owner-projects").then(data => data.data)
}