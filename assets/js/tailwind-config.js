tailwind.config = {
    darkMode: "class",
    theme: {
      extend: {
        colors: {
          "primary": "#141414",
          "primary-hover": "#2a2a2a",
          "background-light": "#f7f7f7",
          "background-dark": "#191919",
          "surface-light": "#ffffff",
          "surface-dark": "#222222",
          "text-main": "#141414",
          "text-muted": "#757575"
        },
        fontFamily: {
          "display": ["Work Sans", "Noto Sans", "Noto Sans Thai", "sans-serif"],
          "body": ["Work Sans", "Noto Sans", "Noto Sans Thai", "sans-serif"]
        },
        borderRadius: {"DEFAULT": "0.25rem", "lg": "0.5rem", "xl": "0.75rem", "2xl": "1rem", "full": "9999px"},
      },
    },
}
