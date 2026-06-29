import React from 'react';

interface OSWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export const OSWindow: React.FC<OSWindowProps> = ({ title, children, className = '' }) => {
  return (
    <div className={`brutal-window ${className}`}>
      {/* Title Bar */}
      <div className="brutal-window-header justify-between">
        <div className="flex gap-2">
          <div className="brutal-window-dot bg-[#FF5F56]"></div>
          <div className="brutal-window-dot bg-[#FFBD2E]"></div>
          <div className="brutal-window-dot bg-[#27C93F]"></div>
        </div>
        <span className="font-mono text-sm font-bold">{title}</span>
        <div className="w-12"></div>
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col bg-card">
        {children}
      </div>
    </div>
  );
};
