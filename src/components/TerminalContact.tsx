import React, { useState } from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const TerminalContact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const email = "assma.boutezrout@gmail.com";

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  return (
    <section id="contact" className="py-24 max-w-4xl mx-auto px-4">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">/Initialize_Contact</h2>
        <p className="text-xl font-medium text-muted">
          Open a direct channel.
        </p>
      </div>

      <div className="brutal-window brutal-shadow-lg max-w-3xl mx-auto">
        {/* Terminal Header */}
        <div className="brutal-window-header bg-termPrompt border-b-2 border-charcoal text-charcoal">
          <div className="flex gap-2">
            <div className="brutal-window-dot bg-charcoal"></div>
            <div className="brutal-window-dot bg-charcoal"></div>
            <div className="brutal-window-dot bg-charcoal"></div>
          </div>
          <span className="flex-1 text-center">guest@portfolio: ~ (bash)</span>
        </div>

        {/* Terminal Body */}
        <div className="bg-termBg p-6 md:p-8 font-mono text-sm md:text-base terminal-scroll overflow-x-auto min-h-[300px] flex flex-col transition-colors duration-300">
          <div className="text-termCmd mb-4">
            <span className="text-primary font-bold">guest@portfolio</span>:<span className="text-[#3b82f6]">~</span>$ cat contact.json
          </div>

          <div className="text-[#F2F2F2] pl-4 space-y-2 mb-8">
            <div className="text-[#A855F7]">{'{'}</div>

            <div className="pl-4 flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-termCmd">"email"</span>:
              <a
                href={`mailto:${email}`}
                className="text-primary hover:bg-termCmd hover:text-charcoal px-1 -mx-1 transition-colors"
              >
                "{email}"
              </a>,
            </div>

            <div className="pl-4 flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-termCmd">"github"</span>:
              <a
                href="https://github.com/ma44ass"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:bg-termCmd hover:text-charcoal px-1 -mx-1 transition-colors"
              >
                "github.com/ma44ass"
              </a>,
            </div>

            <div className="pl-4 flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="text-termCmd">"linkedin"</span>:
              <a
                href="https://linkedin.com/in/assmaboutezrout"
                target="_blank"
                rel="noreferrer"
                className="text-primary hover:bg-termCmd hover:text-charcoal px-1 -mx-1 transition-colors"
              >
                "linkedin.com/in/assmaboutezrout"
              </a>
            </div>

            <div className="text-[#A855F7]">{'}'}</div>
          </div>

          <div className="text-termCmd mb-6 flex items-center gap-2">
            <span className="text-primary font-bold">guest@portfolio</span>:<span className="text-[#3b82f6]">~</span>$
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="inline-block w-3 h-5 bg-termCmd translate-y-1"
            />
          </div>

          <div className="mt-auto border-t-2 border-charcoal/30 pt-6 flex justify-end">
            <button
              onClick={handleCopyEmail}
              className="brutal-btn bg-primary text-sm py-2 px-4 shadow-retro-sm"
            >
              {copied ? (
                <>Copied! <Check size={16} /></>
              ) : (
                <>Copy Email <Copy size={16} /></>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TerminalContact;
