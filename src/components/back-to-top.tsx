"use client";
import { useState, useEffect } from "react";
import { ArrowUp } from "@phosphor-icons/react";

export function BackToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <div className="fixed bottom-4 right-4">
      {isVisible && (
        <button
          onClick={scrollToTop}
          title="Voltar ao topo"
          className="bg-blue-500 text-white p-2 rounded-full shadow-lg hover:bg-blue-700 transition-colors"
        >
          <ArrowUp size={24} />
        </button>
      )}
    </div>
  );
}
