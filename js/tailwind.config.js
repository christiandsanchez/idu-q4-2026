tailwind.config = {
  darkMode: "class", // Enable dark mode using the 'class' strategy
  theme: {
    extend: {
      colors: {
        baleada: "#a65b3f",
        baleadas: {
          100: "#e2a791",
          200: "#d78b7a",
          300: "#cc6f63",
          400: "#c3544c",
        },
        aguacate: "#99ae62",
      },
      screens: {
        boss: "500px",
        "apple-watch": "162px",
      },
      spacing: {
        38: "9.4rem",
        85: "350px",
        2000: "18px",
      },
      padding: {
        2000: "28px",
        1999: "11.5px",
      },
      margin: {
        2000: "20px",
      },
      width: {
        2000: "12.5rem",
      },
      minWidth: {
        2000: "8rem",
      },
      maxWidth: {
        2000: "5.23rem",
      },
      height: {
        2000: "125px",
      },
      minHeight: {
        2000: "55px",
      },
      maxHeight: {
        2000: "95px",
      },
      gap: {
        2000: "11.5px",
      },
      gridTemplateColumns: {
        13: "repeat(13, minmax(0, 1fr))",
        16: "repeat(16, minmax(0, 1fr))",
      },
      gridTemplateRows: {
        23: "repeat(23, minmax(0, 1fr))",
        36: "repeat(36, minmax(0, 1fr))",
      },
    },
  },
};
