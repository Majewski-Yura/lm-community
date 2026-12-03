import React from 'react';
import { HeroIntro } from './HeroIntro';
import { BenefitsSection, ExpertsSection, ParticipantsSection, TestimonialsSection } from './PeopleSections';
import { CalendarSection } from './CalendarSection';
import { CommunitySections, FoundersSection, GallerySection } from './CommunitySections';
import { EcosystemSection, JoinSection, SupportSection, ValuesSection } from './ClosingSections';
import { TariffSection } from './TariffSection';
import { BlogSection } from './BlogSections';
import { C } from '../content/store';
import { Footer } from './Footer';
import { useScrollReveal } from '../lib/scrollReveal';

interface HomePageProps {
  onNavigateAnchor: (href: string) => void;
  onOpenLegal: (slug: string) => void;
}

/** Главная страница сообщества: все секции + футер. */
export const HomePage: React.FC<HomePageProps> = ({ onNavigateAnchor, onOpenLegal }) => {
  useScrollReveal();

  return (
    <>
      <main>
        <HeroIntro onNavigateAnchor={onNavigateAnchor} />
        <CommunityStats />
        <ValuesSection />
        <SupportSection />
        <BenefitsSection />
        <ExpertsSection />
        <CalendarSection onNavigateAnchor={onNavigateAnchor} />
        <CommunitySections />
        <JoinSection />
        <ParticipantsSection />
        <TestimonialsSection />
        <TariffSection />
        <GallerySection />
        <FoundersSection />
        <EcosystemSection onNavigateAnchor={onNavigateAnchor} />
        <BlogSection onOpenLegal={onOpenLegal} />
        <SupportSection />
      </main>
      <Footer onNavigateAnchor={onNavigateAnchor} onOpenLegal={onOpenLegal} />
    </>
  );
};

const CommunityStats: React.FC = () => {
  const [events, ...otherStats] = C.stats.items;

  return (
    <section aria-labelledby="community-stats" className="bg-[#24211e] py-12 sm:py-[72px] lg:py-[100px] scroll-mt-20">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-5">
        <h2 id="community-stats" className="font-headline text-white text-[30px] sm:text-[36px] lg:text-[40px] font-medium leading-[1.1]">
          {C.stats.title}
        </h2>

        <div className="mt-7 sm:mt-10 grid gap-4 md:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] md:grid-rows-2">
          <article className="md:row-span-2 flex flex-col justify-center rounded-[20px] bg-[#f9cd60] bg-[radial-gradient(ellipse_at_top_right,#ffe39a,transparent_72%)] p-6 sm:p-8 lg:p-10 text-[#1b1814]">
            <h3 className="font-headline font-medium">
              <span className="block text-[60px] sm:text-[76px] lg:text-[108px] leading-none tracking-[-0.055em]">{events.value}</span>
              <span className="mt-3 block text-[23px] sm:text-[26px] lg:text-[30px] leading-[1.15]">{events.label}</span>
            </h3>
            <p className="mt-4 max-w-[34ch] text-[15px] sm:text-[16px] leading-[1.5] text-pretty">
              {events.description}
            </p>
          </article>

          {otherStats.map(({ value, label, description }, index) => (
            <article
              key={label}
              className={`grid items-center gap-4 rounded-[20px] border p-6 sm:p-8 md:col-start-2 lg:min-h-[158px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] ${
                index === 0 ? 'border-transparent bg-[#eee6d7] text-[#1b1814]' : 'border-[#dec69a]/30 bg-[#2d2925] text-white'
              }`}
            >
              <h3 className="font-headline font-medium">
                <span className={`block text-[45px] sm:text-[50px] leading-none tracking-[-0.045em] whitespace-nowrap ${index === 0 ? '' : 'text-[#f9cd60]'}`}>{value}</span>
                <span className="mt-2 block text-[18px] sm:text-[20px] leading-[1.2]">{label}</span>
              </h3>
              <p className={`max-w-[34ch] text-[15px] leading-[1.5] text-pretty ${index === 0 ? 'text-[#3c3836]' : 'text-[#dec69a]'}`}>
                {description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
