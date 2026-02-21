'use client'

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const FeatureBlock = ({
    title,
    description,
    points,
    buttonText,
    videoSrc,
    imageSrc,
    reverse = false,
}) => {
    return (
        <div
            className={`flex flex-col ${reverse ? 'md:flex-row-reverse' : 'md:flex-row'
                } items-center gap-12 py-16 md:py-24`}
        >

            <div className="flex-1 space-y-6">
                <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
                    {title}
                </h2>

                <p className="text-slate-500 text-lg leading-relaxed">
                    {description}
                </p>

                <ul className="space-y-4">
                    {points.map((point, index) => (
                        <li key={index} className="flex items-start gap-3">
                            <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0 mt-0.5" />
                            <div>
                                <span className="font-bold text-slate-800">
                                    {point.label}:{' '}
                                </span>
                                <span className="text-slate-500">{point.text}</span>
                            </div>
                        </li>
                    ))}
                </ul>

                <button className="mt-4 px-8 py-3 bg-[#33D3A3] text-white font-bold rounded-lg shadow-lg shadow-emerald-200 hover:bg-[#2bc093] hover:-translate-y-1 hover:shadow-xl transition-all duration-300 active:scale-95">
                    {buttonText}
                </button>
            </div>

            <div className="flex-1 w-full">
                <div className="relative group">
                    <div className="absolute -inset-4 bg-emerald-100/50 rounded-[40px] blur-2xl group-hover:bg-emerald-200/50 transition-colors" />

                    <div className="relative aspect-square overflow-hidden rounded-[32px] border border-slate-100 shadow-2xl">
                        {videoSrc ? (
                            <video
                                src={videoSrc}
                                autoPlay
                                loop
                                muted
                                playsInline
                                preload="none"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        ) : (
                            <img
                                src={imageSrc}
                                alt={title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default function LandingPage() {
    const features = [
        {
            title: "Bring Your Characters to Life with AI",
            description:
                "Transform scripts into cinema-quality scenes. Our AI analyzes your dialogue and tone to generate visually compelling, story-accurate characters without lifting a finger.",
            buttonText: "Start Creating Now",
            videoSrc: "/services/10.mp4",
            points: [
                {
                    label: "Automated Production",
                    text: "AI identifies key characters directly from your script.",
                },
                {
                    label: "Consistent Visual Style",
                    text: "Maintain a unified aesthetic across every character.",
                },
                {
                    label: "Emotional Intelligence",
                    text: "Characters mirror the right emotion and attitude.",
                },
            ],
        },
        {
            title: "Professional Videos in a Single Click",
            description:
                "Turn your boldest ideas into captivating high-production videos that grab attention and leave a lasting impression on your audience.",
            buttonText: "Generate Video",
            reverse: true,
            videoSrc: "/services/11.mp4",
            points: [
                {
                    label: "No Experience Required",
                    text: "Let our AI handle the heavy lifting.",
                },
                {
                    label: "Cutting-Edge Intelligence",
                    text: "Experience the next generation of fast creation.",
                },
                {
                    label: "Effortless Storytelling",
                    text: "Smart technology that makes your story stand out.",
                },
            ],
        },
        {
            title: "Bring Your Characters to Life with AI",
            description:
                "Transform scripts into cinema-quality scenes. Our AI analyzes your dialogue and tone to generate visually compelling, story-accurate characters without lifting a finger.",
            buttonText: "Start Creating Now",
            imageSrc: "/services/12.png", 
            points: [
                {
                    label: "Automated Production",
                    text: "AI identifies key characters directly from your script.",
                },
                {
                    label: "Consistent Visual Style",
                    text: "Maintain a unified aesthetic across every character.",
                },
                {
                    label: "Emotional Intelligence",
                    text: "Characters mirror the right emotion and attitude.",
                },
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-white font-sans selection:bg-emerald-100">
            <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
                <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-50/50 rounded-full blur-3xl" />
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-50/50 rounded-full blur-3xl" />
            </div>

            <div className="max-w-6xl mx-auto px-6">
                {features.map((feature, index) => (
                    <FeatureBlock key={index} {...feature} />
                ))}
            </div>
        </div>
    );
}
