import ProposalsTable from "../features/freelancer/ProposalsTable"
import useProposals from "../features/proposals/useProposals"
import Loading from "../ui/Loading"

function Proposals() {
    const { data, isLoading } = useProposals()
    const { proposals } = data ? data.data : []

    if (proposals?.length == 0) {
        return <h2 className="text-xl font-Vazir-Bold">درخواست وجود ندارد</h2>
    }
    return (
        <div className="pt-2 space-y-4">
            <div>
                <h2 className="text-xl font-Vazir-Bold">درخواست های شما</h2>
            </div>
            {isLoading ? <Loading /> :
                <div>
                    <ProposalsTable proposals={proposals} />
                </div>
            }
        </div>
    )
}

export default Proposals