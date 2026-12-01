
const projects = [
     {
          title: 'Portfolio Website',
          description: 'A personal portfolio built with React and Tailwind CSS.',
          link: '#',
     },
     {
          title: 'Weather App',
          description: 'A weather forecast app using OpenWeatherMap API.',
          link: '#',
     },
     {
          title: 'Blog Platform',
          description: 'A simple blog platform built with Node.js and MongoDB.',
          link: '#',
     }
];
const Projects = () => {
     return (
          <div className="container mx-auto px-6">
               <section id="projects" className="projects-section">
                    <div className="projects-content">
                         <h2 className="projects-title">Projects</h2>
                         <div className="projects-list">
                              {projects.map(project => (
                                   <div key={project.title} className="project-card">
                                        <h3 className="project-name">{project.title}</h3>
                                        <p className="project-desc">{project.description}</p>
                                        <a href={project.link} className="project-view-btn">View</a>
                                   </div>
                              ))}
                         </div>
                    </div>
               </section>
               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {projects.map(project => (
                         <div key={project.title} className="card flex flex-col items-start justify-between p-6">
                              <h3 className="text-xl font-bold mb-2 text-indigo-700 dark:text-indigo-300">{project.title}</h3>
                              <p className="text-gray-700 dark:text-gray-300 mb-4">{project.description}</p>
                              <a href={project.link} className="theme-toggle-btn self-end">View</a>
                         </div>
                    ))}
               </div>
          </div>
     );
};

export default Projects;
