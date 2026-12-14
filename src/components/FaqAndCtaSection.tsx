import React, { useState } from "react";
import { ArrowRight, Plus, Minus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { STUDIO_FAQ } from "../data/portfolioData";

interface FaqAndCtaSectionProps {
  onCollaborate: () => void;
}

export const FaqAndCtaSection: React.FC<FaqAndCtaSectionProps> = ({ onCollaborate }) => {
  const [openIdx, setOpenIdx] = useState<number>(0);

  return (
    <>
      {/* FAQ Split Section (video 00:29-00:31) */}
      <section
        className="w-full bg-studio-dots py-16 lg:py-20 overflow-x-clip"
        aria-label="Frequently Asked Questions"
      >
        <div className="max-w-[1140px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#0F0F0F]/15 bg-white px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]">
              <span className="text-[#FF4D9D]" aria-hidden="true">
                ✳
              </span>
              <span>FAQ</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl text-[#0F0F0F] tracking-[-0.04em] leading-[1.0] mt-4">
              Questions?
              <br />
              <span className="text-[#827C78]">Good.</span>
            </h2>
            <p className="mt-3 text-sm text-[#6E6767]">A few answers before we get started.</p>

            {/* The Human Side Card matching video 00:29 */}
            <div className="mt-8 rounded-3xl border border-[#0F0F0F]/18 bg-white p-6 shadow-xs">
              <div className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#FF4D9D]">
                ✳ THE HUMAN SIDE
              </div>
              <h3 className="font-display text-xl text-[#0F0F0F] mt-2">More on your mind?</h3>
              <p className="text-xs sm:text-sm text-[#6E6767] mt-1.5 leading-relaxed">
                Every good project starts with a conversation. Tell me what you&apos;re thinking.
              </p>

              <div className="mt-5 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={onCollaborate}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF4D9D] hover:bg-[#0F0F0F] text-[#0F0F0F] hover:text-[#FFFBF5] border border-[#0F0F0F] px-4 py-2 text-xs font-bold transition-colors cursor-pointer"
                >
                  <span>Let&apos;s talk</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <div className="w-10 h-10 rounded-full border border-[#0F0F0F] bg-[#DDF35B] overflow-hidden shrink-0">
                  <img
                    src="/assets/spikey-portrait.png"
                    alt="Spikey"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Numbered FAQ with Acid Lime Answer Box */}
          <motion.div
            initial={{ opacity: 0, x: 22 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 rounded-3xl border border-[#0F0F0F]/20 bg-white p-6 sm:p-8 shadow-xs"
          >
            <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#827C78] pb-4 border-b border-[#0F0F0F]/10">
              <span>GOOD TO KNOW</span>
              <span className="tabular-nums font-bold text-[#0F0F0F]">04 QUESTIONS</span>
            </div>

            <div className="divide-y divide-[#0F0F0F]/10">
              {STUDIO_FAQ.map((item, idx) => {
                const isOpen = openIdx === idx;
                return (
                  <div key={item.num} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-4 text-left cursor-pointer group"
                    >
                      <div className="flex items-baseline gap-3.5">
                        <span className="font-mono-ui text-[11px] text-[#827C78] tabular-nums">
                          {item.num}
                        </span>
                        <span className="font-display text-base sm:text-lg text-[#0F0F0F] group-hover:text-[#FF4D9D] transition-colors">
                          {item.question}
                        </span>
                      </div>
                      <span className="w-7 h-7 rounded-full border border-[#0F0F0F]/15 flex items-center justify-center shrink-0 text-[#0F0F0F] group-hover:bg-[#DDF35B] transition-colors">
                        {isOpen ? <Minus className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-3 rounded-2xl border border-[#0F0F0F]/20 bg-[#DDF35B] p-4 sm:p-5">
                            <div className="font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]/65 mb-1">
                              A / MY TAKE
                            </div>
                            <p className="text-xs sm:text-sm text-[#0F0F0F] font-medium leading-relaxed">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Rounded Dark "Let's make it matter." Box with Pink "Your next big idea." Card (video 00:30-00:32) */}
      <section
        className="w-full bg-studio-dots pb-16 lg:pb-24 px-4 sm:px-8 overflow-x-clip"
        aria-label="Start a project"
      >
        <motion.div
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-[1140px] mx-auto rounded-[32px] bg-[#0F0F0F] text-[#FFFBF5] p-8 sm:p-12 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-[0_24px_60px_rgba(15,15,15,0.22)]"
        >
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/8 px-3 py-1 font-mono-ui text-[10px] uppercase tracking-[0.14em] text-white">
              <span className="text-[#FF4D9D]" aria-hidden="true">
                ✳
              </span>
              <span>OPEN FOR PROJECTS</span>
            </div>

            <h2 className="font-display text-4xl sm:text-5xl lg:text-[56px] text-[#FFFBF5] tracking-[-0.04em] leading-[0.98] mt-4">
              Let&apos;s make
              <br />
              <span className="text-[#DDF35B]">it matter.</span>
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-white/70 max-w-[44ch] leading-relaxed">
              Have an idea worth exploring? Let&apos;s turn it into something thoughtful, useful
              and unforgettable.
            </p>

            <button
              type="button"
              onClick={onCollaborate}
              className="mt-7 inline-flex items-center gap-3 rounded-full bg-white hover:bg-[#DDF35B] text-[#0F0F0F] font-bold text-xs sm:text-sm pl-5 pr-2 py-2 transition-colors cursor-pointer"
            >
              <span>Start a project</span>
              <span className="w-7 h-7 rounded-full bg-[#FF4D9D] text-white flex items-center justify-center">
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </button>
          </div>

          <div className="lg:col-span-5">
            {/* Vibrant Hot Pink Card matching video 00:31 */}
            <motion.div
              whileHover={{ rotate: 0, y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 20 }}
              className="rounded-3xl bg-[#FF4D9D] text-[#0F0F0F] p-6 sm:p-7 border-2 border-[#0F0F0F] rotate-[1.5deg] shadow-[6px_6px_0_#DDF35B]"
            >
              <div className="flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]/75 pb-3 border-b border-[#0F0F0F]/15">
                <span>OPEN FOR WORK</span>
                <span className="tabular-nums font-bold">NO. 001</span>
              </div>

              <div className="mt-5 font-mono-ui text-xs text-[#0F0F0F]" aria-hidden="true">
                ✳
              </div>

              <h3 className="font-display text-2xl sm:text-3xl text-[#0F0F0F] mt-2 tracking-tight">
                Your next big idea.
              </h3>
              <p className="text-xs sm:text-sm text-[#0F0F0F]/80 mt-2 leading-relaxed">
                Share your goals, your vision and what you&apos;d like to create.
              </p>

              <button
                type="button"
                onClick={onCollaborate}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#0F0F0F] hover:bg-[#DDF35B] text-[#FFFBF5] hover:text-[#0F0F0F] font-semibold text-xs px-5 py-2.5 transition-colors cursor-pointer"
              >
                <span>Tell me about it</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <div className="mt-6 pt-3 border-t border-[#0F0F0F]/15 flex items-center justify-between font-mono-ui text-[10px] uppercase tracking-[0.14em] text-[#0F0F0F]/75">
                <span>CHENNAI · WORLDWIDE</span>
                <span aria-hidden="true">✦</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>
    </>
  );
};
