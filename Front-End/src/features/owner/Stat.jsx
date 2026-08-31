const COLOR = {
    primary : "bg-primary-100 text-primary-700" ,
    green : "bg-green-100 text-green-700",
    red : "bg-red-100 text-red-700"
}

function Stat({title , numebr , Icon , color}) {
    return (
        <div className="flex items-center justify-between bg-secondary-100/30 shadow-md dark:bg-secondary-800 p-4 rounded-lg">
            <div className={`${COLOR[color]} rounded-full p-2`}>
                <Icon className="w-20 h-20" />
            </div>
            <div className="flex flex-col items-center gap-6">
                <p>{title}</p>
                <p className="font-Vazir-Bold text-xl">{numebr}</p>
            </div>
        </div>
    )
}

export default Stat