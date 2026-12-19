'use client';
import { useState, useEffect } from 'react';
import { IPokemon } from '@/types/pokemon';
import Sidebar from '@/layout/Sidebar';
import Footer from '@/layout/Footer';
import Pokedex from '@/features/pokedex/Pokedex';
import CursorSpotlight from '@/components/CursorSpotlight';
import GoToTop from '@/layout/GoToTop';
import MobileNav from '@/layout/MobileNav';

const SECTION_IDS = ['about', 'experience', 'projects', 'organizations'] as const;

interface PortfolioShellProps {
  children: React.ReactNode;
}

export default function PortfolioShell({ children }: PortfolioShellProps) {
  const [activeLink, setActiveLink] = useState<string>('about');
  const [openPokedex, setOpenPokedex] = useState(false);
  const [pokemon, setPokemon] = useState<IPokemon[]>();

  // Preserved Pokédex easter egg data fetch (kept as-is per user request)
  useEffect(() => {
    const controller = new AbortController();
    const fetchPokemon = async () => {
      try {
        const responses = await Promise.all(
          Array.from({ length: 151 }, (_, i) =>
            fetch(`https://pokeapi.co/api/v2/pokemon/${i + 1}/`, { signal: controller.signal }).then(
              (r) => r.json()
            )
          )
        );
        setPokemon(
          responses.map((data) => ({
            id: data.id,
            abilities: data.abilities,
            name: data.name,
            types: data.types,
            sprites: data.sprites,
            stats: data.stats,
          }))
        );
      } catch (err) {
        if ((err as Error).name !== 'AbortError') console.error('Failed to fetch Pokémon:', err);
      }
    };
    fetchPokemon();
    return () => controller.abort();
  }, []);

  // IntersectionObserver scrollspy with top/bottom & initial hash guards
  useEffect(() => {
    const initialHash = window.location.hash.replace('#', '');
    if (SECTION_IDS.includes(initialHash as (typeof SECTION_IDS)[number])) {
      setActiveLink(initialHash);
    }

    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) return;

    const visibleMap = new Map<string, boolean>();

    const updateActive = () => {
      if (window.scrollY < 80) {
        setActiveLink('about');
        return;
      }
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
      if (nearBottom) {
        setActiveLink(SECTION_IDS[SECTION_IDS.length - 1]);
        return;
      }
      for (const id of SECTION_IDS) {
        if (visibleMap.get(id)) {
          setActiveLink(id);
          return;
        }
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }
        updateActive();
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', updateActive, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', updateActive);
    };
  }, []);

  return (
    <div
      id="top"
      className="min-h-screen bg-gradient-to-br from-indigo-950 to-slate-950 text-slate-400"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-md focus:bg-teal-300 focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-slate-950 focus:shadow-lg"
      >
        Skip to content
      </a>

      <CursorSpotlight />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-10 md:px-12 md:py-16 lg:flex lg:justify-between lg:gap-12 lg:px-16 lg:py-0 xl:px-24">
        <Sidebar activeLink={activeLink} onNameClick={() => setOpenPokedex(true)} />

        <div className="pt-12 pb-28 lg:w-[54%] lg:py-20">
          <main id="main-content" className="space-y-20 lg:space-y-28">
            {children}
          </main>
          <Footer />
        </div>
      </div>

      <GoToTop />
      <MobileNav activeLink={activeLink} />
      <Pokedex open={openPokedex} onClose={() => setOpenPokedex(false)} pokemonData={pokemon} />
    </div>
  );
}
