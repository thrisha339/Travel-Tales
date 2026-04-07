export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    fontFamily:{
        display:["Poppins","sans-serif"],},
    extend: {
        colors:{
            primary:"#0586D3",
            secondary:"#EF863E",
        },
        backgroundImage:{
            'login-bg-img':"url('/assets/bg-image.jpeg')",
            'signup-bg-img':"url('/assets/signup-bg-img.jpeg')",
        }
    },
  },
  plugins: [],
};