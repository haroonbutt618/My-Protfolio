import { FaHtml5 } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { FaJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa";
import { RiTailwindCssFill } from "react-icons/ri";

const Learned = () => {
  return (
    <div id="Learn" className="p-10 md:p-24">
        <h1 className="text-2xl md:text-4xl font-bold text-white">Learns this</h1>
        <div className="flex flex-wrap justify-around items-center">
            <div className="flex flex-wrap gap-8 py-10 md:p-12 md:w-2/5">
            <span className="flex p-3 bg-zinc-950 items-center rounded-2xl">
                <FaHtml5 size={50} color="#E34F26" />
            </span>
            <span className="flex p-3 bg-zinc-950 items-center rounded-2xl">
                <FaCss3Alt size={50} className="fill-sky-600" />
            </span>
            <span className="flex p-3 bg-zinc-950 items-center rounded-2xl">
                <FaJs size={50} color="#f0db4f" />
            </span>
            <span className="flex p-3 bg-zinc-950 items-center rounded-2xl">
                <FaReact size={50} color="#61DBFB" />
            </span>
            <span className="flex p-3 bg-zinc-950 items-center rounded-2xl">
                <RiTailwindCssFill size={50} className="fill-sky-400" />
            </span>

            </div>

        </div>
    </div>
  )
}

export default Learned;
