import Link from "next/link"

const links = [
    {
        href:"/chat",
        label:"chat"
    },
    {
        href:"/tours",
        label:"tours"
    },
    {
        href:"/tours/new-tour",
        label:"new tour"
    },
    {
        href:"/profile",
        label:"profile"
    }
]
const NavLinks = () => {
    return (
        <ul className="menu rounded-box w-full text-base-content flex-1">
            {
                links.map(link => (
                    <li key = {link.href} className=" w-full">
                        <Link href={link.href} className="capitalize text-xl">
                        {link.label}
                        </Link>
                    </li>
                ))
            }
        </ul>
    )
}

export default NavLinks