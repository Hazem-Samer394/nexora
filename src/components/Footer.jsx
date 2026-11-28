import React from "react";

export default function Footer() {
  const exploreLinks = [
    "New arrivals",
    "Best sellers",
    "Collections",
    "Gift cards",
  ];
  const assistanceLinks = [
    "Contact",
    "Delivery & returns",
    "Order tracking",
    "Care guide",
  ];
  const nexoraLinks = ["Our story", "Journal", "Sustainability", "Careers"];

  // تعريف أيقونات السوشيال ميديا باستخدام SVG مباشر عشان نتفادى مشاكل المكتبة
  const socials = [
    {
      label: "Instagram",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
        </svg>
      ),
    },
    {
      label: "Twitter",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
        </svg>
      ),
    },
    {
      label: "LinkedIn",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
          <rect x="2" y="9" width="4" height="12"></rect>
          <circle cx="4" cy="4" r="2"></circle>
        </svg>
      ),
    },
    {
      label: "YouTube",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
          <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
        </svg>
      ),
    },
  ];

  return (
    <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-8 text-white relative overflow-hidden">
      {/* إضاءة خفيفة في الخلفية */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-purple-600/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="max-w-[1440px] mx-auto px-6 relative z-10">
        {/* الجزء العلوي من الفوتر */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8 mb-16">
          {/* العمود الأول: اللوجو والوصف */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-9 h-9 flex items-center justify-center border border-white/20 text-white font-serif text-lg rounded-sm group-hover:border-purple-500 transition-colors">
                N
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-white font-semibold tracking-[0.2em] text-sm">
                  NEXORA
                </span>
                <span className="text-[8px] text-gray-500 tracking-[0.2em] mt-1">
                  BY HZFORGE
                </span>
              </div>
            </div>

            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Exceptional objects for a life beyond ordinary. Curated for those
              who see the future differently.
            </p>

            {/* أزرار السوشيال ميديا */}
            <div className="flex gap-3 mt-2">
              {socials.map((social, idx) => (
                <button
                  key={idx}
                  aria-label={social.label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-white/10 text-gray-400 hover:text-white hover:border-purple-500 hover:bg-purple-500/10 transition-all duration-300"
                >
                  {social.icon}
                </button>
              ))}
            </div>
          </div>

          {/* عمود Explore */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Explore
            </h4>
            <div className="flex flex-col gap-3 items-start">
              {exploreLinks.map((link, idx) => (
                <button
                  key={idx}
                  className="text-sm text-gray-400 hover:text-purple-400 hover:translate-x-1 transition-all duration-300"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* عمود Assistance */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              Assistance
            </h4>
            <div className="flex flex-col gap-3 items-start">
              {assistanceLinks.map((link, idx) => (
                <button
                  key={idx}
                  className="text-sm text-gray-400 hover:text-purple-400 hover:translate-x-1 transition-all duration-300"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          {/* عمود NEXORA */}
          <div className="flex flex-col gap-5">
            <h4 className="text-sm font-semibold tracking-wider text-white uppercase">
              NEXORA
            </h4>
            <div className="flex flex-col gap-3 items-start">
              {nexoraLinks.map((link, idx) => (
                <button
                  key={idx}
                  className="text-sm text-gray-400 hover:text-purple-400 hover:translate-x-1 transition-all duration-300"
                >
                  {link}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* الجزء السفلي (الحقوق واللينكات) */}
        <div className="border-t border-white/10 pt-8 flex flex-col lg:flex-row justify-between items-center gap-6 text-xs text-gray-500">
          <span>© 2025 NEXORA. All rights reserved.</span>

          <div className="flex items-center gap-6">
            <button className="hover:text-white transition-colors">
              Privacy
            </button>
            <button className="hover:text-white transition-colors">
              Terms
            </button>
            <button className="hover:text-white transition-colors">
              Accessibility
            </button>
          </div>

          <b className="font-medium text-gray-400">
            Designed & Developed by{" "}
            <span className="text-purple-500 hover:text-purple-400 transition-colors cursor-pointer">
              HzForge.
            </span>
          </b>
        </div>
      </div>
    </footer>
  );
}
