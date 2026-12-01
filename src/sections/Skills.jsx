import React from 'react';

const skills = [
     { name: 'HTML', icon: '🟧' },
     { name: 'CSS', icon: '🟦' },
     { name: 'JavaScript', icon: '🟨' },
     { name: 'React', icon: '⚛️' },
     { name: 'Tailwind CSS', icon: '🌬️' },
     { name: 'Firebase', icon: '🔥' },
     { name: 'Node.js', icon: '🟩' },
];

const Skills = () => (
     <section id="skills" className="skills-section">
          <h2 className="skills-title">My Skills</h2>
          <div className="skills-list">
               {skills.map(skill => (
                    <div key={skill.name} className="skill-card">
                         <span className="skill-icon">{skill.icon}</span>
                         <span className="skill-name">{skill.name}</span>
                    </div>
               ))}
          </div>
     </section>
);

export default Skills;
