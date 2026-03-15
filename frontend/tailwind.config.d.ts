declare const _default: {
    content: string[];
    theme: {
        extend: {
            colors: {
                base: string;
                metal: string;
                soft: string;
                neonRed: string;
                neonPurple: string;
                darkRed: string;
            };
            fontFamily: {
                display: [string, string];
                body: [string, string];
                mono: [string, string];
            };
            boxShadow: {
                neon: string;
                purple: string;
                glass: string;
            };
            backgroundImage: {
                "hero-grid": string;
            };
            keyframes: {
                float: {
                    "0%, 100%": {
                        transform: string;
                    };
                    "50%": {
                        transform: string;
                    };
                };
                pulseGlow: {
                    "0%, 100%": {
                        opacity: string;
                        transform: string;
                    };
                    "50%": {
                        opacity: string;
                        transform: string;
                    };
                };
                shimmer: {
                    "0%": {
                        backgroundPosition: string;
                    };
                    "100%": {
                        backgroundPosition: string;
                    };
                };
            };
            animation: {
                float: string;
                pulseGlow: string;
                shimmer: string;
            };
        };
    };
    plugins: never[];
};
export default _default;
