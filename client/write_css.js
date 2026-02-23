const fs = require('fs');
const content = `@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --primary: #6366f1;
  --secondary: #a855f7;
  --accent: #f43f5e;
  --background: #ffffff;
  --foreground: #020617;
  --slate-50: #f8fafc;
  --slate-100: #f1f5f9;
  --slate-200: #e2e8f0;
  --slate-800: #1e293b;
  --slate-900: #0f172a;
}

@layer base {
  * { @apply border-slate-200; }
  body {
    @apply bg-white text-slate-900 antialiased;
    font-family: 'Plus Jakarta Sans', 'Outfit', sans-serif;
  }
}

@layer components {
  .glass-card {
    @apply bg-white/70 backdrop-blur-xl border border-white/40 shadow-[0_8px_32px_0_rgba(31,38,135,0.07)] hover:shadow-[0_8px_32px_0_rgba(31,38,135,0.15)] transition-all duration-500;
  }

  .glass-navbar {
    @apply bg-white/80 backdrop-blur-md border border-white/20 shadow-sm transition-all duration-300;
  }

  .btn-premium {
    @apply relative overflow-hidden px-8 py-3.5 rounded-full font-bold transition-all duration-300 bg-slate-900 text-white hover:bg-slate-800 hover:shadow-xl active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2;
  }

  .btn-premium-grad {
    @apply relative overflow-hidden px-8 py-3.5 rounded-full font-bold transition-all duration-300 bg-gradient-to-r from-indigo-600 to-violet-600 text-white hover:shadow-lg hover:shadow-indigo-500/25 active:scale-95 flex items-center justify-center gap-2;
  }

  .btn-outline {
    @apply px-8 py-3.5 rounded-full font-bold border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-all duration-300 text-slate-700 flex items-center justify-center gap-2;
  }

  .text-gradient {
    @apply bg-gradient-to-r from-indigo-600 via-violet-600 to-rose-500 bg-clip-text text-transparent;
  }

  .section-container {
    @apply max-w-7xl mx-auto px-6 py-24;
  }

  .nav-link-active {
    @apply text-indigo-600 font-bold relative after:content-[''] after:absolute after:-bottom-1 after:left-1/2 after:-translate-x-1/2 after:w-1 after:h-1 after:bg-indigo-600 after:rounded-full;
  }
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 10px;
}

::-webkit-scrollbar-track {
  @apply bg-slate-50;
}

::-webkit-scrollbar-thumb {
  @apply bg-slate-300 rounded-full border-2 border-slate-50 hover:bg-slate-400;
}

@keyframes float {
  0% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0px); }
}

.animate-float {
  animation: float 6s ease-in-out infinite;
}
`;
fs.writeFileSync('src/globals.css', content);
console.log('globals.css written successfully');
`;
fs.writeFileSync('write_css.js', content);
