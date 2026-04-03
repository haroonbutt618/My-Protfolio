import { MdOutlineEmail } from "react-icons/md";
import { FaLinkedin } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
const Footer = () => {
  return (
    <div id="Contact" className="flex justify-around items-center h-52 text-white p-10
     md:p-12 bg-gray-900" >
      <div>
        <h1 className="text-2xl md:text-6xl font-bold ">Contact</h1>
        <h3 className="text-sm md:text-xl font-normal md:text-center">Feel free to reach out!</h3>
      </div>
      <ul className="text-sm md:text-lg">
        <li className="flex gap-1 items-center">
          <MdOutlineEmail size={20} />
          haroonbutt6578@gmail.com
        </li>
        <li className="flex gap-1 items-center">
          <FaLinkedin size={20} />
          @HaroonZahid
        </li>
        <li  className="flex gap-1 items-center">
          <FaGithub size={20} />
          haroonzahid.git.com
        </li>
      </ul>
      
    </div>
  )
}

export default Footer;
