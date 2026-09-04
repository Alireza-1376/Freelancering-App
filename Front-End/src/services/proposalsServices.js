import http from "./httpService";

export default function changeProposalStatus({ proposalId, ...data }) {
    return http.patch(`/proposal/${proposalId}`, data).then(data => data.data)
}

export function getProposals() {
    return http.get("/proposal/list").then(data => data.data)
}

export function addProposal(data) {
    return http.post("/proposal/add", data).then(data => data.data)
}