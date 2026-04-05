import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MapPin, Clock, Calendar, Sparkles } from 'lucide-react'
import './index.css'

// ─── Wedding Config ────────────────────────────────────────────────────
const config = {
  couple: {
    first: 'Supuni',
    second: 'Buddhika',
    display: 'Supuni & Buddhika',
    displayUpper: 'SUPUNI & BUDDHIKA',
    monogram: 'S&B',
  },
  hero: {
    saveTheDateMonth: 'MAY 14, 2026',
    dateLabel: '14 MAY 2026',
    locationLabel: 'Gampola, Sri Lanka',
  },
  details: {
    dayMonthLabel: 'THURSDAY, 14 MAY',
    yearLabel: '2026',
    startTimeLabel: '09:30 AM',
    endTimeLabel: '04:00 PM',
    poruwaTimeLabel: '10.00 AM',
    countdownTarget: 'May 14, 2026 09:30:00',
  },
  bride: {
    name: 'Supuni',
    parentsLine1: 'Mr. and Mrs. Ekanayake',
    parentsLine2: '',
  },
  groom: {
    name: 'Buddhika',
    parentsLine1: 'Mr. and Mrs. Jayasinghe',
    parentsLine2: '',
  },
  venue: {
    name: 'The Marigold Hotel',
    addressLine1: 'Gampola,',
    addressLine2: 'Sri Lanka.',
    blurb: "We can't wait to celebrate together in a day filled with love, joy, and unforgettable memories.",
    directionsUrl: 'https://www.google.com/maps/place/marigold+gampola/data=!4m2!3m1!1s0x3ae371c1f1a8eef1:0xbc0ede1e099e355d?sa=X&ved=1t:242&ictx=111',
    mapEmbedUrl: 'https://maps.google.com/maps?q=marigold+gampola&t=&z=15&ie=UTF8&iwloc=&output=embed',
  },
  rsvpByLabel: 'the end of April',
  footer: {
    year: '2026',
    contactName: 'Ekanayake',
    contactPhoneHref: '0774752437',
    contactPhoneLabel: '077 475 2437',
  },
}

const MANDALA = '/images/mandala_gold.png'
const COUPLE_PHOTO = '/images/10.png'

// ─── Lazy Image ────────────────────────────────────────────────────────
function Img({ src, alt = '', className = '', loading = 'lazy', style }) {
  return <img src={src} alt={alt} className={className} loading={loading} style={style} />
}

// ─── Countdown ────────────────────────────────────────────────────────
function Countdown() {
  const target = new Date(config.details.countdownTarget).getTime()
  const [remaining, setRemaining] = useState(target - Date.now())

  useEffect(() => {
    const interval = setInterval(() => setRemaining(target - Date.now()), 1000)
    return () => clearInterval(interval)
  }, [target])

  const days = Math.floor(remaining / (1000 * 60 * 60 * 24))
  const hours = Math.floor((remaining % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
  const minutes = Math.floor((remaining % (1000 * 60 * 60)) / (1000 * 60))
  const seconds = Math.floor((remaining % (1000 * 60)) / 1000)

  const units = [
    { label: 'Days', value: days },
    { label: 'Hours', value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ]

  return (
    <div className="flex flex-wrap gap-2 sm:gap-4 md:gap-8 justify-center w-full max-w-4xl mx-auto mt-8 md:mt-16 z-20 px-2">
      {units.map((unit, i) => (
        <motion.div
          key={unit.label}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15, type: 'spring', stiffness: 80 }}
          className="relative group"
        >
          <div
            className="relative bg-white rounded-t-full shadow-[0_15px_35px_-10px_rgba(0,0,0,0.08)] border border-[#f8eaf3]/60 flex flex-col items-center justify-center overflow-hidden transition-transform duration-700 group-hover:-translate-y-3"
            style={{ width: 'clamp(4.5rem, 12vw, 8rem)', height: 'clamp(6.5rem, 17vw, 11rem)' }}
          >
            <div className="absolute top-0 right-0 opacity-[0.03] paper-grain w-full h-full pointer-events-none" />
            <div className="absolute inset-[8%] border-[0.5px] border-[#e8bdd9]/50 rounded-t-full pointer-events-none" />
            <span className="font-playball text-[#833f69] leading-none relative z-10 drop-shadow-sm mt-[20%] transition-transform duration-500 group-hover:scale-110"
              style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)' }}>
              {Math.max(0, unit.value).toString().padStart(2, '0')}
            </span>
            <div className="w-full flex justify-center mt-[12%] mb-[5%] relative z-10">
              <span
                className="uppercase text-stone-500 font-bold px-2 py-1 bg-stone-50 rounded-full border border-[#f8eaf3]/50 shadow-sm whitespace-nowrap"
                style={{ fontSize: 'clamp(5px, 1.2vw, 8px)', letterSpacing: '0.3em' }}
              >
                {unit.label}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ─── Nav Dots ─────────────────────────────────────────────────────────
function NavDots() {
  const sections = ['hero', 'couple', 'countdown', 'venue', 'rsvp', 'wishes']
  const [active, setActive] = useState('hero')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      },
      { threshold: 0.4 }
    )
    sections.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <div className="fixed right-4 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3">
      {sections.map((id) => (
        <button
          key={id}
          onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
          className="transition-all duration-300 rounded-full"
          style={{
            width: '6px',
            height: '6px',
            background: active === id ? '#833f69' : '#e8bdd9',
            transform: active === id ? 'scale(1.5)' : 'scale(1)',
          }}
        />
      ))}
    </div>
  )
}

// ─── Envelope / Landing Screen ────────────────────────────────────────
function EnvelopeScreen({ onOpen }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 1.1, transition: { duration: 0.8, ease: 'easeInOut' } }}
      className="flex flex-col items-center justify-center p-6 relative z-10 w-full"
    >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-10"
      >
        <span className="inline-block px-5 py-2 rounded-full bg-[#fdf7fb] border border-[#f1d6e8] text-[10px] uppercase tracking-[0.5em] text-[#9f4c80] font-bold mb-6">
          Save the Date
        </span>
        <h1 className="font-cinzel text-stone-800 mb-4 tracking-tight" style={{ fontSize: 'clamp(1.8rem, 5vw, 3rem)' }}>
          {config.couple.display}
        </h1>
        <p className="text-stone-500 text-sm font-light" style={{ letterSpacing: '0.2em' }}>
          {config.hero.saveTheDateMonth}
        </p>
      </motion.div>

      {/* Envelope Card */}
      <div
        className="relative w-full flex items-center justify-center group cursor-pointer perspective-1000"
        style={{ maxWidth: '430px', aspectRatio: '1/1.42' }}
        onClick={onOpen}
      >
        {/* Ambient glow */}
        <div className="absolute -inset-8 blur-3xl opacity-90 pointer-events-none"
          style={{ background: 'radial-gradient(circle, rgba(243,167,205,0.35) 0%, rgba(241,214,232,0.2) 45%, transparent 75%)' }}
        />

        {/* Card base — cream parchment */}
        <div className="absolute inset-0 rounded-[1.4rem] overflow-hidden border border-[#f1d6e8]/80"
          style={{
            background: 'linear-gradient(to bottom, #fffefb, #fff9f2, #fff6ee)',
            boxShadow: '0 28px 80px -20px rgba(82,38,66,0.35)',
          }}
        />
        {/* Inner border inset */}
        <div className="absolute inset-[10px] rounded-[1.05rem] border border-[#e8bdd9]/45 pointer-events-none" />
        {/* Paper grain */}
        <div className="absolute inset-0 paper-grain-strong opacity-[0.07] pointer-events-none" />

        {/* Shimmer sweep */}
        <motion.div
          initial={{ opacity: 0.15, x: -140 }}
          animate={{ opacity: [0.08, 0.2, 0.08], x: [-160, 260, -160] }}
          transition={{ duration: 6.8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 bottom-0 w-24 bg-gradient-to-r from-transparent via-white/50 to-transparent blur-lg z-20 pointer-events-none"
        />

        {/* Envelope top flap */}
        <div className="absolute clip-path-envelope z-10"
          style={{ top: '-1px', left: '50%', transform: 'translateX(-50%)', width: '88%', height: '44%',
            background: 'linear-gradient(to bottom, rgba(248,234,243,0.9), rgba(253,247,251,0.6))' }}
        />
        <div className="absolute clip-path-envelope z-10 opacity-60"
          style={{ top: '3px', left: '50%', transform: 'translateX(-50%)', width: '84%', height: '39%',
            border: '1px solid rgba(232,189,217,0.45)' }}
        />

        {/* ── LEFT dark panel ── */}
        <motion.div
          className="absolute inset-y-0 left-0 w-1/2 z-30 overflow-hidden rounded-l-[1.2rem] flex items-center justify-end pr-4"
          style={{
            background: 'linear-gradient(to bottom right, #3b2a36, #4f3652, #2a1d2d)',
            boxShadow: '8px 0 28px rgba(29,13,27,0.45)',
            transformOrigin: 'left',
          }}
          whileHover={{ rotateY: -14 }}
          transition={{ type: 'spring', stiffness: 110, damping: 16 }}
        >
          <div className="absolute inset-0 paper-grain opacity-20" />
          {/* Right edge glow line */}
          <div className="absolute right-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#f1d6e8] via-[#dd9ec8] to-[#f1d6e8]" />
          {/* Corner vignette */}
          <div className="absolute inset-0 bg-gradient-to-tr from-black/25 via-transparent to-white/10 pointer-events-none" />
          {/* Mandala top-left */}
          <Img src={MANDALA} alt=""
            className="absolute -top-20 -left-20 md:-top-28 md:-left-28 w-56 md:w-72 h-56 md:h-72 opacity-55 mix-blend-screen pointer-events-none"
          />
          {/* Mandala bottom-left (rotated -90°) */}
          <Img src={MANDALA} alt=""
            className="absolute -bottom-20 -left-20 md:-bottom-28 md:-left-28 w-56 md:w-72 h-56 md:h-72 opacity-50 mix-blend-screen -rotate-90 pointer-events-none"
          />
          {/* Couple name — rotated as side label */}
          <div className="text-[#f8eaf3]/35 rotate-90 whitespace-nowrap text-xs tracking-[0.55em] uppercase font-bold relative z-10 select-none">
            {config.couple.displayUpper}
          </div>
        </motion.div>

        {/* ── RIGHT dark panel ── */}
        <motion.div
          className="absolute inset-y-0 right-0 w-1/2 z-30 overflow-hidden rounded-r-[1.2rem] flex items-center justify-start pl-4"
          style={{
            background: 'linear-gradient(to bottom left, #3b2a36, #4f3652, #2a1d2d)',
            boxShadow: '-8px 0 28px rgba(29,13,27,0.45)',
            transformOrigin: 'right',
          }}
          whileHover={{ rotateY: 14 }}
          transition={{ type: 'spring', stiffness: 110, damping: 16 }}
        >
          <div className="absolute inset-0 paper-grain opacity-20" />
          {/* Left edge glow line */}
          <div className="absolute left-0 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#f1d6e8] via-[#dd9ec8] to-[#f1d6e8]" />
          {/* Corner vignette */}
          <div className="absolute inset-0 bg-gradient-to-tl from-black/25 via-transparent to-white/10 pointer-events-none" />
          {/* Mandala top-right (rotated 90°) */}
          <Img src={MANDALA} alt=""
            className="absolute -top-20 -right-20 md:-top-28 md:-right-28 w-56 md:w-72 h-56 md:h-72 opacity-55 mix-blend-screen rotate-90 pointer-events-none"
          />
          {/* Mandala bottom-right (rotated 180°) */}
          <Img src={MANDALA} alt=""
            className="absolute -bottom-20 -right-20 md:-bottom-28 md:-right-28 w-56 md:w-72 h-56 md:h-72 opacity-50 mix-blend-screen rotate-180 pointer-events-none"
          />
        </motion.div>

        {/* ── Spinning mandala behind seal ── */}
        <div className="absolute inset-10 opacity-[0.45] flex items-center justify-center z-10 pointer-events-none">
          <Img src={MANDALA} alt="" className="w-full h-auto mix-blend-multiply animate-spin-slow" />
        </div>

        {/* ── Centre SEAL circle ── */}
        <motion.div
          whileHover={{ scale: 1.1, rotate: -6 }}
          whileTap={{ scale: 0.9 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-40 w-28 h-28 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(to bottom right, #f1d6e8, #fff5fb, #e8bdd9)',
            boxShadow: '0 20px 45px -10px rgba(131,63,105,0.65)',
            border: '5px solid #432f3f',
          }}
        >
          <div className="absolute inset-1.5 rounded-full border border-[#dd9ec8]/50" />
          <div className="absolute inset-3 rounded-full border border-[#f3a7cd]/30" />
          <div className="text-center relative z-10">
            <p className="font-cinzel text-[1.7rem] font-bold text-stone-800 leading-none">
              {config.couple.monogram}
            </p>
            <div className="h-px w-12 bg-stone-400 mx-auto my-1.5" />
            <p className="text-[8px] uppercase tracking-[0.35em] font-bold text-stone-600">Open</p>
          </div>
        </motion.div>

        {/* ── "Tap Seal To Open" label ── */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40 text-[8px] uppercase tracking-[0.45em] text-[#9f4c80]/80 font-bold bg-white/70 backdrop-blur-md px-4 py-2 rounded-full border border-[#f1d6e8]/80 shadow-sm whitespace-nowrap">
          Tap Seal To Open
        </div>
      </div>

      {/* Tap to Reveal */}
      <p className="mt-8 text-[11px] uppercase tracking-[0.6em] text-stone-400 font-bold animate-pulse">
        Tap to Reveal
      </p>
    </motion.div>
  )
}

// ─── Main Invitation ──────────────────────────────────────────────────
function Invitation({ onClose }) {
  const [wishName, setWishName] = useState('')
  const [wishMessage, setWishMessage] = useState('')
  const [wishPopupOpen, setWishPopupOpen] = useState(false)
  const [wishLoading, setWishLoading] = useState(false)
  const [rsvpName, setRsvpName] = useState('')
  const [rsvpGuests, setRsvpGuests] = useState('1')
  const [rsvpDiet, setRsvpDiet] = useState('')
  const [rsvpPopupOpen, setRsvpPopupOpen] = useState(false)
  const [rsvpLoading, setRsvpLoading] = useState(false)
  const wishTimerRef = useRef(null)
  const rsvpTimerRef = useRef(null)

  useEffect(() => () => {
    if (wishTimerRef.current) clearTimeout(wishTimerRef.current)
    if (rsvpTimerRef.current) clearTimeout(rsvpTimerRef.current)
  }, [])

  const handleWishSubmit = (event) => {
    event.preventDefault()
    if (wishTimerRef.current) clearTimeout(wishTimerRef.current)
    setWishLoading(true)
    wishTimerRef.current = setTimeout(() => {
      setWishLoading(false)
      setWishPopupOpen(true)
    }, 1000)
  }

  const handleRsvpSubmit = (event) => {
    event.preventDefault()
    if (rsvpTimerRef.current) clearTimeout(rsvpTimerRef.current)
    setRsvpLoading(true)
    rsvpTimerRef.current = setTimeout(() => {
      setRsvpLoading(false)
      setRsvpPopupOpen(true)
    }, 1000)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="website-bg relative z-20 w-full"
    >
      {/* Close button */}
      <motion.button
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        onClick={onClose}
        className="fixed top-6 right-6 z-50 bg-white/80 backdrop-blur-md p-3 rounded-full shadow-lg border border-[#f8eaf3] text-[#833f69] hover:bg-[#fdf7fb] transition-colors"
      >
        <div className="flex flex-col items-center">
          <div style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700 }}>Close</div>
        </div>
      </motion.button>

      <NavDots />

      {/* ── Section 1: Hero ── */}
      <section
        id="hero"
        className="min-h-[100dvh] w-full flex items-center justify-center p-4 md:p-12 relative overflow-hidden bg-[#fdfaf5]"
      >
        <div className="absolute inset-0 paper-grain" style={{ opacity: 0.03 }} />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.03, scale: 1 }}
          transition={{ duration: 2, ease: 'easeOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-cinzel pointer-events-none whitespace-nowrap leading-none select-none z-0"
          style={{ fontSize: '40vw', color: '#6c3557' }}
        >
          {config.couple.monogram}
        </motion.div>

        {/* Invitation card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
          className="relative z-10 w-full bg-white rounded-t-full flex flex-col items-center overflow-hidden"
          style={{
            maxWidth: '420px',
            minHeight: '500px',
            height: 'min(85vh, 600px)',
            boxShadow: '0 20px 60px -15px rgba(0,0,0,0.08)',
            border: '1px solid #f8eaf3',
            padding: 'clamp(1.5rem, 4vw, 2.5rem)',
            paddingTop: 'clamp(3rem, 6vw, 4rem)',
          }}
        >
          <div className="absolute inset-3 sm:inset-5 rounded-t-full pointer-events-none" style={{ border: '0.5px solid rgba(221,158,200,0.4)' }} />
          <div className="absolute inset-4 sm:inset-6 rounded-t-full pointer-events-none" style={{ border: '1px solid rgba(241,214,232,0.4)' }} />

          <motion.img
            initial={{ rotate: -45, opacity: 0 }}
            animate={{ rotate: 0, opacity: 0.4 }}
            transition={{ duration: 1.5, delay: 0.5, type: 'spring' }}
            src={MANDALA}
            className="object-contain mix-blend-multiply drop-shadow-sm"
            style={{ width: 'clamp(6rem, 12vw, 8rem)', height: 'clamp(6rem, 12vw, 8rem)', marginBottom: '1.5rem' }}
            alt=""
          />

          <div className="flex flex-col items-center text-center space-y-4 flex-1 w-full relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 1 }}
            >
              <span
                className="block font-bold"
                style={{ fontSize: 'clamp(8px, 1.5vw, 10px)', textTransform: 'uppercase', letterSpacing: '0.5em', color: '#9f4c80', marginBottom: '0.5rem' }}
              >
                Please join us
              </span>
            </motion.div>

            <div className="space-y-0 py-4 flex-1 flex flex-col justify-center">
              <motion.h1
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
                className="font-playball text-stone-800 leading-[1.1] drop-shadow-sm"
                style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}
              >
                {config.couple.first}
              </motion.h1>
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="font-playball italic font-light tracking-widest"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', color: '#f3a7cd', margin: '0.5rem 0' }}
              >
                &
              </motion.div>
              <motion.h1
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="font-playball text-stone-800 leading-[1.1] drop-shadow-sm"
                style={{ fontSize: 'clamp(3rem, 7vw, 5rem)' }}
              >
                {config.couple.second}
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8, duration: 1 }}
              className="mt-auto pb-4 w-full flex flex-col items-center"
            >
              <div className="flex items-center justify-center gap-4 mb-6 w-full px-8" style={{ opacity: 0.7 }}>
                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#e8bdd9] to-[#dd9ec8]" />
                <div className="w-1.5 h-1.5 rotate-45 bg-[#f3a7cd] shrink-0" />
                <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#e8bdd9] to-[#dd9ec8]" />
              </div>
              <div className="font-cinzel space-y-1">
                <p className="text-stone-700 font-bold" style={{ fontSize: 'clamp(0.8rem, 2vw, 1rem)', letterSpacing: '0.25em' }}>
                  {config.hero.dateLabel}
                </p>
                <p className="font-bold" style={{ fontSize: '9px', color: '#bc5f99', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  {config.hero.locationLabel}
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 1 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer z-20 group"
          onClick={() => document.getElementById('couple')?.scrollIntoView({ behavior: 'smooth' })}
        >
          <span
            className="font-bold group-hover:text-[#bc5f99] transition-colors"
            style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#a8a29e' }}
          >
            Begin
          </span>
          <div className="w-px h-10 md:h-12 relative overflow-hidden bg-stone-200">
            <motion.div
              animate={{ y: [-40, 60] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
              className="w-full h-8 bg-[#f3a7cd]"
            />
          </div>
        </motion.div>
      </section>

      {/* ── Section 2: Couple ── */}
      <section id="couple" className="cv-auto py-24 md:py-32 w-full flex flex-col items-center px-4 relative">
        {/* Floral decorations */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0" style={{ opacity: 0.6 }}>
          <Img src="/images/left.png" className="block md:hidden absolute object-contain" style={{ left: '-1rem', top: '-1rem', width: '200px', opacity: 0.8 }} loading="eager" />
          <Img src={MANDALA} className="hidden md:block absolute mix-blend-multiply" style={{ left: '-2.5rem', top: '2rem', width: '460px', opacity: 0.55, transform: 'rotate(-8deg)' }} />
          <Img src={MANDALA} className="hidden md:block absolute mix-blend-multiply" style={{ right: '-2.5rem', top: '0.5rem', width: '430px', opacity: 0.5, transform: 'rotate(12deg)' }} />
          <Img src={MANDALA} className="hidden md:block absolute mix-blend-multiply" style={{ left: '-1.5rem', bottom: '2rem', width: '420px', opacity: 0.4, transform: 'rotate(180deg)' }} />
          <Img src="/images/right.png" className="block md:hidden absolute object-contain" style={{ right: '-1rem', bottom: 0, width: '200px', opacity: 0.8 }} loading="eager" />
          <Img src={MANDALA} className="hidden md:block absolute mix-blend-multiply" style={{ right: '-2rem', bottom: '3.5rem', width: '470px', opacity: 0.45, transform: 'rotate(-170deg)' }} />
        </div>

        <div className="max-w-[1000px] w-full flex flex-col items-center text-center relative z-10">
          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center mb-8 md:mb-16"
          >
            <div className="w-px h-16 md:h-24 bg-gradient-to-b from-transparent to-[#dd9ec8] mb-6 md:mb-10" />
            <p
              className="font-bold text-center leading-loose"
              style={{ color: '#9f4c80', fontSize: 'clamp(9px, 1.5vw, 12px)', textTransform: 'uppercase', letterSpacing: '0.5em' }}
            >
              You are cordially invited to<br className="hidden md:block" /> celebrate the union of
            </p>
          </motion.div>

          {/* Couple photo */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative mb-10 md:mb-14"
          >
            <div className="absolute -inset-3 md:-inset-4 rounded-[2rem] blur-xl" style={{ background: 'rgba(241,214,232,0.35)' }} />
            <div className="relative rounded-[2rem] p-2.5 md:p-3" style={{ background: 'rgba(255,255,255,0.9)', border: '1px solid #f1d6e8', boxShadow: '0 20px 50px -20px rgba(131,63,105,0.45)' }}>
              <Img
                src={COUPLE_PHOTO}
                alt="Bride and groom wedding illustration"
                loading="eager"
                className="rounded-[1.6rem]"
                style={{ width: 'clamp(200px, 35vw, 270px)', height: 'clamp(240px, 42vw, 320px)', objectFit: 'cover', border: '1px solid #f8eaf3' }}
              />
            </div>
          </motion.div>

          {/* Bride & Groom cards */}
          <div className="relative w-full flex flex-col md:flex-row items-center justify-center md:items-stretch gap-6 md:gap-10 my-12 md:my-20 z-10 px-2 lg:px-8">
            {/* Bride */}
            <motion.div
              initial={{ opacity: 0, x: -30, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              className="relative bg-white w-full group flex flex-col justify-center text-center items-center overflow-hidden"
              style={{
                maxWidth: '320px',
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                boxShadow: '0 30px 60px -15px rgba(0,0,0,0.1)',
                border: '1px solid rgba(248,234,243,0.5)',
                borderRadius: '100px 0 100px 0',
              }}
            >
              <div className="absolute inset-2 pointer-events-none" style={{ border: '1px solid rgba(241,214,232,0.5)', borderRadius: '90px 0 90px 0' }} />
              <div className="absolute inset-0 paper-grain pointer-events-none" style={{ opacity: 0.02 }} />
              <div className="relative z-10 space-y-4 py-8 md:py-12">
                <div className="space-y-2">
                  <p className="font-bold text-stone-400" style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
                    Beloved daughter of
                  </p>
                  <p className="font-cinzel text-stone-600 tracking-wide leading-relaxed" style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)' }}>
                    {config.bride.parentsLine1}{config.bride.parentsLine2 && <><br />& {config.bride.parentsLine2}</>}
                  </p>
                </div>
                <h3
                  className="font-playball text-[#833f69] group-hover:scale-110 transition-transform duration-700 drop-shadow-sm"
                  style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', paddingTop: '1.5rem' }}
                >
                  {config.bride.name}
                </h3>
              </div>
            </motion.div>

            {/* & connector */}
            <div className="flex flex-row md:flex-col items-center justify-center gap-4 py-4 md:py-0 relative z-20">
              <div className="hidden md:block w-px h-32 bg-gradient-to-t from-[#e8bdd9] to-transparent" />
              <motion.div
                initial={{ scale: 0, rotate: -45 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, type: 'spring', stiffness: 100 }}
                className="rounded-full flex items-center justify-center"
                style={{
                  width: 'clamp(4rem, 8vw, 6rem)',
                  height: 'clamp(4rem, 8vw, 6rem)',
                  background: 'linear-gradient(135deg, #f3a7cd, #9f4c80)',
                  boxShadow: '0 20px 25px -5px rgba(108,53,87,0.2)',
                  border: '4px solid #fdfaf5',
                }}
              >
                <span className="font-playball text-white drop-shadow-md" style={{ fontSize: 'clamp(2rem, 5vw, 3rem)' }}>&</span>
              </motion.div>
              <div className="hidden md:block w-px h-32 bg-gradient-to-b from-[#e8bdd9] to-transparent" />
            </div>

            {/* Groom */}
            <motion.div
              initial={{ opacity: 0, x: 30, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="relative bg-white w-full group flex flex-col justify-center text-center items-center overflow-hidden md:mt-24"
              style={{
                maxWidth: '320px',
                padding: 'clamp(1.5rem, 3vw, 2.5rem)',
                boxShadow: '0 30px 60px -15px rgba(0,0,0,0.1)',
                border: '1px solid rgba(248,234,243,0.5)',
                borderRadius: '0 100px 0 100px',
              }}
            >
              <div className="absolute inset-2 pointer-events-none" style={{ border: '1px solid rgba(241,214,232,0.5)', borderRadius: '0 90px 0 90px' }} />
              <div className="absolute inset-0 paper-grain pointer-events-none" style={{ opacity: 0.02 }} />
              <div className="relative z-10 space-y-4 py-8 md:py-12">
                <div className="space-y-2">
                  <p className="font-bold text-stone-400" style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
                    Beloved son of
                  </p>
                  <p className="font-cinzel text-stone-600 tracking-wide leading-relaxed" style={{ fontSize: 'clamp(0.75rem, 1.5vw, 0.875rem)' }}>
                    {config.groom.parentsLine1}{config.groom.parentsLine2 && <><br />& {config.groom.parentsLine2}</>}
                  </p>
                </div>
                <h3
                  className="font-playball text-[#833f69] group-hover:scale-110 transition-transform duration-700 drop-shadow-sm"
                  style={{ fontSize: 'clamp(3rem, 8vw, 4.5rem)', paddingTop: '1.5rem' }}
                >
                  {config.groom.name}
                </h3>
              </div>
            </motion.div>
          </div>

          {/* Date & Time details */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center space-y-10 mt-4 md:mt-16 w-full"
          >
            <div className="w-1.5 h-1.5 rotate-45 bg-[#e8bdd9]" />
            <div className="flex flex-col md:flex-row items-center justify-center gap-12 md:gap-32 text-center w-full max-w-4xl px-4">
              {/* Date */}
              <div className="flex flex-col items-center flex-1">
                <Calendar className="w-6 h-6 md:w-8 md:h-8 text-[#f3a7cd] mb-4" style={{ opacity: 0.8 }} />
                <p className="font-bold text-stone-400 mb-3" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
                  The Date
                </p>
                <p className="font-cinzel text-[#6c3557] font-bold whitespace-nowrap" style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', letterSpacing: '0.1em' }}>
                  {config.details.dayMonthLabel}
                </p>
                <p className="font-cinzel text-[#bc5f99] font-normal mt-2" style={{ fontSize: 'clamp(1rem, 2vw, 1.25rem)', letterSpacing: '0.3em' }}>
                  {config.details.yearLabel}
                </p>
              </div>

              {/* Separator */}
              <div className="hidden md:flex flex-col items-center gap-3">
                <div className="w-px h-12 bg-[#f1d6e8]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#dd9ec8]" />
                <div className="w-px h-12 bg-[#f1d6e8]" />
              </div>
              <div className="md:hidden flex flex-row items-center gap-3">
                <div className="h-px w-10 bg-[#f1d6e8]" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#dd9ec8]" />
                <div className="h-px w-10 bg-[#f1d6e8]" />
              </div>

              {/* Time */}
              <div className="flex flex-col items-center flex-1">
                <Clock className="w-6 h-6 md:w-8 md:h-8 text-[#f3a7cd] mb-4" style={{ opacity: 0.8 }} />
                <p className="font-bold text-stone-400 mb-3" style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.4em' }}>
                  The Time
                </p>
                <p className="font-cinzel text-[#6c3557] font-bold whitespace-nowrap" style={{ fontSize: 'clamp(1.2rem, 3vw, 2rem)', letterSpacing: '0.1em' }}>
                  {config.details.startTimeLabel}
                </p>
                <p className="font-cinzel text-[#bc5f99] mt-3" style={{ fontSize: 'clamp(0.7rem, 1.5vw, 0.875rem)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
                  To {config.details.endTimeLabel}
                </p>
              </div>
            </div>

            {/* Poruwa badge */}
            <div className="pt-8 w-full px-4">
              <div className="relative inline-flex items-center justify-center w-full max-w-md mx-auto group">
                <div className="absolute inset-0 blur-lg transition-opacity" style={{ background: '#f8eaf3', opacity: 0.4 }} />
                <p
                  className="relative bg-white flex items-center justify-center gap-4 w-full md:w-auto font-bold"
                  style={{
                    color: '#833f69',
                    boxShadow: '0 4px 20px -5px rgba(0,0,0,0.05)',
                    fontSize: 'clamp(9px, 1.5vw, 11px)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.35em',
                    padding: '1rem 2.5rem',
                    borderRadius: '9999px',
                    border: '1px solid #f1d6e8',
                  }}
                >
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#f3a7cd] shrink-0" />
                  <span className="whitespace-nowrap">Poruwa Ceremony at {config.details.poruwaTimeLabel}</span>
                  <span className="w-1.5 h-1.5 rotate-45 bg-[#f3a7cd] shrink-0" />
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Section 3: Countdown ── */}
      <section id="countdown" className="cv-auto py-24 md:py-36 relative border-y border-[#f8eaf3]/30 flex flex-col items-center overflow-hidden bg-[#fffcf5]">
        <div className="absolute inset-0 paper-grain pointer-events-none" style={{ opacity: 0.03 }} />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{ width: '100%', maxWidth: '800px', aspectRatio: '1', background: '#f8eaf3', filter: 'blur(120px)', opacity: 0.3 }}
        />

        <div className="w-full max-w-[1000px] px-4 flex flex-col items-center text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative w-full flex flex-col items-center"
          >
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-playball whitespace-nowrap pointer-events-none z-0 select-none"
              style={{ fontSize: 'clamp(8vw, 12vw, 140px)', color: 'rgba(248,234,243,0.5)' }}
            >
              Forever
            </div>
            <div className="flex items-center gap-4 md:gap-8 justify-center relative z-10 w-full mb-6 mt-4" style={{ opacity: 0.7 }}>
              <div className="h-px w-16 md:w-32 bg-gradient-to-r from-transparent to-[#dd9ec8]" />
              <div className="w-1.5 h-1.5 rotate-45 bg-[#f3a7cd] shrink-0" />
              <div className="h-px w-16 md:w-32 bg-gradient-to-l from-transparent to-[#dd9ec8]" />
            </div>
            <h2 className="font-cinzel text-[#6c3557] mb-8 relative z-10 font-bold drop-shadow-sm px-4 leading-[1.4]" style={{ fontSize: 'clamp(1.5rem, 4vw, 3rem)', letterSpacing: '0.1em' }}>
              Wait for the{' '}
              <span className="font-playball text-[#9f4c80] italic lowercase tracking-normal ml-2" style={{ fontSize: 'clamp(2rem, 6vw, 4.5rem)' }}>
                magic
              </span>
            </h2>
            <p
              className="font-bold bg-white/80 backdrop-blur-sm rounded-full inline-flex items-center gap-3 relative z-10"
              style={{
                fontSize: 'clamp(9px, 1.5vw, 11px)',
                textTransform: 'uppercase',
                letterSpacing: '0.5em',
                color: '#bc5f99',
                padding: '0.75rem 2rem',
                border: '1px solid rgba(241,214,232,0.5)',
                boxShadow: '0 4px 15px -5px rgba(0,0,0,0.05)',
              }}
            >
              <span className="w-1 h-1 rounded-full bg-[#dd9ec8] animate-pulse" />
              Counting Down
              <span className="w-1 h-1 rounded-full bg-[#dd9ec8] animate-pulse" />
            </p>
          </motion.div>
          <Countdown />
        </div>
      </section>

      {/* ── Section 4: Venue ── */}
      <section id="venue" className="cv-auto py-24 md:py-36 bg-[#fdfaf5] relative overflow-hidden">
        <div className="absolute inset-0 paper-grain pointer-events-none" style={{ opacity: 0.05 }} />
        <div className="absolute top-0 right-0 rounded-full pointer-events-none" style={{ width: '500px', height: '500px', background: '#f1d6e8', filter: 'blur(150px)', opacity: 0.2 }} />

        <div className="container mx-auto px-6 max-w-6xl relative z-10">
          <div className="grid md:grid-cols-2 gap-16 md:gap-24 items-center">
            {/* Venue info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8 flex flex-col items-start"
            >
              <div className="flex flex-col items-start gap-4">
                <div className="flex items-center gap-4">
                  <div className="w-8 h-px bg-[#dd9ec8]" />
                  <span className="text-[#bc5f99] font-bold" style={{ textTransform: 'uppercase', letterSpacing: '0.4em', fontSize: 'clamp(9px, 1.5vw, 11px)' }}>
                    The Venue
                  </span>
                </div>
                <h2 className="font-playball text-[#6c3557] leading-[1] drop-shadow-sm -ml-1" style={{ fontSize: 'clamp(3rem, 7vw, 5.5rem)' }}>
                  {config.venue.name}
                </h2>
              </div>

              <div className="space-y-6 pt-4 relative">
                <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-[#e8bdd9] to-transparent" />
                <div className="pl-8 space-y-4 relative">
                  <div
                    className="inline-flex items-center justify-center rounded-full bg-white absolute -left-5 top-0"
                    style={{ width: '2.5rem', height: '2.5rem', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', border: '1px solid #f8eaf3' }}
                  >
                    <MapPin className="text-[#f3a7cd]" style={{ width: '1rem', height: '1rem' }} />
                  </div>
                  <p className="font-cinzel text-stone-700 font-medium leading-relaxed tracking-wide" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}>
                    {config.venue.addressLine1}<br /> {config.venue.addressLine2}
                  </p>
                </div>
                <div className="pl-8 space-y-4 pt-4 text-stone-500 tracking-wide font-light leading-relaxed" style={{ fontSize: 'clamp(0.875rem, 1.5vw, 1rem)' }}>
                  {config.venue.blurb}
                </div>
              </div>

              <div className="pt-8 w-full md:w-auto">
                <button
                  onClick={() => window.open(config.venue.directionsUrl, '_blank')}
                  className="w-full md:w-auto flex items-center justify-center gap-4 text-white rounded-full font-bold transition-all duration-300 group"
                  style={{
                    background: '#833f69',
                    padding: '1.25rem 2.5rem',
                    textTransform: 'uppercase',
                    letterSpacing: '0.2em',
                    fontSize: 'clamp(10px, 1.5vw, 12px)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#6c3557' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = '#833f69' }}
                >
                  <MapPin className="w-4 h-4 group-hover:-translate-y-1 transition-transform duration-300" />
                  Get Directions
                </button>
              </div>
            </motion.div>

            {/* Map */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative w-full mx-auto overflow-hidden group"
              style={{
                maxWidth: '450px',
                aspectRatio: '3/4',
                borderRadius: '999px 999px 2rem 2rem',
                boxShadow: '0 30px 60px -15px rgba(0,0,0,0.15)',
                border: '12px solid white',
                background: '#f8eaf3',
              }}
            >
              <div className="absolute inset-0 rounded-[inherit] pointer-events-none z-10" style={{ border: '1px solid #f1d6e8' }} />
              <div className="absolute inset-0 w-full h-full group-hover:scale-[1.08] transition-transform duration-[2s]">
                <iframe
                  src={config.venue.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                  title="Venue Map"
                />
              </div>
              <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none z-10 flex items-end justify-center pb-6 bg-gradient-to-t from-white via-white/80 to-transparent">
                <p
                  className="font-bold bg-white/90 rounded-full shadow-sm backdrop-blur-md inline-flex items-center gap-2"
                  style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#78716c', padding: '0.5rem 1.25rem' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#dd9ec8] animate-pulse" />
                  View on Map
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Section 5: RSVP ── */}
      <section id="rsvp" className="cv-auto py-24 md:py-36 text-white relative overflow-hidden flex flex-col items-center" style={{ background: '#2c2a26' }}>
        <div className="absolute inset-0 paper-grain pointer-events-none" style={{ opacity: 0.1 }} />
        <div className="absolute top-0 right-0 rounded-full pointer-events-none" style={{ width: '60vw', height: '60vw', maxWidth: '800px', background: '#833f69', filter: 'blur(150px)', opacity: 0.3 }} />
        <div className="absolute bottom-0 left-0 rounded-full pointer-events-none" style={{ width: '60vw', height: '60vw', maxWidth: '800px', background: '#6c3557', filter: 'blur(150px)', opacity: 0.4 }} />

        <div className="container mx-auto px-4 max-w-2xl text-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <p className="font-bold mb-6" style={{ fontSize: 'clamp(10px, 1.5vw, 12px)', textTransform: 'uppercase', letterSpacing: '0.7em', color: '#e8bdd9' }}>
              Will You Join Us?
            </p>
            <h2 className="font-playball text-white mb-6 drop-shadow-md" style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)' }}>
              RSVP
            </h2>
            <div className="flex items-center gap-4 justify-center w-full mb-8" style={{ opacity: 0.6 }}>
              <div className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent to-[#e8bdd9]" />
              <div className="w-1.5 h-1.5 rotate-45 bg-white" />
              <div className="h-px w-16 md:w-24 bg-gradient-to-l from-transparent to-[#e8bdd9]" />
            </div>
            <p className="text-stone-300 max-w-md mx-auto leading-relaxed mb-16 tracking-wide font-light" style={{ fontSize: 'clamp(0.875rem, 2vw, 1rem)' }}>
              We would be absolutely thrilled to have you celebrate with us. Kindly confirm your attendance by{' '}
              <span style={{ color: '#e8bdd9', fontWeight: 500 }}>{config.rsvpByLabel}</span>.
            </p>

            <form className="w-full space-y-10 text-left" onSubmit={handleRsvpSubmit}>
              <div className="space-y-3">
                <label className="font-bold ml-2" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#e8bdd9', display: 'block' }}>
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="John & Jane Doe"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  className="w-full bg-transparent px-2 py-3 text-white focus:outline-none transition-colors font-cinzel tracking-wide"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}
                  onFocus={(e) => (e.target.style.borderBottomColor = '#e8bdd9')}
                  onBlur={(e) => (e.target.style.borderBottomColor = 'rgba(255,255,255,0.2)')}
                />
              </div>

              <div className="space-y-3">
                <label className="font-bold ml-2" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#e8bdd9', display: 'block' }}>
                  Guests
                </label>
                <div className="relative">
                  <select
                    value={rsvpGuests}
                    onChange={(e) => setRsvpGuests(e.target.value)}
                    className="w-full bg-transparent px-2 py-3 text-white focus:outline-none transition-colors font-cinzel tracking-wide appearance-none cursor-pointer"
                    style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}
                  >
                    <option value="1" style={{ background: '#2c2a26', color: 'white' }}>1 Guest (Just Me)</option>
                    <option value="2" style={{ background: '#2c2a26', color: 'white' }}>2 Guests</option>
                    <option value="3" style={{ background: '#2c2a26', color: 'white' }}>3 Guests</option>
                    <option value="4" style={{ background: '#2c2a26', color: 'white' }}>4 Guests</option>
                    <option value="0" style={{ background: '#2c2a26', color: '#e8bdd9' }}>Regretfully Decline</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg className="w-3 h-3 text-[#e8bdd9]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="font-bold ml-2" style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.3em', color: '#e8bdd9', display: 'block' }}>
                  Dietary Requirements
                </label>
                <input
                  type="text"
                  placeholder="Allergies, Vegan, etc."
                  value={rsvpDiet}
                  onChange={(e) => setRsvpDiet(e.target.value)}
                  className="w-full bg-transparent px-2 py-3 text-white focus:outline-none transition-colors font-cinzel tracking-wide"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.2)', fontSize: 'clamp(1rem, 2.5vw, 1.25rem)' }}
                  onFocus={(e) => (e.target.style.borderBottomColor = '#e8bdd9')}
                  onBlur={(e) => (e.target.style.borderBottomColor = 'rgba(255,255,255,0.2)')}
                />
              </div>

                <div style={{ paddingTop: '2.5rem' }}>
                  <button
                    type="submit"
                    className="w-full text-stone-900 rounded-full font-bold uppercase inline-flex justify-center items-center gap-4 transition-all duration-300 group"
                    disabled={rsvpLoading}
                    style={{
                      background: '#f1d6e8',
                      padding: '1.25rem',
                      letterSpacing: '0.3em',
                    fontSize: 'clamp(10px, 1.5vw, 14px)',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.boxShadow = '0 0 30px rgba(255,255,255,0.2)' }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = '#f1d6e8'; e.currentTarget.style.boxShadow = 'none' }}
                  >
                    <span className="w-1.5 h-1.5 bg-stone-900 rotate-45 group-hover:scale-150 transition-transform" />
                    {rsvpLoading ? 'Sending...' : 'Send RSVP'}
                    <span className="w-1.5 h-1.5 bg-stone-900 rotate-45 group-hover:scale-150 transition-transform" />
                    {rsvpLoading && (
                      <span className="ml-1 w-3 h-3 border-2 border-stone-900/70 border-t-transparent rounded-full animate-spin" />
                    )}
                  </button>
                </div>
            </form>

            <AnimatePresence>
              {rsvpPopupOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[70] flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
                  onClick={() => setRsvpPopupOpen(false)}
                >
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.98, opacity: 0, y: 6 }}
                    transition={{ type: 'spring', stiffness: 140, damping: 16 }}
                    className="bg-[#2c2a26] text-center w-full max-w-md rounded-[2rem] border border-[#e8bdd9]/30 shadow-[0_25px_60px_-20px_rgba(0,0,0,0.6)] relative"
                    style={{ padding: '2.5rem 2rem' }}
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true"
                    aria-live="polite"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#3a362f] flex items-center justify-center mb-4 border border-[#e8bdd9]/30">
                      <span className="block w-2 h-2 bg-[#e8bdd9] rotate-45" />
                    </div>
                    <h3 className="font-playball text-white mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
                      {rsvpGuests === '0' ? 'We Understand' : 'Thank You'}
                    </h3>
                    <p className="text-stone-300 mb-6 leading-relaxed font-light" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
                      {rsvpGuests === '0'
                        ? `${rsvpName.trim() ? `${rsvpName.trim()}, we` : 'We'} received your response. You will be missed.`
                        : `${rsvpName.trim() ? `Thank you, ${rsvpName.trim()}!` : 'Thank you!'} Your RSVP has been received.`}
                    </p>
                    <button
                      type="button"
                      className="text-stone-900 rounded-full font-bold uppercase inline-flex items-center gap-3 transition-all duration-300"
                      style={{
                        background: '#f1d6e8',
                        padding: '0.9rem 2.5rem',
                        letterSpacing: '0.25em',
                        fontSize: '10px',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = 'white'; e.currentTarget.style.boxShadow = '0 0 30px rgba(255,255,255,0.2)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#f1d6e8'; e.currentTarget.style.boxShadow = 'none' }}
                      onClick={() => setRsvpPopupOpen(false)}
                    >
                      Close
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* ── Section 6: Best Wishes ── */}
      <section id="wishes" className="cv-auto py-24 md:py-36 relative flex flex-col items-center overflow-hidden bg-[#fdfaf5]">
        <Img src={MANDALA} alt="" className="absolute mix-blend-multiply pointer-events-none" style={{ top: 0, right: 0, width: '40vw', maxWidth: '500px', opacity: 0.04, transform: 'translate(33%, -33%)' }} />
        <Img src={MANDALA} alt="" className="absolute mix-blend-multiply pointer-events-none" style={{ bottom: '4rem', left: '50%', width: '38vw', maxWidth: '360px', opacity: 0.08, transform: 'translateX(-50%)' }} />

        <div className="container mx-auto px-4 max-w-4xl text-center relative z-10 w-full">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="flex flex-col items-center"
          >
            <div
              className="inline-flex items-center justify-center rounded-full mb-8 mt-4"
              style={{ width: '4rem', height: '4rem', background: 'rgba(248,234,243,0.5)', boxShadow: '0 1px 2px rgba(0,0,0,0.05)', border: '1px solid rgba(241,214,232,0.5)' }}
            >
              <Sparkles className="text-[#f3a7cd]" style={{ width: '2rem', height: '2rem' }} />
            </div>
            <h2 className="font-playball text-[#833f69] mb-6 drop-shadow-sm leading-none" style={{ fontSize: 'clamp(3.5rem, 8vw, 5.5rem)' }}>
              Best Wishes
            </h2>
            <div className="h-px w-24 mb-8 bg-gradient-to-r from-transparent via-[#dd9ec8] to-transparent" />
            <p className="text-stone-500 leading-relaxed max-w-xl mx-auto mb-16 font-light tracking-wide px-4" style={{ fontSize: 'clamp(0.875rem, 2vw, 1.125rem)' }}>
              Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a message, we would be delighted to read it!
            </p>

            <div
              className="w-full max-w-2xl mx-auto bg-white relative group"
              style={{
                padding: 'clamp(1.5rem, 4vw, 3.5rem)',
                boxShadow: '0 30px 60px -15px rgba(0,0,0,0.05)',
                border: '1px solid rgba(248,234,243,0.5)',
                borderRadius: '0 4rem 0 4rem',
              }}
            >
              <div
                className="absolute pointer-events-none transition-colors duration-700"
                style={{
                  inset: '0.5rem',
                  border: '0.5px solid rgba(241,214,232,0.5)',
                  borderRadius: '0 3.5rem 0 3.5rem',
                }}
              />
              <form className="space-y-8 text-left relative z-10" onSubmit={handleWishSubmit}>
                <div className="space-y-3">
                  <label className="font-bold text-stone-400 ml-2" style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.4em', display: 'block' }}>
                    Your Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    value={wishName}
                    onChange={(e) => { setWishName(e.target.value) }}
                    className="w-full bg-stone-50/50 px-4 py-4 text-[#6c3557] placeholder:text-stone-300 focus:outline-none focus:bg-white transition-all font-cinzel tracking-wide rounded-t-lg"
                    style={{ borderBottom: '1px solid #f1d6e8', fontSize: 'clamp(1rem, 2vw, 1.125rem)' }}
                    onFocus={(e) => (e.target.style.borderBottomColor = '#dd9ec8')}
                    onBlur={(e) => (e.target.style.borderBottomColor = '#f1d6e8')}
                  />
                </div>
                <div className="space-y-3">
                  <label className="font-bold text-stone-400 ml-2" style={{ fontSize: '8px', textTransform: 'uppercase', letterSpacing: '0.4em', display: 'block' }}>
                    Your Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Wishing you a lifetime of happiness..."
                    value={wishMessage}
                    onChange={(e) => { setWishMessage(e.target.value) }}
                    className="w-full bg-stone-50/50 px-4 py-4 text-[#6c3557] placeholder:text-stone-300 focus:outline-none focus:bg-white transition-all font-cinzel tracking-wide resize-none rounded-t-lg"
                    style={{ borderBottom: '1px solid #f1d6e8', fontSize: 'clamp(1rem, 2vw, 1.125rem)' }}
                    onFocus={(e) => (e.target.style.borderBottomColor = '#dd9ec8')}
                    onBlur={(e) => (e.target.style.borderBottomColor = '#f1d6e8')}
                  />
                </div>
                <div className="pt-6 flex justify-center">
                  <button
                    type="submit"
                    className="text-white rounded-full font-bold uppercase inline-flex items-center gap-4 transition-all duration-300 group/btn"
                    disabled={wishLoading}
                    style={{
                      background: '#833f69',
                      padding: '1.25rem 3rem',
                      letterSpacing: '0.3em',
                      fontSize: '10px',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.background = '#6c3557'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(108,53,87,0.2)' }}
                    onMouseLeave={(e) => { e.currentTarget.style.background = '#833f69'; e.currentTarget.style.boxShadow = 'none' }}
                  >
                    <span className="w-1.5 h-1.5 bg-white rotate-45 group-hover/btn:scale-150 transition-transform" />
                    {wishLoading ? 'Sending...' : 'Send Wishes'}
                    <span className="w-1.5 h-1.5 bg-white rotate-45 group-hover/btn:scale-150 transition-transform" />
                    {wishLoading && (
                      <span className="ml-1 w-3 h-3 border-2 border-white/80 border-t-transparent rounded-full animate-spin" />
                    )}
                  </button>
                </div>
              </form>
            </div>

            <AnimatePresence>
              {wishPopupOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-[70] flex items-center justify-center bg-black/30 backdrop-blur-sm px-4"
                  onClick={() => setWishPopupOpen(false)}
                >
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0, y: 10 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.98, opacity: 0, y: 6 }}
                    transition={{ type: 'spring', stiffness: 140, damping: 16 }}
                    className="bg-white text-center w-full max-w-md rounded-[2rem] border border-[#f1d6e8] shadow-[0_25px_60px_-20px_rgba(108,53,87,0.35)] relative"
                    style={{ padding: '2.5rem 2rem' }}
                    onClick={(e) => e.stopPropagation()}
                    role="dialog"
                    aria-modal="true"
                    aria-live="polite"
                  >
                    <div className="w-12 h-12 mx-auto rounded-full bg-[#f8eaf3] flex items-center justify-center mb-4 border border-[#f1d6e8]">
                      <span className="block w-2 h-2 bg-[#833f69] rotate-45" />
                    </div>
                    <h3 className="font-playball text-[#6c3557] mb-3" style={{ fontSize: 'clamp(1.75rem, 4vw, 2.5rem)' }}>
                      Thank You
                    </h3>
                    <p className="text-stone-500 mb-6 leading-relaxed font-light" style={{ fontSize: 'clamp(0.9rem, 2vw, 1.05rem)' }}>
                      {wishName.trim() ? `Thank you, ${wishName.trim()}!` : 'Thank you!'} Your wishes have been sent.
                    </p>
                    <button
                      type="button"
                      className="text-white rounded-full font-bold uppercase inline-flex items-center gap-3 transition-all duration-300"
                      style={{
                        background: '#833f69',
                        padding: '0.9rem 2.5rem',
                        letterSpacing: '0.25em',
                        fontSize: '10px',
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.background = '#6c3557'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(108,53,87,0.2)' }}
                      onMouseLeave={(e) => { e.currentTarget.style.background = '#833f69'; e.currentTarget.style.boxShadow = 'none' }}
                      onClick={() => setWishPopupOpen(false)}
                    >
                      Close
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Thank You */}
            <div className="mt-32 md:mt-48 space-y-6 flex flex-col items-center relative w-full" style={{ paddingBottom: '2rem' }}>
              <div
                className="absolute font-playball whitespace-nowrap pointer-events-none z-0 select-none"
                style={{
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  fontSize: 'clamp(15vw, 22vw, 220px)',
                  color: 'rgba(248,234,243,0.4)',
                }}
              >
                Thank You
              </div>
              <p
                className="font-bold relative z-10 bg-[#fdfaf5] rounded-full shadow-sm"
                style={{
                  fontSize: 'clamp(9px, 1.5vw, 11px)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.8em',
                  color: '#bc5f99',
                  padding: '0.5rem 1.5rem',
                  border: '1px solid rgba(248,234,243,0.5)',
                }}
              >
                With Love
              </p>
              <h3
                className="font-playball text-[#6c3557] relative z-10 drop-shadow-sm px-4 pt-4 leading-none"
                style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
              >
                {config.couple.display}
              </h3>
              <motion.img
                initial={{ opacity: 0, y: 24, scale: 0.95 }}
                whileInView={{ opacity: 0.9, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, ease: 'easeOut' }}
                src={MANDALA}
                alt=""
                className="relative z-10 mt-8 object-contain mix-blend-multiply"
                style={{ width: 'clamp(10rem, 25vw, 14rem)', height: 'clamp(10rem, 25vw, 14rem)', filter: 'drop-shadow(0 12px 24px rgba(188,95,153,0.2))' }}
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="py-12 text-center relative z-10 space-y-3 bg-[#fdfaf5]" style={{ borderTop: '1px solid rgba(241,214,232,0.3)' }}>
        <p className="font-bold" style={{ fontSize: 'clamp(8px, 1.2vw, 10px)', textTransform: 'uppercase', letterSpacing: '0.5em', color: '#a8a29e' }}>
          {config.couple.displayUpper} · {config.footer.year}
        </p>
        <p style={{ fontSize: 'clamp(8px, 1.2vw, 9px)', color: '#a8a29e', letterSpacing: '0.1em' }}>
          For inquiries, please contact{' '}
          <a
            href={`tel:${config.footer.contactPhoneHref}`}
            className="hover:text-[#9f4c80] transition-colors font-medium"
            style={{ color: '#bc5f99' }}
          >
            {config.footer.contactName} · {config.footer.contactPhoneLabel}
          </a>
        </p>
        <p style={{ fontSize: '7px', color: '#d6d3d1', letterSpacing: '0.1em', paddingTop: '0.5rem' }}>
          Made with love ♡
        </p>
      </footer>
    </motion.div>
  )
}

// ─── Root App ─────────────────────────────────────────────────────────
export default function App() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <main
      className={`h-[100dvh] w-full bg-[#fdfaf5] transition-all duration-1000 font-montserrat ${
        isOpen
          ? 'overflow-y-auto overflow-x-hidden'
          : 'overflow-hidden flex items-center justify-center'
      } relative`}
    >
      <AnimatePresence mode="wait">
        {isOpen ? (
          <Invitation key="invitation" onClose={() => setIsOpen(false)} />
        ) : (
          <EnvelopeScreen key="envelope" onOpen={() => setIsOpen(true)} />
        )}
      </AnimatePresence>
    </main>
  )
}
