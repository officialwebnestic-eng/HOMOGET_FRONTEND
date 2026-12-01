import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ShieldCheck, Gem, MapPin, Compass, Briefcase,
  ArrowUpRight, Target, Users2, FileText, Scale, Landmark,
  ChevronDown, HelpCircle, Info, Globe, Star, X
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { content } from '../../helpers/AboutHelpers';
import {
  balwinderSinghTeamLeader,
  chhayaNamaPropertyConsultant,
  dharamPalPropertyConsultant,
  harwinderLalPropertyConsultant,
  husanLalSalesDirector,
  pragyaRajyaguruChiefOperatingOfficer,
} from '../../ExportImages';

/* ============================================================
   ANIMATION VARIANTS
   ============================================================ */
const sectionVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } }
};

const containerVariant = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.04 }
  }
};

const cardVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] }
  }
};

/* ============================================================
   WORD CAP HELPER (50 words max on card front)
   ============================================================ */
const limitWords = (text, maxWords = 50) => {
  if (!text) return '';
  const words = text.trim().split(/\s+/);
  if (words.length <= maxWords) return text;
  return `${words.slice(0, maxWords).join(' ')}...`;
};

/* ============================================================
   TEAM DATA
   ============================================================ */
const TEAM_MEMBERS = [
  {
    name: 'Husan Lal',
    role: 'Sales Director',
    image: husanLalSalesDirector,
    objectPosition: 'center 15%',
    description:
      'Results-driven Sales Director leading from the front with strategic execution, clear communication, and team empowerment. Focused on driving sales performance, building lasting client relationships, and consistently exceeding ambitious business targets across Dubai\'s competitive real estate landscape.',
    achievements: ['Sales Leadership', 'Strategic Growth', 'Team Mentorship'],
    location: 'Dubai, UAE',
  },
  {
    name: 'Pragya Rajyaguru',
    role: 'Chief Operating Officer',
    image: pragyaRajyaguruChiefOperatingOfficer,
    objectPosition: 'center 20%',
    description:
      'Strategic Chief Operating Officer overseeing daily operations, streamlining processes, and ensuring seamless execution across all departments. Drives operational excellence, cross-team coordination, and scalable systems that empower HomoGet\'s consultants to deliver exceptional client outcomes.',
    achievements: ['Operations Strategy', 'Process Optimization', 'Team Enablement'],
    location: 'Dubai, UAE',
  },
  {
    name: 'Balwinder Singh',
    role: 'Team Leader',
    image: balwinderSinghTeamLeader,
    objectPosition: 'center 12%',
    description:
      'Action-oriented Team Leader who believes in strong communication, teamwork, and decisive execution. Leads by example to support the team, push performance boundaries, and deliver measurable impact on every project.',
    achievements: ['Team Building', 'Client Relations', 'Target Driven'],
    location: 'Dubai, UAE',
  },
  {
    name: 'Harwinder Lal',
    role: 'Property Consultant',
    image: harwinderLalPropertyConsultant,
    objectPosition: 'center 15%',
    description:
      'Professional Property Consultant grounded in market knowledge, transparent communication, and client-first values. Specializes in identifying the right properties, reading market trends, and negotiating effectively to help clients make confident real estate decisions.',
    achievements: ['Market Analysis', 'Negotiation', 'Client Trust'],
    location: 'Dubai, UAE',
  },
  {
    name: 'Dharam Pal',
    role: 'Property Consultant',
    image: dharamPalPropertyConsultant,
    objectPosition: 'center 15%',
    description:
      'Client-focused Property Consultant committed to honest guidance, meaningful connections, and delivering the right property solutions. Helps clients uncover valuable opportunities and turn their real estate ambitions into reality.',
    achievements: ['Honest Guidance', 'Opportunity Scouting', 'Deal Closing'],
    location: 'Dubai, UAE',
  },
  {
    name: 'Chhaya Nama',
    role: 'Property Consultant',
    image: chhayaNamaPropertyConsultant,
    objectPosition: 'center 20%',
    description:
      'Dedicated Property Consultant with a passion for Dubai\'s real estate market. Builds strong relationships, understands client needs deeply, and delivers tailored property solutions with professionalism and clear communication.',
    achievements: ['Relationship Building', 'Client Care', 'Excellence'],
    location: 'Dubai, UAE',
  },
];

/* ============================================================
   FAQ ITEM
   ============================================================ */
const FaqItem = ({ question, answer, isOpen, onClick, isDark }) => (
  <div className={`border-b ${isDark ? 'border-white/10' : 'border-slate-200'} last:border-0`}>
    <button
      onClick={onClick}
      className="w-full py-6 flex items-center justify-between gap-4 text-start group"
    >
      <span className={`text-base md:text-lg font-bold ${isDark ? 'text-white' : 'text-slate-900'} group-hover:text-amber-500 transition-colors`}>
        {question}
      </span>
      <motion.div animate={{ rotate: isOpen ? 180 : 0 }} className="text-amber-500 shrink-0">
        <ChevronDown size={20} />
      </motion.div>
    </button>
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="overflow-hidden"
        >
          <p className="pb-6 text-slate-500 leading-relaxed text-sm md:text-base">{answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

/* ============================================================
   RESPONSIVE TEAM MEMBER MODAL POPUP
   ============================================================ */
const TeamMemberModal = ({ member, onClose, isDark }) => {
  useEffect(() => {
    if (!member) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [member, onClose]);

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-xs overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-xl sm:max-w-2xl max-h-[88vh] overflow-y-auto rounded-none border my-auto ${
              isDark
                ? 'bg-slate-900 text-white border-white/15'
                : 'bg-white text-slate-900 border-slate-200'
            }`}
          >
            {/* Top Modal Bar */}
            <div
              className={`sticky top-0 z-20 flex items-center justify-between px-4 sm:px-6 py-3 border-b ${
                isDark
                  ? 'bg-slate-950/95 border-white/10'
                  : 'bg-slate-50/95 border-slate-200'
              }`}
            >
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-500">
                Team Profile
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close member details"
                className="w-8 h-8 rounded-none bg-slate-900 text-white dark:bg-white/10 flex items-center justify-center hover:bg-amber-500 hover:text-black transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Responsive Modal Content */}
            <div className="grid grid-cols-1 sm:grid-cols-12">
              <div className="sm:col-span-5 h-64 sm:h-auto sm:min-h-[320px] overflow-hidden bg-slate-900 border-b sm:border-b-0 sm:border-r border-slate-200 dark:border-white/10">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    style={{ objectPosition: member.objectPosition || 'center 15%' }}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-4xl font-bold text-amber-500">
                      {member.name.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                )}
              </div>

              <div className="sm:col-span-7 p-5 sm:p-7 flex flex-col justify-between space-y-5">
                <div className="space-y-3">
                  <p className="text-amber-500 font-semibold uppercase text-xs tracking-[0.18em]">
                    {member.role}
                  </p>
                  <h3 id="member-modal-title" className="text-xl sm:text-2xl font-bold tracking-tight">
                    {member.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <Globe size={13} className="text-amber-500 shrink-0" />
                    <span>{member.location}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300 pt-2">
                    {member.description}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-slate-200 dark:border-white/10">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-slate-400 mb-2">
                      Core Strengths
                    </p>
                    <div className="flex flex-wrap gap-1.5 sm:gap-2">
                      {member.achievements.map((ach, idx) => (
                        <span
                          key={idx}
                          className={`inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1 rounded-none text-xs font-medium border ${
                            isDark
                              ? 'bg-white/5 border-white/10 text-slate-200'
                              : 'bg-slate-50 border-slate-200 text-slate-700'
                          }`}
                        >
                          <Star size={11} className="text-amber-500 fill-amber-500 shrink-0" />
                          {ach}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="w-full py-3 rounded-none bg-amber-500 text-black font-bold uppercase text-xs tracking-widest hover:bg-amber-400 transition-colors"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

/* ============================================================
   TEAM CARD — FULL PHOTO, NO HEADER TAG, 50-WORD CAP + CORE STRENGTHS
   ============================================================ */
const TeamCard = ({ member, isDark, onSelectMember }) => {
  const cardText = limitWords(
    `${member.name} (${member.role}) — ${member.description}`,
    15
  );



  return (
    <motion.article
      variants={cardVariant}
      itemScope
      itemType="https://schema.org/Person"
      className={`rounded-none overflow-hidden h-full flex flex-col border transition-colors duration-300 ${
        isDark
          ? 'bg-slate-900/75 border-white/10 hover:border-amber-500'
          : 'bg-white border-slate-200 hover:border-amber-500'
      }`}
    >
      {/* FULL CARD PHOTO — No tag/badge on header */}
      <div className="relative w-full aspect-[4/4] sm:aspect-[4/3.6] overflow-hidden bg-slate-900">
        {member.image ? (
          <img
            src={member.image}
            alt={`${member.name} — ${member.role} at HomoGet Dubai`}
            loading="lazy"
            itemProp="image"
            style={{ objectPosition: member.objectPosition || 'center 15%' }}
            className="w-full h-full object-cover transition-transform duration-500 ease-out hover:scale-103"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="text-4xl font-bold text-amber-500">
              {member.name.split(' ').map((n) => n[0]).join('')}
            </span>
          </div>
        )}
      </div>

      {/* CARD CONTENT — Capped to 50 words + Core Strengths */}
      <div className="p-5 sm:p-6 flex flex-col flex-grow justify-between space-y-4">
        <div className="space-y-3">
          <div>
            <p
              className="text-amber-500 font-semibold uppercase text-[11px] tracking-[0.16em]"
              itemProp="jobTitle"
            >
              {member.role}
            </p>
            <h3
              className={`text-xl font-bold tracking-tight mt-0.5 ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}
              itemProp="name"
            >
              {member.name}
            </h3>
          </div>

          <p
            className={`text-sm leading-relaxed ${
              isDark ? 'text-slate-300' : 'text-slate-600'
            }`}
            itemProp="description"
          >
            {cardText}
          </p>

          {/* Core Strengths on Card Front */}
          <div className="pt-1">
            <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-2">
              Core Strengths
            </p>
            <div className="flex flex-wrap gap-1.5">
              {member.achievements.map((ach, idx) => (
                <span
                  key={idx}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-none text-[11px] font-medium border ${
                    isDark
                      ? 'bg-white/[0.04] border-white/10 text-slate-200'
                      : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}
                >
                  <Star size={10} className="text-amber-500 fill-amber-500 shrink-0" />
                  {ach}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
            <Globe size={13} className="text-amber-500 shrink-0" />
            <span itemProp="address">{member.location}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelectMember(member)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-none bg-amber-500 text-black font-bold uppercase text-[11px] tracking-widest hover:bg-amber-400 transition-colors shrink-0"
          >
            More <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </motion.article>
  );
};

/* ============================================================
   MAIN COMPONENT
   ============================================================ */
const AboutUs = () => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  const [lang, setLang] = useState('en');
  const [openFaq, setOpenFaq] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const t = content[lang];

  return (
    <main className={`min-h-screen ${isDark ? 'bg-slate-950 text-white' : 'bg-white text-slate-900'}`}>


      {/* ========== 1. HERO SECTION ========== */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=2000&q=80"
            className="w-full h-full object-cover grayscale-[30%]"
            alt="Dubai Skyline — HomoGet Real Estate"
          />
          <div className={`absolute inset-0 bg-gradient-to-b ${isDark ? 'from-slate-950/90 via-slate-950/60 to-slate-950' : 'from-white/90 via-white/60 to-white'}`} />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10 w-full">
          <div className="flex justify-end mb-16">
            <div className="flex bg-white/10 backdrop-blur-xl p-1 rounded-none border border-white/20">
              {['en', 'hi', 'ar'].map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-label={`Switch language to ${l}`}
                  className={`px-6 py-2 rounded-none text-[10px] font-black uppercase transition-all ${
                    lang === l ? 'bg-amber-500 text-black' : 'text-slate-400 hover:text-amber-500'
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <motion.div initial="hidden" animate="visible" variants={sectionVariant} className="max-w-4xl space-y-8 text-start">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-none bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold uppercase tracking-widest">
              <Gem size={14} /> {t.heroTag}
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-black tracking-tighter leading-[0.95]">
              {t.heroTitle} <br />
              <span className="italic font-serif font-light text-amber-600">{t.heroSkyline}</span> <br />
              {t.heroOfTrust}
            </h1>
            <p className="text-base md:text-lg text-slate-800 dark:text-slate-300 max-w-2xl leading-relaxed">{t.heroPara}</p>
            <div className="flex flex-wrap gap-12 pt-6">
              <div className="text-start">
                <p className="text-2xl md:text-3xl font-bold text-amber-500">3+</p>
                <p className="text-[10px] uppercase font-bold opacity-60 tracking-widest">{t.yearsLabel}</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ========== 2. FOUNDERS SECTION ========== */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <motion.div variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-none mb-4">
            <Users2 size={14} className="text-amber-500" />
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">Leadership</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{t.foundersTitle}</h2>
          <p className="text-slate-500 mt-2 max-w-2xl mx-auto text-sm md:text-base">{t.foundersSub}</p>
        </motion.div>

        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-stretch bg-white dark:bg-slate-900/60 rounded-none border border-slate-200 dark:border-white/10"
        >
          <div className="md:w-2/5 flex-shrink-0 w-full bg-slate-900 border-b md:border-b-0 md:border-r border-slate-200 dark:border-white/10 overflow-hidden">
            <img
              src={t.founderimage}
              alt={t.founderName}
              loading="lazy"
              className="w-full h-full min-h-[320px] max-h-[440px] object-cover object-top"
            />
          </div>

          <div className="md:w-3/5 p-6 sm:p-8 md:p-12 flex flex-col justify-center space-y-5 text-center md:text-left">
            <div>
              <p className="text-amber-500 font-bold uppercase text-xs tracking-[0.2em] mb-1">{t.founderRole}</p>
              <h3 className="text-2xl md:text-3xl font-bold tracking-tight">{t.founderName}</h3>
            </div>
            <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base leading-relaxed">
              {t.founderDesc}
            </p>
            <div className="flex flex-wrap justify-center md:justify-start gap-2 pt-2">
              {t.founderAchievements.map((ach, idx) => (
                <div key={idx} className="flex items-center gap-1.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 px-3 py-1.5 rounded-none">
                  <Star size={12} className="text-amber-500 fill-amber-500" />
                  <span className="text-[11px] font-medium">{ach}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-center md:justify-between gap-4 pt-4 border-t border-slate-200 dark:border-white/10">
              <div className="flex items-center gap-2">
                <Globe size={14} className="text-amber-500" />
                <span className="text-xs opacity-75">Dubai, UAE</span>
              </div>
              <button
                onClick={() => (window.location.href = '/about-founder')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-none bg-amber-500 text-black font-bold uppercase text-[11px] tracking-widest hover:bg-amber-400 transition-colors"
              >
                More Details <ArrowUpRight size={15} />
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========== 3. TEAM SECTION (3-COLUMN GRID) ========== */}
      <section className="px-6 max-w-7xl mx-auto py-16" aria-labelledby="team-heading">
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-slate-200 dark:border-white/10 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-none mb-3">
              <Users2 size={14} className="text-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-500">Our Team</span>
            </div>
            <h2 id="team-heading" className="text-3xl md:text-4xl font-bold tracking-tight">
              Meet the People Behind Your Success
            </h2>
          </div>
          <p className="text-slate-500 dark:text-slate-400 max-w-md text-sm leading-relaxed">
            A dedicated team of property consultants and sales leaders driving value, trust, and results across Dubai&apos;s real estate market.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 items-stretch"
        >
          {TEAM_MEMBERS.map((member) => (
            <TeamCard
              key={member.name}
              member={member}
              isDark={isDark}
              onSelectMember={setSelectedMember}
            />
          ))}
        </motion.div>

        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className={`mt-12 p-6 md:p-8 rounded-none flex flex-col sm:flex-row items-center justify-between gap-6 border ${
            isDark
              ? 'bg-slate-900/70 border-white/10'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="text-center sm:text-left">
            <h3 className="text-lg md:text-xl font-bold tracking-tight mb-1">Want to join our growing team?</h3>
            <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400">
              We&apos;re always looking for driven professionals who share our client-first values.
            </p>
          </div>
          <a
            href="/careers"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-none bg-amber-500 text-black font-bold uppercase text-[11px] tracking-widest hover:bg-amber-400 transition-colors shrink-0"
          >
            View Careers <ArrowUpRight size={15} />
          </a>
        </motion.div>
      </section>

      {/* ========== 4. BENTO CONTENT GRID ========== */}
      <section className="py-10 px-6 max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-12">
            <motion.div variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="p-8 md:p-10 rounded-none bg-slate-900 text-white border border-slate-800 relative overflow-hidden">
              <div className="relative z-10 space-y-4">
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{t.narrativeTitle}</h2>
                <div className="text-slate-300 text-sm md:text-base leading-relaxed whitespace-pre-line">
                  {t.narrativePara}
                </div>
                <button className="flex items-center gap-2 text-amber-500 font-bold uppercase text-xs tracking-widest group">
                  {t.narrativeBtn} <ArrowUpRight size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-12 lg:col-span-5">
            <motion.div variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="p-8 md:p-10 rounded-none bg-amber-600 text-white h-full flex flex-col justify-between">
              <Target size={40} className="opacity-50 mb-6" />
              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-black uppercase">{t.strategyTitle}</h3>
                <p className="text-xs md:text-sm leading-relaxed">{t.strategyPara}</p>
              </div>
            </motion.div>
          </div>

          <div className="md:col-span-12 lg:col-span-7">
            <motion.div variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="p-8 md:p-10 rounded-none bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 h-full">
              <div className="flex items-center gap-3 mb-4">
                <Users2 className="text-amber-500 flex-shrink-0" size={24} />
                <span className="text-base md:text-xl font-bold uppercase tracking-wider text-amber-500">{t.meaningTitle}</span>
              </div>
              <div className="text-sm md:text-base leading-relaxed dark:text-white max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {t.meaningPara}
              </div>
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-12">
            <motion.div variants={sectionVariant} initial="hidden" whileInView="visible" viewport={{ once: true }} className="p-8 md:p-10 rounded-none bg-slate-900 text-white border border-slate-800 flex flex-col justify-between">
              <Compass size={32} className="text-amber-500 mb-6" />
              <div>
                <h3 className="text-xl md:text-2xl font-bold uppercase mb-4">{t.visionTitle}</h3>
                <div className="text-sm md:text-base opacity-80 leading-relaxed max-h-[400px] overflow-y-auto pr-2 custom-scrollbar whitespace-pre-line">
                  {t.visionPara}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* LEGAL & LICENSE SECTION */}
        <motion.div
          variants={sectionVariant}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="p-6 md:p-10 bg-white dark:bg-neutral-900 rounded-none border border-slate-200 dark:border-white/10 grid grid-cols-1 lg:grid-cols-2 gap-8"
        >
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-none">
              <Scale size={14} className="text-amber-500" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-500">{t.legalTitle}</span>
            </div>
            <h2 className="text-xl md:text-2xl font-bold dark:text-white uppercase tracking-tight leading-tight">{t.legalName}</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-none border border-slate-200 dark:border-white/10">
                <FileText size={18} className="text-amber-500 mb-2" />
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">Dubai License</p>
                <p className="text-sm font-bold dark:text-white">{t.licenseNo}</p>
              </div>
              <div className="p-4 bg-slate-50 dark:bg-white/5 rounded-none border border-slate-200 dark:border-white/10">
                <ShieldCheck size={18} className="text-amber-500 mb-2" />
                <p className="text-[10px] font-black uppercase text-slate-400 mb-1">RERA Registered</p>
                <p className="text-sm font-bold dark:text-white">{t.reraNo}</p>
              </div>
            </div>
            <div className="p-5 md:p-6 bg-slate-50 dark:bg-white/5 rounded-none border border-slate-200 dark:border-white/10 flex items-start gap-4">
              <MapPin size={24} className="text-amber-500 shrink-0" />
              <p className="text-xs font-bold uppercase leading-relaxed text-slate-500">{t.office}</p>
            </div>
          </div>

          <div className="bg-slate-900 p-6 md:p-10 rounded-none border border-slate-800 flex flex-col justify-between text-white relative overflow-hidden group">
            <Landmark className="absolute -right-8 -top-8 w-40 h-40 text-white/5 group-hover:scale-105 transition-transform duration-500" />
            <div className="relative z-10 flex justify-between items-start flex-wrap gap-4">
              <Briefcase size={32} className="text-amber-500" />
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-slate-500">Capital</p>
                <p className="text-xl font-black">AED 300,000</p>
              </div>
            </div>
            <div className="relative z-10 mt-6">
              <p className="text-[10px] font-black uppercase text-amber-500 mb-1">{t.ownerLabel}</p>
              <p className="text-xl md:text-2xl font-black uppercase leading-none tracking-tight">{t.ownerName}</p>
              <div className="mt-4 pt-4 border-t border-white/10">
                <p className="text-[10px] uppercase font-bold opacity-50">Incorporated: July 17, 2025</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========== 5. FAQ SECTION ========== */}
      <section className="px-6 max-w-7xl mx-auto pb-24 pt-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-none mb-4">
              <HelpCircle size={14} className="text-amber-500" />
              <span className="text-[10px] font-black uppercase tracking-widest text-amber-500">{t.faqTitle}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-bold uppercase tracking-tight">{t.faqSub}</h2>
          </div>
          <p className="text-slate-500 font-medium max-w-sm text-sm">Everything you need to know about Dubai real estate and HomoGet.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <div className={`p-6 md:p-8 rounded-none ${isDark ? 'bg-white/5 border-white/10' : 'bg-slate-50 border-slate-200'} border sticky top-24`}>
              <Info className="text-amber-500 mb-6" size={32} />
              <h3 className="text-lg md:text-xl font-bold mb-4">Need personalized assistance?</h3>
              <p className="text-sm text-slate-500 leading-relaxed mb-6">Our dedicated consultants are available 24/7 to guide you through your investment journey in Dubai.</p>
              <button className="w-full py-4 bg-amber-500 text-black font-bold uppercase text-[11px] tracking-widest rounded-none hover:bg-amber-400 transition-colors">
                Contact Expert
              </button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <div className={`rounded-none ${isDark ? 'bg-white/5 px-6' : 'bg-white'} overflow-hidden`}>
              {t.faqs.map((faq, index) => (
                <FaqItem
                  key={index}
                  question={faq.q}
                  answer={faq.a}
                  isOpen={openFaq === index}
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  isDark={isDark}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ========== RESPONSIVE TEAM DETAIL POPUP MODAL ========== */}
      <TeamMemberModal
        member={selectedMember}
        onClose={() => setSelectedMember(null)}
        isDark={isDark}
      />
    </main>
  );
};

export default AboutUs;