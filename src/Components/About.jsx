import portfolio4 from '../assets/portfolio4.png';
import { FaArrowRight } from "react-icons/fa";

const About = () => {
    return (
        <div id='About' className="text-white md:flex md:flex-wrap md:justify-center overflow-hidden items-center mx-0 md:mx-20 bg-gray-900
    bg-opacity-30 rounded-lg p-12">
            <div>
                <h2 className="text-2xl md:text-4xl font-bold">About</h2>
                <div className="md:flex flex-wrap flex-col md:flex-row items-center">
                    <img className='md:h-80' src={portfolio4} alt="" />
                    <div className='flex py-4'>
                        <FaArrowRight size={30} className='mt-1' />
                        <span className='w-96'>
                            <h1 className='text-xl md:text-2xl font-semibold leading-normal ml-1'>Frontend Developer</h1>
                            <p className='text-sm md:text-md leading-tight'>A front-end developer creates the user-facing part of websites and applications by using languages like HTML, CSS, and JavaScript to build interactive and visually appealing interfaces that users can see and interact with.</p>
                        </span>

                    </div>

                </div>
            </div>

        </div>
    )
}

export default About;
