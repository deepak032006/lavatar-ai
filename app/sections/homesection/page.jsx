'use client'

import React, { useState } from 'react';

const ExportSection = () => {
 
  const [activeIndex, setActiveIndex] = useState(2);

  
  const galleryVideos = [
    { id: 1, src: "/video/1.mp4" },
    { id: 2, src: "/video/2.mp4" },
    { id: 3, src: "/video/3.mp4" },
    { id: 4, src: "/video/4.mp4" },
    { id: 5, src: "/video/5.mp4" },
    { id: 6, src: "/video/6.mp4" },
  ];

  return (
    <section className="w-full bg-white overflow-hidden">
      
      <div className="w-full h-[70vh] md:h-[95vh] relative overflow-hidden ">
        <video className="w-full h-full object-cover" autoPlay loop muted playsInline>
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 "></div>

        <div className="absolute inset-0 flex flex-col justify-center px-6 md:px-20 lg:px-32 z-10">
          <div className="max-w-4xl space-y-6">
            <h1 className="text-4xl md:text-7xl font-bold text-white leading-tight">
              Create High-<br />
              Converting contents<br />
              in Seconds with AI.
            </h1>
            <button className="bg-[#3de2b4] hover:bg-[#2bc99d] text-[#0f172a] px-8 py-4 rounded-xl font-bold text-lg shadow-xl transition-all w-fit">
              Start Creating for Free
            </button>
          </div>
        </div>

        
        <div 
          className="absolute bottom-0 left-0 w-full h-[8px] md:h-[12px] z-20"
          style={{ background: 'linear-gradient(90deg, #36CEA6 0%, #AF5CDE 50%, #E42A8D 100%)' }}
        ></div>
      </div>

      
      <div 
        className="relative w-full py-24 px-4 flex flex-col items-center"
        style={{ 
          background: 'linear-gradient(269.11deg, rgba(54, 206, 166, 0.8) 18.19%, rgba(175, 92, 222, 0.25) 40.67%, rgba(228, 66, 141, 0.05) 66.03%)' 
        }}
      >
       
        <div className="max-w-[1240px] w-full z-10 mb-24">
          <div className="bg-[#a7f3d0]/90 backdrop-blur-sm rounded-[50px] md:rounded-[60px] p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-2xl">
            <div className="flex-1 space-y-6 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-[1.1]">
                A Revolutionary <br /> Way to Edit.
              </h2>
              <p className="text-gray-800 text-lg">Experience the power of command-based editing.</p>
            </div>
            <div className="flex-[1.2] w-full">
              <div className="relative rounded-[40px] overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.4)] bg-black aspect-video group">
                <img src="/images/hero.jpg" alt="Editor" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" />
                <div className="absolute inset-0 border-[1px] border-white/20 rounded-[30px] md:rounded-[40px] pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-24 md:mt-32 text-center space-y-6 z-10 px-6 mb-20">
          <h3 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            From Imagination to Screen, Effortlessly.
          </h3>
          <p className="max-w-4xl mx-auto text-gray-600 text-lg md:text-xl leading-relaxed">
            Bring your vision to life with studio-quality AI tools.
          </p>
        </div>

       
        <div className="w-full max-w-[1300px] z-10 px-4">
          <div className="flex flex-row justify-center items-stretch gap-2 md:gap-4 h-[350px] md:h-[550px]">
            {galleryVideos.map((vid, index) => (
              <div
                key={vid.id}
                onMouseEnter={() => setActiveIndex(index)}
                className={`relative cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden rounded-[25px] md:rounded-[45px] border-2 shadow-xl ${
                  activeIndex === index 
                  ? 'flex-[5] border-[#AF5CDE] shadow-[0_0_40px_rgba(175,92,222,0.4)] z-20 scale-[1.02]' 
                  : 'flex-1 border-white/30 grayscale hover:grayscale-0 z-10'
                }`}
              >
                
                <video
                  src={vid.src}
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  preload='none'
                  playsInline
                />
                
                
                {activeIndex === index && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExportSection;