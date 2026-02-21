"use client";
import { useState } from "react";

export default function FaqSection() {
    const faqs = [
        {
            question: "Why should I use Lavatar AI?",
            answer:
                "Easy to use Even for Beginners Lavatar clean, intuitive interface makes it easy to start editing right away—no steep learning curve required.",
        },
        {
            question: "How does your UX design process work?",
            answer:
                "Easy to use Even for Beginners Lavatar clean, intuitive interface makes it easy to start editing right away—no steep learning curve required.",
        },
        {
            question: "How can an AI Ad Maker boost your ads?",
            answer:
                "AI Ad Maker helps you create high-performing ads faster with smart automation, templates, and optimization tools.",
        },
        {
            question:
                "Why use Lavatar AI to create smarter, more effective ads?",
            answer:
                "Lavatar AI combines automation, AI editing, and performance insights to generate smarter ad creatives in minutes.",
        },
        {
            question:
                "Does Lavatar AI support ads for multiple platforms?",
            answer:
                "Yes, Lavatar AI supports multiple platforms including social media, YouTube, and digital ad networks.",
        },
    ];

    const [openIndex, setOpenIndex] = useState(1); 

    const toggle = (index) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="w-full  py-20 relative overflow-hidden">
            <div className="max-w-6xl mx-auto px-6">
               
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">
                    Frequently asked questions
                </h2>

                
                <div className="space-y-4 max-w-3xl">
                    {faqs.map((faq, index) => {
                        const isOpen = openIndex === index;
                        return (
                            <div
                                key={index}
                                className={`rounded-2xl border transition-all duration-300
                ${isOpen
                                        ? "bg-[#e9e9ea] border-gray-300 p-6"
                                        : "bg-white border-gray-200 px-6 py-4"
                                    }`}
                            >
                                {/* Question Row */}
                                <button
                                    onClick={() => toggle(index)}
                                    className="w-full flex items-center justify-between text-left"
                                >
                                    <span className="text-sm md:text-base font-medium text-gray-900">
                                        {faq.question}
                                    </span>

                                    {/* Arrow */}
                                    <span
                                        className={`w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 text-gray-700 transition-transform duration-300 ${isOpen ? "rotate-180" : "rotate-0"
                                            }`}
                                    >
                                        ↓
                                    </span>
                                </button>

                                {/* Answer */}
                                <div
                                    className={`grid transition-all duration-300 ${isOpen
                                            ? "grid-rows-[1fr] opacity-100 mt-4"
                                            : "grid-rows-[0fr] opacity-0"
                                        }`}
                                >
                                    <div className="overflow-hidden">
                                        <p className="text-sm text-gray-600 leading-relaxed">
                                            {faq.answer}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                
                <div className="mt-24 grid md:grid-cols-2 gap-10 items-center">
                   
                    <div>
                        <h3 className="text-3xl md:text-4xl font-semibold text-gray-900 leading-tight">
                            Future of video creation
                            <br />
                            with Lavatar AI
                        </h3>

                        <button className="mt-6 bg-emerald-400 hover:bg-emerald-500 text-black text-sm font-medium px-6 py-3 rounded-lg transition">
                            Get started for free
                        </button>
                    </div>

                   
                    <div className="relative">
                        <div className="rounded-3xl overflow-hidden shadow-xl bg-gradient-to-br p-2">
                            <video
                                src="/video/footer.mp4" 
                                autoPlay
                                loop
                                muted
                                playsInline
                                preload="none"
                                className="w-full h-[320px] md:h-[380px] object-cover rounded-2xl"
                            />
                        </div>
                    </div>
                </div>
            </div>

         
            <div className="absolute bottom-0 left-0 w-full h-40 bg-[radial-gradient(ellipse_at_bottom,rgba(0,0,0,0.04),transparent_70%)] pointer-events-none" />
        </section>
    );
}