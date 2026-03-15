export default {
    content: ["./index.html", "./src/**/*.{ts,tsx}"],
    theme: {
        extend: {
            colors: {
                base: "#0A0A0A",
                metal: "#2B2B2B",
                soft: "#BBBBBB",
                neonRed: "#FF003C",
                neonPurple: "#9D00FF",
                darkRed: "#8B0000"
            },
            fontFamily: {
                display: ["Orbitron", "sans-serif"],
                body: ["Space Grotesk", "sans-serif"],
                mono: ["Rajdhani", "sans-serif"]
            },
            boxShadow: {
                neon: "0 0 0 1px rgba(255,0,60,0.25), 0 0 24px rgba(255,0,60,0.22)",
                purple: "0 0 0 1px rgba(157,0,255,0.25), 0 0 24px rgba(157,0,255,0.22)",
                glass: "0 18px 50px rgba(0,0,0,0.35)"
            },
            backgroundImage: {
                "hero-grid": "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)"
            },
            keyframes: {
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-10px)" }
                },
                pulseGlow: {
                    "0%, 100%": { opacity: "0.5", transform: "scale(1)" },
                    "50%": { opacity: "1", transform: "scale(1.05)" }
                },
                shimmer: {
                    "0%": { backgroundPosition: "-200% center" },
                    "100%": { backgroundPosition: "200% center" }
                }
            },
            animation: {
                float: "float 6s ease-in-out infinite",
                pulseGlow: "pulseGlow 3s ease-in-out infinite",
                shimmer: "shimmer 4s linear infinite"
            }
        }
    },
    plugins: []
};
