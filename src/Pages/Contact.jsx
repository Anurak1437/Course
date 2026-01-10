import React from "react";
import MainLayout from "../Templates/MainLayout";

const Contact = () => {
  return (
    <MainLayout>
      <div className="max-w-2xl mx-auto mt-10 bg-blue-300 p-8 rounded-xl shadow-lg">
        <h1 className="text-3xl font-bold text-center text-gray-800">
          ติดต่อเรา
        </h1>

        <hr className="my-6 border-gray-300" />

        <div className="space-y-6">
          <div>
            <p className="font-semibold text-gray-700 mb-1">📍 ที่อยู่</p>
            <p className="text-gray-600 leading-relaxed ml-4">
              90 ถนนเทศา ตำบลพระปฐมเจดีย์ <br />
              อำเภอเมืองนครปฐม จังหวัดนครปฐม 73000
            </p>
          </div>

          <div>
            <p className="font-semibold text-gray-700 mb-1">📞 โทรศัพท์</p>
            <p className="text-gray-600 ml-4">034 252 790</p>
          </div>

          <div>
            <p className="font-semibold text-gray-700 mb-1">⏰ เวลาทำการ</p>
            <p className="text-gray-600 leading-relaxed ml-4">
              วันจันทร์ – ศุกร์ <br />
              เวลา 08:00 – 17:00 น.
            </p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Contact;
