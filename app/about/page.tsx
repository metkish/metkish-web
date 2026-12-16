'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { InstagramIcon, PinterestIcon } from '@/components/ui/social-icons';
import { INSTAGRAM_URL, PINTEREST_URL } from '@/lib/social-links';
import { ChapterHeading, Eyebrow, Statement, Paragraphs } from '@/components/ui/typography';

const LOGO_SRC = '/metkish-logo.png';
const SUITCASES_SRC = '/About/Four%20suitcases.jpg';
const AIRPORT_SRC = '/About/At%20the%20airport.jpeg';
const STADIUM_SRC = '/About/Football%20stadium.jpeg';

// Same fade-up-on-scroll rhythm used throughout the site (see TravelGallery):
// once-only, generous viewport threshold, no bounce or flashiness.
function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay }}
    >
      {children}
    </motion.div>
  );
}

export default function AboutPage() {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // On mobile the icon should shrink almost immediately on scroll
      // rather than waiting for half the viewport height, since a phone's
      // viewport height makes that threshold feel sluggish; desktop keeps
      // the original viewport-relative threshold.
      const isMobile = window.innerWidth < 768;
      setPastHero(window.scrollY > (isMobile ? 32 : window.innerHeight * 0.5));
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className='min-h-screen bg-[#faf9f6] dark:bg-black'>
      <div className='fixed top-0 left-0 w-full h-28 z-50 pointer-events-none backdrop-blur-md [mask-image:linear-gradient(to_bottom,black,transparent)]' />
      <Link
        href='/'
        aria-label='Back to homepage'
        className={`fixed top-4 left-4 z-50 cursor-pointer transition-all duration-300 rounded-full ${
          pastHero ? 'backdrop-blur-sm bg-white/40 dark:bg-black/40' : ''
        }`}
      >
        <Image
          src={LOGO_SRC}
          alt='Metkish logo'
          width={104}
          height={104}
          className={`rounded-full transition-all duration-300 ${
            pastHero
              ? 'w-11 h-11 sm:w-14 sm:h-14 opacity-70 hover:opacity-100'
              : 'w-[104px] h-[104px] opacity-100'
          }`}
          priority
        />
      </Link>

      {/* Hero — unchanged: this opening works, so it stays exactly as it was */}
      <section className='px-6 md:px-12 pt-36 md:pt-44 pb-10 md:pb-14 flex flex-col items-center text-center'>
        <Reveal className='max-w-2xl mx-auto flex flex-col items-center'>
          <Eyebrow>About</Eyebrow>
          <h1 className='mt-5 text-4xl sm:text-5xl md:text-6xl font-[family-name:var(--font-playfair)] font-medium text-black dark:text-white'>
            Behind the journeys.
          </h1>
          <p className='mt-6 max-w-xl text-base md:text-lg font-[family-name:var(--font-poppins)] text-black/80 dark:text-white/80'>
            I&apos;m Metka Kuzmič, the founder of Metkish. Whether I&apos;m
            travelling with my family, friends or as part of a larger
            group, planning and researching the journey is something I
            genuinely enjoy.
          </p>
        </Reveal>

        <Reveal
          delay={0.1}
          className='mt-14 md:mt-16 w-full flex flex-col items-center'
        >
          <div className='relative w-full max-w-sm sm:max-w-md md:max-w-lg aspect-[3595/4794] overflow-hidden rounded-[2px]'>
            <Image
              src={SUITCASES_SRC}
              alt='Four colourful suitcases lined up at home before a trip'
              fill
              sizes='(max-width: 768px) 90vw, 480px'
              className='object-cover transition-transform duration-300 hover:scale-105'
              priority
            />
          </div>
          <span className='mt-4 italic text-sm font-[family-name:var(--font-poppins)] text-black/60 dark:text-white/60'>
            Four suitcases. Countless plans.
          </span>
        </Reveal>
      </section>

      {/* It started with a missed flight */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>It started with a missed flight</ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                'In 2013, I surprised my husband with tickets to an FC Barcelona match. We were flying from Venice and, thinking we had plenty of time, decided to visit the city before our flight.',
                'Roadworks, a confused GPS and some very poor time management later, we missed it.',
                'Luckily, there was another flight that day. We bought new tickets and made it to Barcelona — running into the stadium just as the match was starting.',
                "We've been at the airport at least two hours early ever since.",
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className='mt-6 md:mt-8'>
          <Statement className='text-2xl md:text-3xl max-w-xl mx-auto'>
            Some travel lessons stay with you.
          </Statement>
        </Reveal>
      </section>

      {/* Somewhere along the way, I became the planner */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>Somewhere along the way, I became the&nbsp;planner</ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                'Later that year, we had booked a trip to Paris and London through a travel agency. When the agency cancelled the trip due to insufficient bookings, I decided to organise everything myself.',
                'It worked — mostly. Our London accommodation turned out to be a basement apartment that felt more like a bunker, and I barely slept.',
                'A few years later, I planned our first bigger family journey to the Seychelles entirely on my own.',
                'Over the years, planning became a natural part of travelling for me, whether with family or friends.',
                'I genuinely enjoy the part many people would rather skip: researching destinations, comparing flights, finding the right accommodation and figuring out how everything fits together.',
              ]}
            />
          </div>
        </Reveal>
      </section>

      {/* Airport photograph — an old, spontaneous family snapshot, not a
          polished shot. Landscape frame, modest width so it doesn't compete
          with the hero photo; no caption, no text over the image. */}
      <section className='px-6 md:px-12 py-10 md:py-12'>
        <Reveal className='w-full max-w-xl mx-auto flex flex-col items-center'>
          <div className='relative w-full aspect-[16/9] overflow-hidden rounded-[2px]'>
            <Image
              src={AIRPORT_SRC}
              alt='Two children sitting on suitcases at an airport, photographed from behind'
              fill
              sizes='(max-width: 768px) 90vw, 576px'
              className='object-cover'
            />
          </div>
          <span className='mt-4 italic text-sm font-[family-name:var(--font-poppins)] text-black/60 dark:text-white/60'>
            Little travellers, big adventures.
          </span>
        </Reveal>
      </section>

      {/* Comfort, not luxury — the most important idea on the page */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>Comfort, not luxury</ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                'When planning a trip, I prioritise comfort and convenience. Clean accommodation in a good location, convenient flights and reliable transport are worth paying more for.',
                'Over the years, experiences with remote airport car parks, long waits for taxis and impractical transport options have changed the way I plan.',
                "I share actual travel costs on Metkish to give you a realistic idea of what a trip costs and help you decide where it's worth spending more.",
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className='mt-6 md:mt-8'>
          <Statement className='text-2xl md:text-3xl max-w-2xl mx-auto'>
            Comfort isn&apos;t about luxury. It&apos;s about removing
            unnecessary stress.
          </Statement>
        </Reveal>
      </section>

      {/* We don't try to see everything anymore */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>We don&apos;t try to see everything anymore</ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                'We used to plan almost every day of a trip because we wanted to make the most of our time.',
                'Eventually, we realised we were sometimes making ourselves tired and grumpy instead.',
                'So I still plan. A lot. But the plan is now a framework, not a schedule.',
                "We leave room for slow mornings, tired days, spontaneous changes and simply deciding that we'd rather stay by the pool.",
                "I research before we leave so that once we're there, we can decide what we actually feel like doing.",
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className='mt-6 md:mt-8'>
          <Statement className='text-2xl md:text-3xl max-w-xl mx-auto'>
            I plan a lot so we don&apos;t have to plan much when we&apos;re
            there.
          </Statement>
        </Reveal>
      </section>

      {/* What looks easy online isn't always easy in real life */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>
            What looks easy online isn&apos;t always easy in real life
          </ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                'When we landed in the Seychelles with two small children and our luggage, we planned to take the local bus from the airport to the port. Online, it sounded simple.',
                'In reality, the bus was so crowded that getting ourselves inside would have been difficult enough, never mind the children and our luggage.',
                "Technically, the information we'd found was correct. Practically, it wasn't right for us.",
                'Today, AI makes finding ideas and planning easier than ever, and I use it too — including while creating this website. But I still check current information, compare options and do my own research.',
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className='mt-6 md:mt-8'>
          <Statement className='text-2xl md:text-3xl max-w-2xl mx-auto'>
            Knowing that something can be done isn&apos;t quite the same as
            knowing whether I&apos;d actually recommend doing it.
          </Statement>
        </Reveal>
      </section>

      {/* Football often comes with us — kept short on purpose, paired with
          the stadium photograph as a side-by-side editorial composition on
          desktop; stacks naturally on mobile. No card, no border, no
          football graphics — just the photo and the text. */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-3xl mx-auto'>
          <div className='flex flex-col md:flex-row md:items-center gap-8 md:gap-12'>
            <div className='w-full md:w-[42%] md:shrink-0'>
              <div className='relative w-full aspect-[3/4] overflow-hidden rounded-[2px]'>
                <Image
                  src={STADIUM_SRC}
                  alt='Watching a football match from the stands, photographed from behind'
                  fill
                  sizes='(max-width: 768px) 90vw, 320px'
                  className='object-cover'
                />
              </div>
              <span className='mt-4 block text-center italic text-sm font-[family-name:var(--font-poppins)] text-black/60 dark:text-white/60'>
                Football has taken us to some unforgettable places.
              </span>
            </div>
            <div className='w-full md:flex-1'>
              <ChapterHeading>Sometimes the experience is the destination</ChapterHeading>
              <div className='mt-6'>
                <Paragraphs
                  items={[
                    'Football matches, concerts and special events often find their way into my travel plans.',
                    "Sometimes they're part of the trip. Sometimes they're the reason for the trip in the first place.",
                    "Travelling isn't always about seeing famous places. Sometimes it's about being somewhere for a moment you've been looking forward to for months.",
                  ]}
                />
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* These aren't travel photographs. They're travel memories. — now on
          the same main text axis as every other section; no photo added
          here, the photographs already seen make the point. */}
      <section className='px-6 md:px-12 pt-10 pb-10 md:pt-12 md:pb-12'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>
            These aren&apos;t travel photographs. They&apos;re travel
            memories.
          </ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                "I'm not a photographer, and I don't travel to document everything.",
                "Most of the photographs here were taken with my phone simply because it's always with me — little pieces of our journeys I wanted to remember.",
                "Some turn out beautifully. Some don't. And many of our best moments were never photographed at all.",
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className='mt-6 md:mt-8'>
          <Statement className='text-2xl md:text-3xl max-w-xl mx-auto'>
            I&apos;d rather experience the trip than experience it through a
            camera.
          </Statement>
        </Reveal>
      </section>

      {/* Why this site exists — closing section */}
      <section className='px-6 md:px-12 pt-10 pb-12 md:pt-12 md:pb-[70px]'>
        <Reveal className='max-w-2xl mx-auto text-center'>
          <ChapterHeading>Why Metkish exists</ChapterHeading>
          <div className='mt-6 max-w-xl mx-auto'>
            <Paragraphs
              items={[
                "Metkish isn't a collection of perfect trips.",
                "It's a growing collection of real journeys, actual travel costs, practical guides and firsthand experiences.",
                "Some places amazed us. Others didn't. Some plans worked perfectly, while others taught me valuable lessons.",
                "I share these experiences to make independent travel easier for others — whether you're travelling as a couple, with family, friends or a group.",
                'Not to tell you how you should travel, but to help you make better-informed decisions and find your own way of travelling.',
              ]}
            />
          </div>
        </Reveal>
        <Reveal delay={0.1} className='mt-6 md:mt-8'>
          <Statement className='text-2xl md:text-3xl max-w-2xl mx-auto'>
            Real travel. Real experiences. Comfort first.
          </Statement>
        </Reveal>
      </section>

      <footer className='flex flex-col items-center px-8 py-10 md:py-12 bg-[#2a2a2a] text-white text-center'>
        {/* Logo, tagline and nav read as one tight unit — no gap between
            them (each row carries its own margin, never the parent, and
            none of them gets padding/min-height that would look like
            extra space). A clearly larger, separate gap then sets off the
            email address, the social icons, and the copyright line. */}
        <Image
          src={LOGO_SRC}
          alt='Metkish logo'
          width={240}
          height={240}
          className='w-[92px] md:w-[120px] h-auto -mt-8 md:-mt-9'
        />
        <p className='text-sm italic lowercase font-[family-name:var(--font-poppins)] font-medium text-white/70'>
          travel · memories · places worth remembering
        </p>
        <nav className='flex items-center gap-2 sm:gap-6'>
          <Link
            href='/#travels'
            className='inline-flex items-center px-2 text-sm font-[family-name:var(--font-poppins)] uppercase tracking-wide text-white/80 hover:text-white'
          >
            Travels
          </Link>
          <Link
            href='/#guides'
            className='inline-flex items-center px-2 text-sm font-[family-name:var(--font-poppins)] uppercase tracking-wide text-white/80 hover:text-white'
          >
            Behind the Trip
          </Link>
          <Link
            href='/about'
            aria-current='page'
            className='inline-flex items-center px-2 text-sm font-[family-name:var(--font-poppins)] uppercase tracking-wide text-white'
          >
            About
          </Link>
        </nav>
        <a
          href='mailto:info@metkish.com'
          className='inline-flex items-center px-2 text-sm font-[family-name:var(--font-poppins)] text-white/90 hover:text-white underline underline-offset-4'
        >
          info@metkish.com ↗
        </a>
        <div className='mt-3 flex items-center gap-5'>
          <a
            href={INSTAGRAM_URL}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Instagram'
            className='text-white/70 hover:text-white transition-colors'
          >
            <InstagramIcon className='h-5 w-5' />
          </a>
          <a
            href={PINTEREST_URL}
            target='_blank'
            rel='noopener noreferrer'
            aria-label='Pinterest'
            className='text-white/70 hover:text-white transition-colors'
          >
            <PinterestIcon className='h-5 w-5' />
          </a>
        </div>
        <p className='mt-8 md:mt-9 text-xs font-[family-name:var(--font-poppins)] text-white/40'>
          © {new Date().getFullYear()} Metkish
        </p>
      </footer>
    </div>
  );
}
