import React from "react";

export function cleanErrorMessage(err) {
  if (!err) return "";
  let msg = err.toString();
  
  // Remove "Error: " prefix if present
  msg = msg.replace(/^Error:\s*/i, "");
  
  // Remove common studio prefixes
  msg = msg.replace(/^Failed to execute workflow:\s*/i, "");
  msg = msg.replace(/^API Request Failed:\s*/i, "");
  msg = msg.replace(/^Poll Failed:\s*/i, "");
  msg = msg.replace(/^Generation failed:\s*/i, "");
  msg = msg.replace(/^Workflow failed:\s*/i, "");
  
  // Match patterns like "403 - " or "403 Forbidden - " at the start
  // This handles "403 - Message" and also "Failed to execute: 403 - Message" 
  // because we already stripped the prefix above.
  msg = msg.replace(/^\d{3}\s*(?:[A-Za-z]+\s*)*-\s*/, "");
  
  // Try to parse as JSON if it looks like it
  if (msg.trim().startsWith('{')) {
    try {
      const json = JSON.parse(msg);
      if (json.detail) return json.detail;
      if (json.message) return json.message;
      if (json.error) return json.error;
    } catch (e) {
      // Not valid JSON or no standard fields
    }
  }
  
  return msg;
}

export default function ErrorModal({ error, onClose, title = "Alert" }) {
  if (!error) return null;

  const message = cleanErrorMessage(error);

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-300" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative w-full max-w-sm bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in slide-in-from-bottom-4 duration-300">
        {/* Top Glow Accent */}
        <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-red-500/50 to-transparent" />
        
        <div className="p-8 flex flex-col items-center text-center">
          {/* Icon Container */}
          <div className="mb-6 relative">
            <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 relative z-10">
              <svg
                width="32"
                height="32"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
            </div>
            {/* Animated Glow Rings */}
            <div className="absolute inset-0 bg-red-500/20 rounded-full animate-ping opacity-20" />
            <div className="absolute inset-[-4px] border border-red-500/10 rounded-full" />
          </div>

          <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-3">
            {title}
          </h3>
          
          <p className="text-white/60 text-[13px] leading-relaxed mb-8">
            {message}
          </p>

          <button
            onClick={onClose}
            className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs font-bold text-white transition-all active:scale-95"
          >
            Dismiss
          </button>
        </div>
        
        {/* Subtle Bottom Decoration */}
        <div className="h-1 bg-gradient-to-r from-red-500/20 via-transparent to-red-500/20 opacity-30" />
      </div>
    </div>
  );
}
