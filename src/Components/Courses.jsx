import React from "react";

const Courses = () => {
  const courses = [
    {
      id: 1,
      title: "Web Design Fundamentals",
      duration: "4 Weeks",
      level: "Beginner",
      instructor: "John Smith",
      image: "https://via.placeholder.com/400x200?text=Web+Design",
      description:
        "Learn the basics of HTML, CSS, and responsive design to create visually appealing and user-friendly websites.",
    },
    {
      id: 2,
      title: "UI/UX Design",
      duration: "6 Weeks",
      level: "Intermediate",
      instructor: "Emily Johnson",
      image: "https://via.placeholder.com/400x200?text=UI+UX+Design",
      description:
        "Explore the principles of user interface (UI) and user experience (UX) design, from research to prototyping.",
    },
    {
      id: 3,
      title: "Mobile App Development",
      duration: "8 Weeks",
      level: "Intermediate",
      instructor: "David Brown",
      image: "https://via.placeholder.com/400x200?text=Mobile+App+Dev",
      description:
        "Dive into mobile app creation using modern tools like React Native and Swift.",
    },
    {
      id: 4,
      title: "Graphic Design for Beginners",
      duration: "5 Weeks",
      level: "Beginner",
      instructor: "Sarah Thompson",
      image: "https://via.placeholder.com/400x200?text=Graphic+Design",
      description:
        "Understand typography, color theory, and layout techniques to create stunning designs.",
    },
    {
      id: 5,
      title: "Front-End Web Development",
      duration: "10 Weeks",
      level: "Intermediate",
      instructor: "Michael Adams",
      image: "https://via.placeholder.com/400x200?text=Front-End+Dev",
      description:
        "Master front-end frameworks and responsive design principles to build modern websites.",
    },
    {
      id: 6,
      title: "Advanced JavaScript",
      duration: "12 Weeks",
      level: "Advanced",
      instructor: "Jennifer Wilson",
      image: "https://via.placeholder.com/400x200?text=Advanced+JS",
      description:
        "Take your JavaScript skills to the next level. Explore advanced concepts and real-world applications.",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Our Courses</h1>
            <p className="text-gray-500 mt-2">
              Learn from industry experts and gain practical skills through our
              curated courses.
            </p>
          </div>
          <button className="text-blue-600 font-medium hover:underline">
            View All
          </button>
        </div>

        {/* Courses Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-gray-50 shadow-sm hover:shadow-md transition-all rounded-xl overflow-hidden group"
            >
              {/* Image */}
              <div className="overflow-hidden">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-52 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
                  <span>{course.duration}</span>
                  <span>By {course.instructor}</span>
                </div>

                <h3 className="text-lg font-semibold text-gray-800 mb-2">
                  {course.title}
                </h3>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  {course.description}
                </p>

                <button className="w-full py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
                  Get It Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Courses;
