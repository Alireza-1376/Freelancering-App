import http from "./httpService";

export default function changeProposalStatus({ id, data }) {
    return http.patch(`/proposal/${id}`, data).then(data => data.data)
}