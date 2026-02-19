"use client";
import { useState } from "react";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";




export default function Navbar() {
    const [openMenu, setOpenMenu] = useState(false);
    const [aiDropdown, setAiDropdown] = useState(false);
    const [helpDropdown, setHelpDropdown] = useState(false);
    const [studioDropdown, setStudioDropdown] = useState(false);

    return (
        <header className="w-full bg-[#141414] border-b border-[#1f1f1f] relative z-50">
            <div className="max-w-[1440px] mx-auto px-4 lg:px-12">
                <div className="flex  items-center justify-between h-[126px]">
                    <div className="flex flex-col items-center gap-1 group cursor-pointer">
                        <div className="relative w-[80px] h-[70px] mr-3">
                            <svg
                                viewBox="0 0 100 110"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-full h-full"
                            >
                                <defs>
                                    <linearGradient id="purpleGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#732A79" />
                                        <stop offset="40%" stopColor="#E4428D" />
                                        <stop offset="70%" stopColor="#732A79" />
                                        <stop offset="100%" stopColor="#AF5CDE" />
                                    </linearGradient>

                                    <linearGradient id="cyanGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                                        <stop offset="0%" stopColor="#6CF0C2" />
                                        <stop offset="100%" stopColor="#20D3A6" />
                                    </linearGradient>
                                </defs>

                                <path
                                    d="M20 25 L20 85 L60 105 L60 92 L33 78 L33 32 Z"
                                    fill="url(#purpleGrad)"
                                    opacity="0.7"
                                />
                                <path
                                    d="M35 15 L35 75 L75 95 L75 82 L48 68 L48 22 Z"
                                    fill="url(#purpleGrad)"
                                    opacity="0.85"
                                />
                                <path
                                    d="M50 5 L50 65 L90 85 L90 72 L63 58 L63 12 Z"
                                    fill="url(#purpleGrad)"
                                />
                                <path
                                    d="M68 5 L95 20 L95 50 L85 45 L85 25 L68 15 Z"
                                    fill="url(#cyanGrad)"
                                />
                            </svg>
                        </div>


                        <div className="flex items-center">
                            <svg
                                viewBox="0 0 420 60"
                                className="h-[22px] w-auto" 
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M10 5 L10 50 L35 50" stroke="white" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
                                <path d="M48 50 L70 5 L92 50" stroke="white" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
                                <path d="M105 5 L127 50 L149 5" stroke="white" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
                                <path d="M162 50 L184 5 L206 50" stroke="white" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
                                <path d="M220 5 L255 5 M237.5 5 L237.5 50" stroke="white" strokeWidth="9" strokeLinecap="square" />
                                <path d="M265 50 L287 5 L309 50" stroke="white" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
                                <path d="M325 50 L325 5 L350 5 C360 5 365 15 355 25 L325 25 M340 25 L360 50" stroke="white" strokeWidth="9" strokeLinecap="square" strokeLinejoin="miter" />
                            </svg>
                        </div>
                    </div>


                    {/* DESKTOP MENU */}
                    <nav className="hidden lg:flex items-center gap-8 text-sm text-gray-300">
                        {/* Lavatar AI */}
                        <div className="relative">
                            <button
                                onClick={() => setAiDropdown(!aiDropdown)}
                                className="flex items-center gap-1 hover:text-white transition-all duration-300"
                            >
                                Lavatar ai
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-300 ${aiDropdown ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {aiDropdown && (
                                <div className="absolute top-12 left-0 w-[300px] bg-[#2a2525] rounded-2xl p-6 shadow-2xl border border-[#3a3a3a]">
                                    <ul className="space-y-3 text-sm text-gray-300">
                                        <li className="hover:text-white cursor-pointer">AI content writer</li>
                                        <li className="hover:text-white cursor-pointer">AI video generator</li>
                                        <li className="hover:text-white cursor-pointer">AI image generate</li>
                                        <li className="hover:text-white cursor-pointer">AI avatar generate</li>
                                        <li className="hover:text-white cursor-pointer">AI speech</li>
                                    </ul>
                                </div>
                            )}
                        </div>
                        <div className="relative">
                            <button
                                onClick={() => setStudioDropdown(!studioDropdown)}
                                className="flex items-center gap-1 hover:text-white transition-all duration-300"
                            >
                                Lavatar studio
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-300 ${studioDropdown ? "rotate-180" : ""
                                        }`}
                                />
                            </button>
                        </div>

                        <span className="hover:text-white cursor-pointer">Pricing</span>
                        <span className="hover:text-white cursor-pointer">Tutorial</span>

                        
                        <div className="relative">
                            <button
                                onClick={() => setHelpDropdown(!helpDropdown)}
                                className="flex items-center gap-1 hover:text-white transition-all duration-300"
                            >
                                Help Center
                                <ChevronDown
                                    className={`w-4 h-4 transition-transform duration-300 ${helpDropdown ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            {helpDropdown && (
                                <div className="absolute top-12 right-0 w-[340px] bg-[#2a2525] rounded-3xl p-6 shadow-2xl border border-[#3a3a3a]">
                                    <p className="text-[#36d6b5] text-sm mb-2">Support</p>
                                    <div className="border-b border-[#4a4a4a] mb-4" />
                                    <div className="space-y-3 text-sm text-gray-300 mb-6">
                                        <p className="hover:text-white cursor-pointer">Contact support</p>
                                        <p className="hover:text-white cursor-pointer">Email us</p>
                                        <p className="hover:text-white cursor-pointer">Tutorials</p>
                                    </div>

                                    <p className="text-[#36d6b5] text-sm mb-2">Learn</p>
                                    <div className="border-b border-[#4a4a4a] mb-4" />
                                    <div className="space-y-3 text-sm text-gray-300">
                                        <p className="hover:text-white cursor-pointer">Youtube channel</p>
                                        <p className="hover:text-white cursor-pointer">Instagram inspiration</p>
                                        <p className="hover:text-white cursor-pointer">Blog</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </nav>

                    
                    <div className="hidden lg:flex items-center gap-5">
                        <button className="w-[113px] h-[48px] rounded-xl border border-gray-400 text-white hover:bg-[#3dd6b5] hover:text-black transition-all duration-300">
                            Sign Up
                        </button>
                        <button className="w-[113px] h-[48px] rounded-xl bg-[#3dd6b5] text-black font-medium hover:opacity-90 transition-all duration-300">
                            Log In
                        </button>
                    </div>

                    
                    <div className="lg:hidden flex items-center gap-3">
                        <button className="h-[40px] px-5 rounded-lg bg-[#3dd6b5] text-black text-sm font-medium">
                            Log In
                        </button>
                        <button className="text-white" onClick={() => setOpenMenu(!openMenu)}>
                            {openMenu ? <X size={26} /> : <Menu size={26} />}
                        </button>
                    </div>
                </div>
            </div>

            
            {openMenu && (
                <div className="lg:hidden bg-[#141414] border-t border-[#2a2525] px-4 pb-6">
                    <div className="flex flex-col gap-4 text-gray-300 mt-4">
                       
                        <button
                            onClick={() => setAiDropdown(!aiDropdown)}
                            className="flex justify-between items-center bg-[#2a2525] px-5 py-4 rounded-full"
                        >
                            Lavatar ai
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ${aiDropdown ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {aiDropdown && (
                            <div className="bg-[#2a2525] rounded-3xl p-5 space-y-4 text-sm">
                                <p className="hover:text-white">AI content writer</p>
                                <p className="hover:text-white">AI video generator</p>
                                <p className="hover:text-white">AI image generate</p>
                                <p className="hover:text-white">AI avatar generate</p>
                                <p className="hover:text-white">AI speech</p>
                            </div>
                        )}

                        <button
                            onClick={() => setStudioDropdown(!studioDropdown)}
                            className="flex justify-between items-center bg-[#2a2525] px-5 py-4 rounded-full"
                        >
                            Lavatar studio
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ${studioDropdown ? "rotate-180" : ""
                                    }`}
                            />
                        </button>
                        <span className="flex justify-between items-center bg-[#2a2525] px-5 py-4 rounded-full">Pricing</span>
                        <span className="flex justify-between items-center bg-[#2a2525] px-5 py-4 rounded-full">Tutorial</span>

                        
                        <button
                            onClick={() => setHelpDropdown(!helpDropdown)}
                            className="flex justify-between items-center bg-[#2a2525] px-5 py-4 rounded-full"
                        >
                            Help Center
                            <ChevronDown
                                className={`w-4 h-4 transition-transform duration-300 ${helpDropdown ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        {helpDropdown && (
                            <div className="bg-[#2a2525] rounded-3xl p-6">
                                <p className="text-[#36d6b5] text-sm mb-2">Support</p>
                                <div className="border-b border-[#4a4a4a] mb-4" />
                                <div className="space-y-4 text-sm">
                                    <p>Contact support</p>
                                    <p>Email us</p>
                                    <p>Tutorials</p>
                                </div>

                                <p className="text-[#36d6b5] text-sm mt-6 mb-2">Learn</p>
                                <div className="border-b border-[#4a4a4a] mb-4" />
                                <div className="space-y-4 text-sm">
                                    <p>Youtube channel</p>
                                    <p>Instagram inspiration</p>
                                    <p>Blog</p>
                                </div>
                            </div>
                        )}

                        <button className="w-full h-[48px] rounded-xl border border-gray-400 text-white">
                            Sign Up
                        </button>
                    </div>
                </div>
            )}
        </header>
    );
}
