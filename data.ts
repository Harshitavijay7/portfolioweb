@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  html {
    scroll-behavior: smooth;
  }

  body {
    @apply bg-paper text-ink antialiased;
  }

  :focus-visible {
    outline: 2px solid #4f46e5;
    outline-offset: 3px;
    border-radius: 4px;
  }

  ::selection {
    background-color: rgba(124, 58, 237, 0.2);
    color: #0b0f19;
  }
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

@keyframes ripple {
  from {
    transform: scale(0);
    opacity: 0.5;
  }
  to {
    transform: scale(1);
    opacity: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 10px;
}
::-webkit-scrollbar-track {
  background: #f6f7fb;
}
::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #4f46e5, #7c3aed);
  border-radius: 999px;
}
