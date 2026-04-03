import portfolio from '../assets/portfolio1.png'
import TextChange from './TextChange';
import TextAnimate from './TextChange';
const Home = () => {
  return (
    <div className='text-white flex w-full justify-between items-start p-10 md:p-20'>
        <div className='md:w-2/4 md:pt-10 md:mt-25'>
            <h1 className="text-2xl md:text-4xl flex leading-normal tracking-tighter 
            font-bold mb-2"><TextChange /></h1>
            <p className="text-sm md:text-xl tracking-tight ">I am frontend Developer and learn Html Css JavaScript and React.</p>
            <a href="#Contact"><button className="bg-gray-400 p-2 mt-3 md: mb-10 rounded-2xl text-sm md:text-lg md:py-2 md:px-4 hover:bg-gray-600 font-semibold">Contact Me</button></a>
            </div>
            <img src={portfolio} className='w-2/5' alt="" />
        </div>  
  )
}

export default Home;