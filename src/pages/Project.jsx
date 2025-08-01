import React from 'react';

function Project() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "A responsive personal portfolio website built with React and Tailwind CSS to showcase my skills and projects.",
      link: "#"
    },
    {
      title: "To-Do List App",
      description: "A beginner-friendly task manager built using HTML, CSS, and JavaScript with localStorage support.",
      link: "#"
    },
    {
      title: "Movie Search App",
      description: "A simple app using the OMDb API to search movies with real-time results and dynamic UI built in React.",
      link: "#"
    },
    {
      title: "Fitness App",
      description: "A fitness tracking app that allows users to log workouts, track progress, and stay motivated. Built with React and Bootstrap.",
      link: "#"
    },
    {
      title: "Movie Booking App",
      description: "A user-friendly movie ticket booking platform with seat selection and schedule features. Built using HTML, CSS, and JavaScript.",
      link: "#"
    }
  ];

  return (
    <section className="bg-gray-50 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-extrabold text-blue-700 mb-10">My Projects</h2>

        <div className="grid gap-8 md:grid-cols-2">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition duration-300 p-6 text-left"
            >
              <h3 className="text-2xl font-bold text-gray-800 mb-2">{project.title}</h3>
              <p className="text-gray-600 mb-4">{project.description}</p>
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 font-semibold hover:underline"
              >
                View Project
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
