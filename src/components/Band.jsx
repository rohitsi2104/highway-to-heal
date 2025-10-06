import React from 'react'

export default function Band(){
  return (
    <section id="events" className="section">
      <div className="container">
        <h2 className="text-3xl md:text-4xl font-bold text-forest">The Heart of the Event: Music & Mirth 🎶</h2>
        <p className="mt-3 text-slate-600 max-w-3xl">Gather around the bonfire for electrifying performances by our special guest band. Sing along or simply relax and let the music transport you under the vast, star-studded sky.</p>
        <img className="mt-8 w-full rounded-2xl shadow-soft" src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop" alt="live band" />
      </div>
    </section>
  )
}
