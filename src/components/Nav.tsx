function Nav() {
    return <nav className="sticky top-0 z-50 flex items-center justify-between w-full h-16 bg-white border-b border-[#eee] px-4 py-3">
        <div className="flex items-center justify-center text-lg font-semibold bg-black size-10 rounded-lg">E</div>
        <div>
            <button className="font-medium text-white bg-black rounded-lg">Export CV</button>
        </div>
    </nav>
}

export default Nav;