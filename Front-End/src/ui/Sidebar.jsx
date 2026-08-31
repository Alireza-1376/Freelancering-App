function Sidebar({ children }) {
    return (
        <div className="border-l border-secondary-200 dark:border-secondary-500 row-start-1 row-end-3 p-4">
            <ul className="flex flex-col gap-4">
                {children}
            </ul>
        </div>
    )
}

export default Sidebar;