"use client";

import { MapPin, Users, Calendar, ArrowRight, Activity, Map as MapIcon } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import TurfMap from '../components/TurfMap';

export default function TurfSyncDashboard() {
  // We added 'coords' to each match
  const [matchList, setMatchList] = useState([
    { id: 1, turf: 'Total Football Ayub Park', time: 'Tonight, 8:00 PM', currentPlayers: 8, maxPlayers: 10, price: 'Rs. 500', level: 'Intermediate', joined: false, coords: [33.5684, 73.0822] },
    { id: 2, turf: 'Sports 360, Bahria Town', time: 'Tomorrow, 9:00 PM', currentPlayers: 4, maxPlayers: 10, price: 'Rs. 600', level: 'Casual', joined: false, coords: [33.5415, 73.0921] },
    { id: 3, turf: 'Kickers, DHA Phase 1', time: 'Friday, 7:00 PM', currentPlayers: 9, maxPlayers: 10, price: 'Rs. 500', level: 'Competitive', joined: false, coords: [33.5280, 73.1160] },
    { id: 4, turf: 'Futsal Arena, H-8 / SZABIST', time: 'Saturday, 6:00 PM', currentPlayers: 6, maxPlayers: 10, price: 'Rs. 700', level: 'Casual', joined: false, coords: [33.6705, 73.0683] },
  ]);

  // State to control where the map is currently looking
  const [activeCoords, setActiveCoords] = useState<[number, number]>([33.6844, 73.0479]);

  const handleJoinMatch = (matchId: number) => {
    setMatchList(currentList => 
      currentList.map(match => {
        if (match.id === matchId && !match.joined && match.currentPlayers < match.maxPlayers) {
          return { ...match, currentPlayers: match.currentPlayers + 1, joined: true };
        }
        return match;
      })
    );
  };

  return (
    <main className="min-h-screen p-8 max-w-6xl mx-auto">
      <header className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="bg-emerald-500 p-2 rounded-lg">
            <Activity className="text-slate-900 w-6 h-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">Turf<span className="text-emerald-400">Sync</span></h1>
        </div>
        <button className="bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-full text-sm font-medium transition-colors">
          Connect Wallet / Profile
        </button>
      </header>

      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col justify-center"
        >
          <h2 className="text-5xl font-extrabold leading-tight mb-4 text-white">
            Find Your Squad in <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Rawalpindi
            </span>
          </h2>
          <p className="text-slate-400 text-lg mb-8 max-w-md">
            Drop into local 5-a-side matches, check real-time turf availability, and build your ultimate local lineup.
          </p>
          <div className="flex gap-4">
            <button className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-all">
              Find a Match <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>

        {/* We pass the activeCoords state into the map component */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="bg-slate-800 rounded-3xl p-1 aspect-video relative flex items-center justify-center shadow-xl z-0"
        >
          <TurfMap center={activeCoords} />
        </motion.div>
      </div>

      <motion.h3 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-xl font-bold mb-6 text-white flex items-center gap-2"
      >
        <Calendar className="w-5 h-5 text-emerald-400" /> Open Lobbies Nearby
      </motion.h3>
      
      <div className="grid md:grid-cols-4 gap-6">
        {matchList.map((match, index) => (
          <motion.div 
            key={match.id} 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
            className={`bg-slate-800/50 border p-6 rounded-2xl transition-colors ${match.joined ? 'border-emerald-500/50' : 'border-slate-700 hover:border-emerald-500/30'}`}
          >
            <div className="flex justify-between items-start mb-4">
              <span className="bg-slate-700 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {match.level}
              </span>
              {/* This button triggers the map animation */}
              <button 
                onClick={() => setActiveCoords(match.coords as [number, number])}
                className="text-slate-400 hover:text-emerald-400 transition-colors flex items-center gap-1 text-sm bg-slate-800 px-2 py-1 rounded-md"
              >
                <MapIcon className="w-4 h-4" /> View Map
              </button>
            </div>
            
            <h4 className="text-lg font-bold text-white mb-2">{match.turf}</h4>
            
            <p className="text-slate-400 text-sm mb-6 flex items-center gap-2">
              <Calendar className="w-4 h-4" /> {match.time}
            </p>
            
            <div className="mb-4">
              <div className="flex justify-between text-sm mb-2">
                <span className="text-slate-300 flex items-center gap-1"><Users className="w-4 h-4"/> Squad Size</span>
                <span className="text-emerald-400 font-bold">{match.currentPlayers}/{match.maxPlayers}</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-emerald-400 to-cyan-400 h-2 rounded-full transition-all duration-500" 
                  style={{ width: `${(match.currentPlayers / match.maxPlayers) * 100}%` }}
                ></div>
              </div>
            </div>

            <button 
              onClick={() => handleJoinMatch(match.id)}
              disabled={match.joined || match.currentPlayers === match.maxPlayers}
              className={`w-full py-3 rounded-xl font-bold transition-all mt-2 ${
                match.joined 
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 cursor-default'
                  : 'bg-slate-700 hover:bg-emerald-500 hover:text-slate-900 text-white'
              }`}
            >
              {match.joined ? 'Squad Joined ✓' : 'Join Squad'}
            </button>
          </motion.div>
        ))}
      </div>
    </main>
  );
}