import SidebarHeader from "./Sidebarheader"
import NavLinks from "./NavLinks"
import MemberProfile from "./MemberProfile"

const Sidebar = () => {
    return (
        <div className="w-80 px-4 py-12 bg-base-300 min-h-screen flex flex-col">
             {/* First Row  */}
             <SidebarHeader />
             {/* Second Row  */}
             <NavLinks />
             {/* Third Row  */}
             <MemberProfile />
        </div>
    )
}

export default Sidebar