import React, { useEffect } from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

function Root() {
  useEffect(() => {
    const elements = document.querySelectorAll(".fade-in");

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    elements.forEach((el, index) => {
  el.style.transitionDelay = `${index * 0.06}s`;
  observer.observe(el);
});


    return () => observer.disconnect();
  }, []);

  return <App />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <Root />

);
