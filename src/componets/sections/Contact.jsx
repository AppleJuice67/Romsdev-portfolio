import { RevealOnScroll } from "../RevealOnScroll";
import { Mail, Linkedin } from "lucide-react";

export const Contact = () => {
  return (
    <section
      id="contact"
      className="min-h-screen flex items-center justify-center py-20"
    >
      <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
            Contact Me
          </h2>

          <p className="text-gray-400 mb-8">
            Get In Touch
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            {/* Gmail Button */}
            <a
              href="https://mail.google.com/"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 
              hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] 
              transition-all bg-blue-500/10 text-blue-400"
            >
              <Mail className="w-5 h-5" />
              rmmllaman@gmail.com
            </a>

            {/* LinkedIn Button */}
            <a
              href="https://www.linkedin.com/in/rommel-laman-5268a531a/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 rounded-xl border border-white/20 
              hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] 
              transition-all bg-blue-500/10 text-blue-400"
            >
              <Linkedin className="w-5 h-5" />
              LinkedIn
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};