import React from 'react';

const Background: React.FC = () => {
  const clouds = [
    { top: '5%', size: 80, duration: 25, delay: 0 },
    { top: '12%', size: 100, duration: 30, delay: -10 },
    { top: '8%', size: 60, duration: 20, delay: -5 },
    { top: '15%', size: 90, duration: 28, delay: -15 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden z-0">
      <div className="absolute inset-0 bg-gradient-to-b from-sky-400 via-sky-300 to-green-400" />
      
      {clouds.map((cloud, index) => (
        <div
          key={index}
          className="cloud"
          style={{
            top: cloud.top,
            width: cloud.size * 1.5,
            height: cloud.size,
            animationDuration: `${cloud.duration}s`,
            animationDelay: `${cloud.delay}s`,
          }}
        >
          <div
            className="absolute bg-white rounded-full"
            style={{
              width: cloud.size * 0.6,
              height: cloud.size * 0.6,
              top: '10%',
              left: '10%',
            }}
          />
          <div
            className="absolute bg-white rounded-full"
            style={{
              width: cloud.size * 0.8,
              height: cloud.size * 0.8,
              top: '0%',
              left: '30%',
            }}
          />
          <div
            className="absolute bg-white rounded-full"
            style={{
              width: cloud.size * 0.5,
              height: cloud.size * 0.5,
              top: '20%',
              right: '15%',
            }}
          />
        </div>
      ))}

      <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-green-500 via-green-400 to-transparent" />
      
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1200 120" className="w-full h-24 fill-green-600">
          <path d="M0,60 Q150,20 300,60 T600,60 T900,60 T1200,60 L1200,120 L0,120 Z" />
        </svg>
      </div>

      <div className="absolute bottom-16 left-0 right-0 flex justify-around px-8">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="w-3 h-8 bg-green-600 rounded-t-full"
            style={{
              transform: `rotate(${(i % 2 === 0 ? 1 : -1) * 10}deg)`,
            }}
          />
        ))}
      </div>
    </div>
  );
};

export default Background;
