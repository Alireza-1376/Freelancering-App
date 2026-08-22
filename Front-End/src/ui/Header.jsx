import useUser from "../features/authentication/useUser"

function Header() {
    const response = useUser()
    console.log(response.data)
    return (
        <div className="bg-red-100">App header</div>
    )
}

export default Header ;