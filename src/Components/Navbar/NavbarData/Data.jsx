import { FaBlogger } from "react-icons/fa6";
import { FaGhost } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { FcContacts } from "react-icons/fc";
import { FaPodcast } from 'react-icons/fa6'
import { IoHome } from 'react-icons/io5'

const NavbarData = [
    {
        id: 1,
        name: "Home",
        path: "/",
        icon:<IoHome></IoHome>

    },

    {
        id: 2,
        name: "Podcast",
        path: "/Podcast",
        icon:<FaPodcast></FaPodcast>

    },
    {
        id: 3,
        name: "Host",
        path: "/Host",
        icon:<FaGhost></FaGhost>
    },
    {
        id: 4,
        name: "About",
        path: "/About",
        icon:<FcAbout></FcAbout>
    },
    {
        id: 5,
        name: "Blog",
        path: "/Blog",
        icon:<FaBlogger></FaBlogger>
    },
    {
        id: 6,
        name: "contact",
        path: "/contact",
        icon:<FcContacts></FcContacts>
    }
]
export { NavbarData }