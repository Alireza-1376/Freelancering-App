import useToggleStatus from './useToggleStatus';
import Toggle from '../../ui/Toggle';
import Loading from '../../ui/Loading';

function StatusToggle({ project }) {
    const enabled = project.status == "OPEN" ? true : false;
    const { isTogglePending, toggleMutate } = useToggleStatus();

    function toggleHandler() {
        toggleMutate({ id: project._id, data: { status: project.status == "OPEN" ? "CLOSED" : "OPEN" } })
    }

    return (
        <>
            {
                isTogglePending ? < Loading className="h-full bg-red-200" width={30} height={20}/> :
                    <div className='flex items-center justify-between gap-1 w-18'>
                        <span>{project.status == "OPEN" ? "باز" : " بسته"}</span>
                        <Toggle enabled={enabled} toggleHandler={toggleHandler} />
                    </div>
            }
        </>
    )
}

export default StatusToggle;