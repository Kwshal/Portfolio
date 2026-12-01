
const About = () => {
     return (
          <section id="about" className="about-section">
               <div className="about-content">
                    <h2 className="about-title">About Me</h2>
                    <div className="about-flex">
                         <div className="about-img-wrap">
                              <img
                                   src="https://via.placeholder.com/400"
                                   alt="Your Name"
                                   className="about-img"
                              />
                         </div>
                         <div className="about-text">
                              <p className="about-desc">
                                   Hello! I'm a passionate and aspiring full-stack developer with a love for creating beautiful and functional web applications. My journey into tech started with a curiosity for how things work, and it has evolved into a full-fledged passion for building and learning.
                              </p>
                              <p className="about-desc">
                                   My goal is to leverage my skills to build innovative solutions and grow as a developer in a collaborative environment. I'm always eager to learn new technologies and take on challenging projects.
                              </p>
                              <a
                                   href="/path-to-your-cv.pdf"
                                   download
                                   className="about-cv-btn"
                              >
                                   Download CV
                              </a>
                         </div>
                    </div>
               </div>
          </section>
     );
};


export default About;
