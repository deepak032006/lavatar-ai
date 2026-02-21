"use client";
import { useEffect, useState } from "react";

function Testimonials() {
  const testimonials = [
    {
      text: "Lavatar AI is the Swiss Army knife of my content toolbox. It’s perfect for quick social media edits, and the drag-and-drop interface makes piecing clips together effortless.",
      name: "Rogelyn torrejanо",
      avatar: "https://i.pravatar.cc/100?img=5",
    },
    {
      text: "The balance between power and user-friendliness is incredible. I can produce professional-grade marketing videos in a fraction of the time it used to take.",
      name: "Terry Donin",
      avatar: "https://i.pravatar.cc/100?img=12",
    },
    {
      text: "Finally, an AI tool that actually feels intuitive. No steep learning curve just jump in and start creating. Has completely transformed my workflow.",
      name: "Gustavo Donin",
      avatar: "https://i.pravatar.cc/100?img=15",
    },
    {
      text: "This tool saved me hours every week. The automation features are insanely good and easy to use.",
      name: "Alex Carter",
      avatar: "https://i.pravatar.cc/100?img=20",
    },
  ];

  const [index, setIndex] = useState(0);
  const [visibleCards, setVisibleCards] = useState(3);

  
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setVisibleCards(1); 
      } else if (window.innerWidth < 1024) {
        setVisibleCards(2); 
      } else {
        setVisibleCards(3); 
      }
      setIndex(0); 
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const nextSlide = () => {
    if (index < testimonials.length - visibleCards) {
      setIndex((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (index > 0) {
      setIndex((prev) => prev - 1);
    }
  };

  return (
    <section className="w-full py-16 sm:py-20 ">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-gray-900">
              What Our Creators Are Saying
            </h2>
            <p className="mt-2 sm:mt-3 text-gray-500 text-sm">
              Join over 20,000 creators worldwide turning ideas into reality.
            </p>
          </div>

          
          <div className="flex items-center gap-3 sm:gap-4 self-end sm:self-auto">
            <button
              onClick={prevSlide}
              disabled={index === 0}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              ←
            </button>
            <button
              onClick={nextSlide}
              disabled={index >= testimonials.length - visibleCards}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition disabled:opacity-40 disabled:cursor-not-allowed"
            >
              →
            </button>
          </div>
        </div>

        
        <div className="overflow-hidden">
          <div
            className="flex gap-4 sm:gap-6 lg:gap-8 transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(-${index * (100 / visibleCards)}%)`,
            }}
          >
            {testimonials.map((item, i) => (
              <div
                key={i}
                className="
                  min-w-full
                  sm:min-w-[calc(50%-0.75rem)]
                  lg:min-w-[calc(33.333%-1.33rem)]
                  bg-[#eeeeef]
                  rounded-2xl
                  p-5 sm:p-6
                  border border-gray-200
                  shadow-sm
                  hover:shadow-md
                  transition duration-300
                "
              >
                
                <p className="text-gray-700 text-sm leading-relaxed">
                  {item.text}
                </p>

              
                <div className="flex items-center gap-3 mt-8 sm:mt-10">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full object-cover"
                  />
                  <span className="text-sm font-medium text-gray-900">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;