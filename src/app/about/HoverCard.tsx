'use client';
import React, { useState } from 'react';

interface HoverCardProps {
  children: React.ReactNode;
  className?: string;
  baseStyle?: React.CSSProperties;
  hoverStyle?: React.CSSProperties;
}

export function HoverCard({ children, className = '', baseStyle = {}, hoverStyle = {} }: HoverCardProps) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className={className}
      style={{ ...baseStyle, ...(hovered ? hoverStyle : {}) }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {children}
    </div>
  );
}