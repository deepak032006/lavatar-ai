"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

export default function HomePage() {
  return (
    <main className="min-h-screen">

      <section className="relative overflow-hidden pt-16 pb-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(255,255,255,0.8),transparent_60%),radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.6),transparent_60%)]" />

        <div className="relative max-w-[900px] mx-auto px-4 text-center">
          <h1 className="text-[26px] md:text-[30px] font-semibold text-[#1a1a1a] mt-1">
            Future of video creation -
          </h1>
          <h1 className="text-[26px] md:text-[30px] font-semibold text-[#1a1a1a] mt-1 mb-8">
            lavatar AI
          </h1>

          <div className="relative group rounded-[20px] overflow-hidden">
            <div className="absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-cyan-400 via-purple-500 to-emerald-400 opacity-70 blur-md group-hover:opacity-100 transition duration-500" />
            <div className="relative rounded-[20px] overflow-hidden bg-black">
              <Image
                src="/images/thumbnail.png"
                alt="AI Avatar"
                width={1170}
                height={530}
                className="w-full h-auto object-cover transition duration-700 group-hover:scale-[1.02]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20" />
            </div>
          </div>

          <p className="mt-8 text-[32px] leading-[28px] text-[#2d2d2d] font-medium max-w-[760px] mx-auto">
            Engaging AI Actors, Available On-Demand. Perfect for high-converting
            ads, professional training, or cinematic storytelling.
          </p>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6">
            {["/video/14.mp4", "/video/15.mp4", "/video/16.mp4"].map((video, i) => (
              <div
                key={i}
                className="group relative rounded-[16px] overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.12)] hover:shadow-[0_18px_45px_rgba(0,0,0,0.18)] transition duration-500"
              >
                <video
                  src={video}
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="none"
                  className="w-full h-[220px] object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative mt-10 overflow-hidden">
        <div className="w-full bg-[#732A79] text-white text-center py-3 sm:py-4 md:py-5 text-[clamp(18px,4vw,48px)] font-semibold tracking-wide -rotate-1 shadow-lg px-4 break-words">
          More Impact. Fewer Clicks. ✶ AI Video Generator
        </div>
      </section>

      <section className="py-20 bg-[#f3f3f4]">
        <div className="max-w-[1200px] mx-auto px-4 text-center">
          <h2 className="text-[34px] md:text-[40px] font-semibold text-[#1d1d1f] leading-tight">
            The Simplest Way to Create <br />
            Professional Visuals
          </h2>
          <p className="mt-4 max-w-[680px] mx-auto text-[16px] leading-[26px] text-[#6b6b6b]">
            Transform your ideas into professional-quality images with ease.
            Our AI tools make high-end creation effortless—no design background
            or steep learning curve required. Produce polished, visually
            stunning results in minutes.
          </p>

          <div className="mt-12">
            <div className="grid grid-cols-12 gap-6 items-start">
              <div className="col-span-2 row-span-2">
                <Image src="/images/g1.png" alt="" width={300} height={500} className="w-full h-[380px] object-cover rounded-[20px] shadow-md" />
              </div>
              <div className="col-span-2">
                <Image src="/images/g2.png" alt="" width={300} height={200} className="w-full h-[150px] object-cover rounded-[18px] shadow-md" />
              </div>
              <div className="col-span-3">
                <Image src="/images/g3.png" alt="" width={500} height={200} className="w-full h-[150px] object-cover rounded-[18px] shadow-md" />
              </div>
              <div className="col-span-3 row-span-2">
                <Image src="/images/g4.png" alt="" width={500} height={600} className="w-full h-[380px] object-cover rounded-[24px] shadow-lg" />
              </div>
              <div className="col-span-2">
                <Image src="/images/g5.png" alt="" width={300} height={200} className="w-full h-[150px] object-cover rounded-[18px] shadow-md" />
              </div>
              <div className="col-span-3">
                <Image src="/images/g6.png" alt="" width={500} height={220} className="w-full h-[170px] object-cover rounded-[18px] shadow-md" />
              </div>
              <div className="col-span-2">
                <Image src="/images/g7.png" alt="" width={300} height={220} className="w-full h-[170px] object-cover rounded-[18px] shadow-md" />
              </div>
              <div className="col-span-2">
                <Image src="/images/g8.png" alt="" width={300} height={220} className="w-full h-[170px] object-cover rounded-[18px] shadow-md" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full  py-16 px-4 md:px-8 lg:px-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center text-2xl md:text-3xl lg:text-4xl font-semibold text-[#1f1f1f] leading-snug">
            Turn Still Images into Dynamic
            <br />
            Videos with Lavatar AI
          </h2>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div className="w-full">
              <div className="relative w-full h-[260px] md:h-[320px] rounded-2xl overflow-hidden bg-white shadow-sm">
                <video
                  src="/video/17.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-[320px] md:h-[380px] object-cover rounded-2xl"
                />
                <div className="absolute inset-0 bg-white/40"></div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-0 top-1 h-full w-[2px] bg-gray-300"></div>
              <div className="absolute left-0 top-1 h-16 w-[4px] bg-[#1fc49a] rounded-full"></div>
              <div className="pl-6 space-y-8">
                <div>
                  <h3 className="font-semibold text-lg text-[#2b2b2b]">Step 1: Add Your Images</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    Start by selecting the <span className="text-[#1fc49a] font-medium">Image-to-Video</span> feature. Import a single photo for a focused cinematic visual, or upload a series of images to create a vibrant, dynamic sequence.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#2b2b2b]">Step 2: Apply AI-Powered Visual Effects</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    Choose from our curated collection of AI animation styles. You can also craft <span className="text-[#1fc49a] font-medium">custom effects</span> by entering a simple text prompt to perfectly match your desired theme or emotion.
                  </p>
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#2b2b2b]">Step 3: Customize or Export</h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    Watch as our AI intelligently animates and enhances your visuals into a high-production video. Refine the details with our intuitive tools, then export your masterpiece in high definition, ready for the world to see.
                  </p>
                </div>
              </div>
            </div>
          </div>


          <div className="mt-16">

            <p className="text-center text-sm text-gray-400 font-medium tracking-widest uppercase mb-8">
              Trusted by leading brands
            </p>


            <div className="relative overflow-hidden">

              <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#f3e7ea] to-transparent z-10 pointer-events-none" />

              <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#f3e7ea] to-transparent z-10 pointer-events-none" />


              <div className="flex items-center gap-12 w-max animate-marquee hover:[animation-play-state:paused]">

                <div className="flex items-center gap-12">
                  <Image src="/logos/persil.png" alt="Persil" width={90} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/lite.png" alt="Lite" width={70} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/bravo.png" alt="Bravo Sierra" width={110} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/unilever.png" alt="Unilever" width={80} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/ballantine.png" alt="Ballantine" width={110} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/angel.png" alt="Angel" width={80} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                </div>


                <div className="flex items-center gap-12" aria-hidden="true">
                  <Image src="/logos/persil.png" alt="Persil" width={90} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/lite.png" alt="Lite" width={70} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/bravo.png" alt="Bravo Sierra" width={110} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/unilever.png" alt="Unilever" width={80} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/ballantine.png" alt="Ballantine" width={110} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                  <Image src="/logos/angel.png" alt="Angel" width={80} height={30} className="h-8 w-auto object-contain opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>
      <section className="w-full  py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
        
          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
            Edit Smarter, Not Harder,
            <br />
            with Next-Gen AI Tools
          </h2>

          
          <p className="mt-4 text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            From aspiring creators to seasoned professionals—unlock your full
            storytelling potential. Our intuitive interface combines advanced AI
            effects with powerful editing features, perfect for everything from
            high-impact interviews to immersive cinematic vlogs.
          </p>

          
          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 justify-items-center">
            
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-md">
              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/video/edit1.mp4" type="video/mp4" />
              </video>

             
              <div className="absolute inset-0 bg-black/10" />

              
              <div className="absolute top-4 left-4">
                
              </div>
            </div>

          
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-md">
              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/video/edit2.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/10" />
            </div>

            
            <div className="relative w-64 h-64 rounded-2xl overflow-hidden shadow-md">
              <video
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/video/edit3.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-black/10" />
            </div>
          </div>
        </div>

      </section>

      <section className="w-full  py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">

          <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
            Flexible Plans for Every Creator
          </h2>


          <p className="mt-4 text-gray-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Streamline your workflow and reduce manual effort with the power of Generative AI. Get started today no credit card required
          </p>


        </div>

      </section>

    </main>
  );
}