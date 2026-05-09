import { useState, useEffect } from 'react';

export default function Countdown({ examDate, examTime }) {
  const [timeLeft, setTimeLeft] = useState({});

  useEffect(() => {
    const calculateTimeLeft = () => {
      const examDateTime = new Date(`${examDate}T${examTime}`);
      const now = new Date();
      const difference = examDateTime - now;

      if (difference > 0) {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, ended: true });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [examDate, examTime]);

  if (timeLeft.ended) {
    return (
      <div className="text-center">
        <p className="text-3xl font-bold text-red-600">考试已开始</p>
      </div>
    );
  }

  return (
    <div className="flex justify-center space-x-4">
      <div className="text-center">
        <div className="bg-white rounded-lg p-3 shadow-md min-w-[60px]">
          <p className="text-2xl font-bold text-blue-600">{timeLeft.days || 0}</p>
          <p className="text-xs text-gray-600">天</p>
        </div>
      </div>
      <div className="text-center">
        <div className="bg-white rounded-lg p-3 shadow-md min-w-[60px]">
          <p className="text-2xl font-bold text-blue-600">{timeLeft.hours || 0}</p>
          <p className="text-xs text-gray-600">时</p>
        </div>
      </div>
      <div className="text-center">
        <div className="bg-white rounded-lg p-3 shadow-md min-w-[60px]">
          <p className="text-2xl font-bold text-blue-600">{timeLeft.minutes || 0}</p>
          <p className="text-xs text-gray-600">分</p>
        </div>
      </div>
      <div className="text-center">
        <div className="bg-white rounded-lg p-3 shadow-md min-w-[60px]">
          <p className="text-2xl font-bold text-blue-600">{timeLeft.seconds || 0}</p>
          <p className="text-xs text-gray-600">秒</p>
        </div>
      </div>
    </div>
  );
}
