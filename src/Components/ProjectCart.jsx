

const ProjectCart = ({title,main,img}) => {
  return (
    <div className='p-3 md:p-6 flex flex-col w-80 bg-slate-950 shadow-xl
     shadow-slate-700 rounded-2xl'>
        <img src={img}  className='p-4' alt="" />
        <h3 className="text-white px-4 text-xl md:text-2xl font-bold leading-normal">{title}</h3>
        <p className=" text-white py-4 text-sm md:text-lg  px-2 leading-tight">{main}</p>
        <div className="mt-2 p-2 md:p-4 flex gap-2 md:gap-4">
            <button className="text-white py-2 px-3 md:mt-10 text-sm md:text-lg bg-gray-900 hover:opacity-80
            md:py-2 md:px-4 font-semibold rounded-3xl ">Demo</button>
            <button className="text-white py-2 px-3 md:mt-10 text-sm md:text-lg bg-gray-900 hover:opacity-80
            md:py-2 md:px-4 font-semibold rounded-3xl ">Source Code</button>

        </div>
      
    </div>
  )
}

export default ProjectCart;
