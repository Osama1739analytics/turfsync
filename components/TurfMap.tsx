"use client";

import dynamic from 'next/dynamic';

const LazyMap = dynamic(() => import('./LeafletMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex items-center justify-center text-emerald-400 font-medium">
      Loading Turf Map...
    </div>
  )
});

export default function TurfMap({ center }: { center: [number, number] }) {
  return <LazyMap center={center} />;
}