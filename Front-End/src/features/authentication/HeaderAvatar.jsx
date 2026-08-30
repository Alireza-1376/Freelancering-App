function HeaderAvatar({user}) {
    return (
        <div className="flex items-center gap-2 dark:bg-secondary-700">
            <img src="/user.jpg" alt="user" className="w-8 h-8 object-cover object-center rounded-full" />
            <p>{user?.name}</p>
        </div>
    )
}

export default HeaderAvatar;