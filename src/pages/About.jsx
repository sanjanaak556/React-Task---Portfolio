import React from 'react';

function About() {
    return (
        <section className="text-center mx-auto max-w-3xl mt-16 px-4">
            <h2 className="text-3xl md:text-4xl font-extrabold text-blue-700 mb-6">
                About Me
            </h2>
            <p className="text-base md:text-lg text-gray-700 leading-relaxed">
                I'm <span className="font-semibold">Sanjana Mahesh</span> — a dedicated educator turned aspiring web developer. With over five years of experience in teaching, I bring strong communication, empathy, and problem-solving skills to the tech space. I hold a Diploma in Education and a B.A. in English from IGNOU.
                <br /><br />
                My journey into tech is driven by a passion for creativity and continuous learning. I’m currently focused on building real-world projects using <span className="font-medium text-blue-600">HTML, CSS, and JavaScript</span>, laying the foundation for a career in full-stack development. I’m excited to bring my unique background and enthusiasm to a dynamic and evolving field.
            </p>
        </section>
    );
}

export default About;
