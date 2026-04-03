import ProjectCart from "./ProjectCart";
import porfolio6 from '../assets/porfolio6.png'
import portfolio5 from '../assets/portfolio5.jpg'



const Projects = () => {
  return (
    <div id="Projects" className="p-10 md:p-24">
        <h1 className="text-2xl md:text-4xl font-bold text-white">Projects</h1>
        <div className="flex flex-wrap py-12 px-8 gap-5">
          <ProjectCart img={portfolio5} title="Ecommerce Store" main="Create eommerce-store by using Html Css and Js." />
          <ProjectCart img={porfolio6} title="Netflix Clone" main="Create netflix by using react and Tailwind Css." />
          <ProjectCart img={portfolio5} title="Ecommerce Store" main="Create eommerce-store by using react and Tailwind Css." />

        </div>
      
    </div>
  )
}

export default Projects;
