/* ══════════════════════════════════════════════════════
   config.js — konfigurimi i faqes
   Ndrysho vetëm këtu për datën, emrin ose ngjyrat.
   ══════════════════════════════════════════════════════ */

const NAME = 'Ariela';
const BIRTHDAY = { month: 12, day: 19 }; // muaj 1–12, ditë

const THEME_COLORS = ['#FF9EC4', '#FFD1E3', '#FFE07A', '#D8A7FF', '#FF7FA8'];
const CONFETTI_COLORS = [...THEME_COLORS, '#ffffff'];

const MAX_BALLOONS = 6;
const BALLOON_COLORS = ['#FF9EC4', '#FFB7D5', '#FF7FA8', '#FFD1E3', '#D8A7FF', '#FFE07A'];
const STORAGE_KEY = 'arielaPopCount';

const REDUCE_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
