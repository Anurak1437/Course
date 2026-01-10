import React from "react";
import MainLayout from "../Templates/MainLayout";

const Home = () => {
  return (
    <MainLayout>
      <hr className="border-gray-300" />

      <div className="w-full h-[90vh] overflow-hidden">
        <img src="/images/Welcome.jpg" alt="Image" className="w-full h-full object-cover"
        />
      </div>
    </MainLayout>
  );
};

export default Home;
