import { motion } from 'framer-motion';
import { Shield, Sparkles, Camera, Smile, Heart } from 'lucide-react';
import { SPECIAL_CARDS } from '../data/memories';

const ICONS = {
  shield: Shield,
  sparkles: Sparkles,
  camera: Camera,
  smile: Smile,
  heart: Heart,
};

export default function SpecialCards() {
  return (
    <section
      id="special"
      className="paper-grain relative bg-[#F5EFE5] py-16 sm:py-28 lg:py-32 px-4 sm:px-10 lg:px-16 overflow-x-clip"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.header
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-12 sm:mb-20 max-w-2xl text-center px-2"
        >
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#8B5E5E] mb-4">
            Heartfelt Birthday Wishes
          </p>
          <h2 className="font-serif text-[2.2rem] sm:text-5xl font-light text-[#26364A] text-balance">
            Why You Are Special
          </h2>
          <p className="mt-4 font-serif italic text-lg sm:text-xl text-[#26364A]/72 text-balance">
            No list could ever hold it all, but these five always come first.
          </p>
          <div className="mx-auto mt-6 h-px w-20 bg-[#B69A65]/75" />
        </motion.header>

        {/* Responsive layout: 1 col mobile -> 2 col tablet -> balanced 3+2 desktop */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 lg:gap-8">
          {SPECIAL_CARDS.map((card, index) => {
            const Icon = ICONS[card.icon] || Heart;
            const spanClass =
              index < 3
                ? 'lg:col-span-2'
                : index === 3
                  ? 'lg:col-span-2 lg:col-start-2'
                  : 'sm:col-span-2 sm:max-w-md sm:mx-auto sm:w-full lg:max-w-none lg:mx-0 lg:col-span-2 lg:col-start-4';

            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                whileHover={{ y: -6 }}
                transition={{
                  duration: 0.75,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`group relative flex flex-col justify-between bg-[#FFFFFF] p-6 sm:p-8 lg:p-9 border border-[#D8C3A5]/55 shadow-[0_18px_40px_-28px_rgba(38,54,74,0.28)] transition-shadow duration-400 hover:shadow-[0_26px_52px_-26px_rgba(38,54,74,0.34)] ${spanClass}`}
              >
                {/* Delicate top gold accent bar */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-8 right-8 h-[2px] scale-x-0 bg-[#B69A65] transition-transform duration-500 origin-left group-hover:scale-x-100"
                />

                <div>
                  <div className="mb-7 flex items-center justify-between">
                    <span
                      className="flex h-12 w-12 items-center justify-center rounded-full border border-[#D8C3A5]/80 bg-[#F5EFE5] transition-colors duration-300 group-hover:bg-[#26364A] group-hover:border-[#26364A]"
                      style={{ color: card.accent }}
                    >
                      <Icon
                        className="h-5 w-5 transition-colors duration-300 group-hover:text-[#F5EFE5]"
                        strokeWidth={1.6}
                      />
                    </span>
                    <span className="font-serif italic text-lg text-[#B69A65]/80">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-serif text-2xl sm:text-[26px] font-normal leading-snug text-[#26364A]">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#26364A]/72">
                    {card.subtitle}
                  </p>
                </div>

                <div className="mt-8 h-px w-10 bg-[#D8C3A5] transition-all duration-400 group-hover:w-16 group-hover:bg-[#B69A65]" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
