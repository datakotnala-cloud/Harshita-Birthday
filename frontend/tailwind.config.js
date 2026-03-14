/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "ui-serif", "Georgia", "serif"]
      },
      colors: {
        night: {
          950: "#070510",
          900: "#0c0820",
          800: "#110b2c"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,255,255,0.08), 0 10px 40px rgba(236,72,153,0.25)",
        glowStrong: "0 0 0 1px rgba(255,255,255,0.10), 0 18px 70px rgba(244,63,94,0.35)",
        'glow-hover': "0 0 0 1px rgba(255,255,255,0.12), 0 25px 100px rgba(244,63,94,0.45)",
        'soft-glow': "0 0 20px rgba(236,72,153,0.15), 0 0 40px rgba(168,85,247,0.1)"
      },
      backgroundImage: {
        "romantic-radial":
          "radial-gradient(1200px 600px at 20% 10%, rgba(236,72,153,0.22), transparent 60%), radial-gradient(900px 500px at 80% 20%, rgba(168,85,247,0.18), transparent 55%), radial-gradient(900px 700px at 55% 85%, rgba(251,113,133,0.14), transparent 60%)",
        "soft-gradient": "linear-gradient(135deg, rgba(236,72,153,0.1) 0%, rgba(168,85,247,0.1) 50%, rgba(251,113,133,0.1) 100%)",
        "hero-bg": "radial-gradient(ellipse at top, rgba(236,72,153,0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(168,85,247,0.15) 0%, transparent 50%)"
      }
    }
  },
  plugins: []
};

