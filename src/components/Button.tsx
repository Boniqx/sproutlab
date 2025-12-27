"use client";

import React, { useRef } from "react";
import gsap from "gsap";

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  className = "", 
  variant = "primary" 
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);

  const onMouseEnter = () => {
    gsap.to(buttonRef.current, {
      scale: 1.05,
      y: -4,
      boxShadow: "0 10px 20px rgba(0,0,0,0.1)",
      duration: 0.3,
      ease: "back.out(1.7)"
    });
  };

  const onMouseLeave = () => {
    gsap.to(buttonRef.current, {
      scale: 1,
      y: 0,
      boxShadow: "0 4px 6px rgba(0,0,0,0.05)",
      duration: 0.3,
      ease: "power2.out"
    });
  };

  const variants = {
    primary: "bg-primary text-white",
    secondary: "bg-secondary text-white",
    outline: "border-2 border-primary text-primary hover:bg-primary/5"
  };

  return (
    <button
      ref={buttonRef}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      className={`px-8 py-4 rounded-3xl font-bold transition-shadow shadow-sm ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
