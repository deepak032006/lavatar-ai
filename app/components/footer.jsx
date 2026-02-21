

import Link from "next/link";

const LavatarLogo = () => (
  <svg
    viewBox="0 0 100 110"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="w-[48px] h-[48px]"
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
);

// Social Icons
const FacebookIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const XIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const InstagramIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon
      points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"
      fill="#1a1a2e"
    />
  </svg>
);

const UKFlagIcon = () => (
  <svg width="20" height="14" viewBox="0 0 60 40">
    <rect width="60" height="40" fill="#012169" />
    <path d="M0,0 L60,40 M60,0 L0,40" stroke="white" strokeWidth="8" />
    <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="5" />
    <path d="M30,0 V40 M0,20 H60" stroke="white" strokeWidth="12" />
    <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="8" />
  </svg>
);
const socialLinks = [
  { icon: <FacebookIcon />, href: "#", label: "Facebook" },
  { icon: <XIcon />, href: "#", label: "X (Twitter)" },
  { icon: <InstagramIcon />, href: "#", label: "Instagram" },
  { icon: <LinkedInIcon />, href: "#", label: "LinkedIn" },
  { icon: <YoutubeIcon />, href: "#", label: "YouTube" },
];

const footerLinks = {
  "AI Avatars": [
    { label: "AI Image Generator", href: "#" },
    { label: "AI video generator", href: "#" },
    { label: "AI image generate", href: "#" },
    { label: "AI Video Generator", href: "#" },
    { label: "AI speech generate", href: "#" },
    { label: "Pricing", href: "#" },
  ],
  Features: [
    { label: "Youtube Video Maker", href: "#" },
    { label: "Instagram Video Editor", href: "#" },
    { label: "Online Video Maker", href: "#" },
    { label: "Facebook Video Editor", href: "#" },
  ],
  "Help Center": [
    { label: "Support Center", href: "#" },
    { label: "Contact Us", href: "#" },
    { label: "Tutorials", href: "#" },
  ],
};

const bottomLinks = [
  { label: "Terms and Conditions", href: "#" },
  { label: "Privacy", href: "#" },
  { label: "Cookies", href: "#" },
  { label: "License Agreement", href: "#" },
];

export default function LavatarFooter() {
  return (
    <footer className="bg-[#0f0f13] text-white w-full">
      {/* Top gradient bar */}
      <div className="h-1 w-full bg-gradient-to-r from-purple-600 via-cyan-400 to-blue-500" />

      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Left: Logo + Social */}
          <div className="lg:w-64 flex-shrink-0">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-8">
              <LavatarLogo />
              <span className="text-2xl font-bold tracking-widest text-white uppercase">
                LAVATAR
              </span>
            </div>

            {/* Divider */}
            <div className="w-px bg-[#2a2a35] hidden lg:block absolute left-[272px] top-[88px] bottom-[88px]" />

            <p className="text-sm text-gray-400 mb-5 font-medium">Follow us</p>
            <div className="flex items-center gap-4">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="text-gray-400 hover:text-white transition-colors duration-200 hover:scale-110 transform"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Vertical divider (desktop) */}
          <div className="hidden lg:block w-px bg-[#2a2a35] self-stretch mx-2" />

          {/* Right: Link columns */}
          <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h3 className="text-white font-semibold text-sm mb-5 tracking-wide">
                  {category}
                </h3>
                <ul className="space-y-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        href={href}
                        className="text-gray-400 text-sm hover:text-white transition-colors duration-200 relative group"
                      >
                        {label}
                        <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gradient-to-r from-purple-500 to-cyan-400 group-hover:w-full transition-all duration-300" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="">
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            Copyright 2025 Lavatar | All Right Reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            {bottomLinks.map(({ label, href }) => (
              <Link
                key={label}
                href={href}
                className="text-gray-400 text-xs hover:text-white transition-colors duration-200"
              >
                {label}
              </Link>
            ))}
            <div className="flex items-center gap-1.5 text-gray-400 text-xs">
              <span>Made in UK</span>
              <UKFlagIcon />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}