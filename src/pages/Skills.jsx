import React from 'react';

function Skills() {
  const technicalSkills = [
    "React JS", "JavaScript", "HTML5", "CSS3", "Bootstrap", "Tailwind CSS"
  ];

  const toolsAndPlatforms = [
    "Git & GitHub", "VS Code", "Netlify", "Chrome DevTools"
  ];

  const softSkills = [
    "Communication", "Problem Solving", "Time Management",
    "Adaptability", "Handling LinkedIn", "Resume Building"
  ];

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-blue-700 mb-10">
          My Skills
        </h2>

        {/* Technical Skills */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Technical Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {technicalSkills.map((skill, index) => (
              <div
                key={index}
                className="bg-white text-gray-800 py-4 px-6 rounded-lg shadow hover:shadow-md transition duration-300 font-semibold"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>

        {/* Tools & Platforms */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Tools & Platforms</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {toolsAndPlatforms.map((tool, index) => (
              <div
                key={index}
                className="bg-white text-gray-800 py-4 px-6 rounded-lg shadow hover:shadow-md transition duration-300 font-semibold"
              >
                {tool}
              </div>
            ))}
          </div>
        </div>

        {/* Soft Skills */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6">Soft Skills</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
            {softSkills.map((skill, index) => (
              <div
                key={index}
                className="bg-white text-gray-800 py-4 px-6 rounded-lg shadow hover:shadow-md transition duration-300 font-semibold"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;

