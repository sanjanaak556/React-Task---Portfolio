import React from 'react';

function Home() {
    return (
        <section className="flex flex-col items-center justify-center text-center mt-20 px-4">
            <h1 className="text-4xl md:text-5xl font-extrabold text-blue-700 mb-4">
                Hi, I'm Sanjana Mahesh
            </h1>
            <h2 className="text-2xl md:text-3xl text-gray-800 font-semibold mb-6">
                MERN Stack Developer
            </h2>
            <p className="text-base md:text-lg text-gray-700 max-w-2xl leading-relaxed">
                I specialize in building fast, scalable, and user-friendly web applications. From modern dashboards and e-commerce platforms to collaborative tools, I develop solutions focused on performance, usability, and long-term maintainability.
            </p>
        </section>
    );
}

export default Home;
