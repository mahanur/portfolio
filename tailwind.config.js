const v = n => `var(--${n})`;
module.exports = {
  content: ["./app/**/*.js", "./components/**/*.js"],
  theme: { extend: {
    colors: { bg: v("bg"), card: v("card"), ink: v("ink"), muted: v("muted"), line: v("line"), blue: v("blue"), navy: "#0b2142", cyan: "#67d4e8" },
    fontFamily: { serif: ["var(--serif)", "Georgia", "serif"], sans: ["var(--sans)", "system-ui", "sans-serif"] },
  } },
};
