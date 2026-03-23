import React from "react";

export function Card({ children, className = "" }) {
  return (
    <div className={`rounded-2xl border bg-white p-4 shadow-sm ${className}`}>
      {children}
    </div>
  );
}

export function CardHeader({ children }) {
  return <div className="mb-2">{children}</div>;
}

export function CardTitle({ children }) {
  return <h3 className="text-lg font-bold text-gray-800">{children}</h3>;
}

export function CardDescription({ children }) {
  return <p className="text-sm text-gray-500">{children}</p>;
}

export function CardContent({ children }) {
  return <div className="mt-2">{children}</div>;
}

export function CardFooter({ children }) {
  return <div className="mt-4 flex justify-end">{children}</div>;
}

