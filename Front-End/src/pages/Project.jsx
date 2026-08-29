import ProjectHeader from "../features/project/ProjectHeader";
import ProjectProposals from "../features/project/ProjectProposals";
import useGetProject from "../features/project/useProject";


function Project() {
  const { isLoading, project } = useGetProject()

  return (
    <div className="flex flex-col gap-8">
      <ProjectHeader project={project && project.data.project} />
      <ProjectProposals proposals={project && project.data.project.proposals} />
    </div>
  )
}

export default Project;