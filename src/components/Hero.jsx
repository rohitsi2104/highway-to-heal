import React from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section id="about" className="relative h-[84vh] grid place-items-center overflow-hidden">
      <img
        src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1920&auto=format&fit=crop"
        alt="mountain tents"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* subtle gradient to keep text readable but keep the bright feel */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-black/20" />

      <div className="relative z-10 text-center text-white max-w-3xl px-4">
        <h1
          className="text-6xl md:text-7xl mb-2 tracking-widest"
          style={{ fontFamily: '"Permanent Marker", cursive' }}
        >
          HIGHWAY TO HEAL
        </h1>
        <p className="text-base md:text-lg text-white/90">
          Unwind. Reconnect. Discover. Your Week-Long Mountain Escape Awaits.
        </p>

        <Link to="/booking" className="btn-dark mt-4">
          Book Your Hill Escape
        </Link>

        {/* dots under hero, center-aligned */}
        <div className="dots">
          <span className="active"></span>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </section>
  )
}
