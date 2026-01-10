import React from "react";
import MainLayout from "../Templates/MainLayout";

const Course = () => {
  const courses = [
    { title: "Basic React Native", duration: 5, price: 7500 },
    { title: "Power BI Dashboard", duration: 4, price: 5500 },
    { title: "UI Design with Figma", duration: 3, price: 5000 },
    { title: "Cross Platform with Flutter", duration: 5, price: 6500 },
  ];

  return (
    <MainLayout>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          หลักสูตรที่เปิดสอน
        </h2>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((course, index) => (
            <div
              key={index}
              className="border border-blue-500 rounded-xl p-6 shadow-md hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold text-gray-800 mb-3">
                {course.title}
              </h3>

              <p className="text-gray-600 mb-1">
                ⏱ Duration: {course.duration} days
              </p>

              <p className="text-gray-700 font-medium">
                💰 Price: {course.price} บาท
              </p>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  );
};

export default Course;
