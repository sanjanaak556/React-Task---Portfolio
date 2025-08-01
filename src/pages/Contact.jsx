import React from 'react';

function Contact() {
    return (
        <section className="bg-gray-50 py-16 px-4" mt-20>
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-4xl font-extrabold text-center text-blue-700 mb-10">Let's Connect</h2>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                        <label htmlFor="name" className="block text-gray-700 font-semibold mb-2">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            placeholder="Enter your Name"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-gray-700 font-semibold mb-2">
                            Email
                        </label>
                        <input
                            type="email"
                            id="email"
                            placeholder="Enter your Email"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />
                    </div>

                    {/* Subject */}
                    <div className="md:col-span-2">
                        <label htmlFor="subject" className="block text-gray-700 font-semibold mb-2">
                            Reason for Contact
                        </label>
                        <select
                            id="subject"
                            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                        >
                            <option>Job Offer</option>
                            <option>Freelancer</option>
                            <option>Project Collaboration</option>
                            <option>Other</option>
                        </select>
                    </div>

                    {/* Message */}
                    <div className="md:col-span-2">
                        <label htmlFor="message" className="block text-gray-700 font-semibold mb-2">
                            Enter Your Message Here
                        </label>
                        <textarea
                            id="message"
                            rows="8"
                            placeholder="Type your message..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-md resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div className="md:col-span-2 flex justify-center">
                        <button
                            type="button"
                            className="px-6 py-3 text-white bg-blue-600 hover:bg-blue-700 font-bold rounded-md transition duration-300"
                        >
                            Submit
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Contact;
