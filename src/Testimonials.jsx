import React from "react";

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah L.",
      text: "The web design course provided a solid foundation for me. The instructors were knowledgeable and supportive, and the interactive learning environment kept me engaged. Highly recommended!",
    },
    {
      id: 2,
      name: "Jason N.",
      text: "The UI/UX design course exceeded my expectations. The instructor’s content delivery and resources helped me improve my design skills. I feel more confident in my career now. Thank you!",
    },
    {
      id: 3,
      name: "Emily P.",
      text: "The mobile app development course was fantastic! The step-by-step tutorials and real-world projects made learning so easy. I’m now building my own apps. Great course!",
    },
    {
      id: 4,
      name: "Michael K.",
      text: "I enrolled in the graphic design course as a beginner, and it was the perfect starting point. The instructor’s guidance and feedback improved my design skills significantly. I’m grateful for this course!",
    },
  ];

  return (
    <section className="bg-white py-16">
     
      <div className="max-w-6xl mx-auto px-4 md:px-8">
     
        <div className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-800">
              Our Testimonials
            </h2>
            <p className="text-gray-500 mt-2 max-w-2xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Enim,
              nostrum.
            </p>
          </div>
          <button className="border border-gray-300 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-100 transition">
            View All
          </button>
        </div>

       
        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-gray-50 p-6 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <p className="text-gray-600 mb-4 leading-relaxed">{t.text}</p>
              <div className="flex justify-between items-center border-t border-gray-200 pt-4">
                <div className="flex items-center gap-3">
                  <img
                    src={`https://via.placeholder.com/40x40.png?text=${t.name.charAt(
                      0
                    )}`}
                    alt={t.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <span className="font-semibold text-gray-800">{t.name}</span>
                </div>
                <button className="text-sm font-medium text-blue-600 hover:underline">
                  Read Full Story
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
