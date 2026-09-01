import useProjects from "../../hooks/useProjects"
import Loading from "../../ui/Loading";
import ProjectHeader from "./projects/ProjectHeader"
import ProjectTable from "./projects/ProjectTable"

function FreelancerProjects() {
  const { data, isLoading } = useProjects();
  const { projects } = data ? data.data : []

  return (
    <div className="pt-2 space-y-4">
      <ProjectHeader />
      {isLoading ? <Loading /> : <ProjectTable projects={projects} />}
    </div>
  )
}

export default FreelancerProjects