import http from "./httpService";

export default function changeProposalStatus({ id, data }) {
    return http.patch(`/proposal/${id}`, data).then(data => data.data)
}

export function getProposals() {
    return http.get("/proposal/list").then(data => data.data)
}