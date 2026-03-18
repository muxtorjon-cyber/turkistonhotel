/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./contexts/**/*.{ts,tsx}",
    "./hooks/**/*.{ts,tsx}"
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#fef7ee",
          100: "#fdedd3",
          200: "#fbd7a4",
          300: "#f7b968",
          400: "#f29433",
          500: "#ec7516",
          600: "#dd5d0d",
          700: "#b7460e",
          800: "#923714",
          900: "#762f14"
        },
        night: "#0f172a",
        mist: "#f8fafc"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(15, 23, 42, 0.18)",
        glass: "0 20px 60px rgba(15, 23, 42, 0.15)"
      },
      backgroundImage: {
        "luxury-grid":
          "radial-gradient(circle at top, rgba(236, 117, 22, 0.18), transparent 32%), linear-gradient(135deg, rgba(255,255,255,0.98), rgba(248,250,252,0.88))",
        "dark-grid":
          "radial-gradient(circle at top, rgba(236, 117, 22, 0.18), transparent 28%), linear-gradient(140deg, rgba(15,23,42,0.98), rgba(30,41,59,0.96))"
      },
      fontFamily: {
        display: ["Georgia", "Cambria", "\"Times New Roman\"", "serif"],
        body: ["ui-sans-serif", "system-ui", "sans-serif"]
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        shine: "shine 8s linear infinite"
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        shine: {
          "0%": { backgroundPosition: "200% center" },
          "100%": { backgroundPosition: "-200% center" }
        }
      }
    }
  },
  plugins: []
};

