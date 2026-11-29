import { useState, useEffect } from 'react';

export default function QiblaFinder() {
  const [direction, setDirection] = useState<number | null>(null);
  const [location, setLocation] = useState<{ lat: number; lon: number; city: string } | null>(null);
  const [permission, setPermission] = useState<'prompt' | 'granted' | 'denied'>('prompt');
  const [heading, setHeading] = useState(0);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(pos => {
        setLocation({ lat: pos.coords.latitude, lon: pos.coords.longitude, city: 'Detecting...' });
        fetch(`https://nominatim.openstreetmap.org/reverse?lat=${pos.coords.latitude}&lon=${pos.coords.longitude}&format=json`).then(r => r.json()).then(d => setLocation(l => l ? { ...l, city: d.address?.city || d.address?.town || 'Unknown' } : null));
        const kaaba = { lat: 21.4225, lon: 39.8262 };
        const dLon = (kaaba.lon - pos.coords.longitude) * Math.PI / 180;
        const lat1 = pos.coords.latitude * Math.PI / 180;
        const lat2 = kaaba.lat * Math.PI / 180;
        const y = Math.sin(dLon) * Math.cos(lat2);
        const x = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(dLon);
        const bearing = (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
        setDirection(bearing);
      }, () => setPermission('denied'));
    }
  }, []);

  useEffect(() => {
    const handleOrientation = (e: DeviceOrientationEvent) => { if (e.alpha !== null) setHeading(e.alpha); };
    window.addEventListener('deviceorientation', handleOrientation);
    return () => window.removeEventListener('deviceorientation', handleOrientation);
  }, []);

  const rotate = direction !== null ? `rotate(${(direction - heading + 360) % 360}deg)` : 'rotate(0deg)';

  return (
    <div class="max-w-md mx-auto space-y-6 text-center">
      <div class="card p-8">
        <h3 class="font-serif text-xl font-semibold text-olive-dark mb-4">Qibla Direction</h3>
        {permission === 'denied' ? (
          <div class="text-center py-8"><span class="text-4xl mb-4 block">📍</span><p class="text-olive-mid mb-4">Location access denied. Please enable in browser settings.</p><button onClick={() => window.location.reload()} class="btn-primary">Retry</button></div>
        ) : !direction ? (
          <div class="py-8"><div class="animate-spin rounded-full h-12 w-12 border-4 border-olive-primary border-t-transparent mx-auto mb-4"></div><p class="text-olive-mid">Detecting location...</p></div>
        ) : (
          <div>
            <p class="text-olive-mid mb-4">Your location: <span class="font-medium text-olive-dark">{location?.city}</span></p>
            <div class="relative w-64 h-64 mx-auto mb-6">
              <div class="absolute inset-0 border-4 border-olive-light rounded-full"></div>
              <div class="absolute inset-0 border-4 border-gold rounded-full" style={{ clipPath: 'polygon(50% 0%, 50% 50%, 100% 50%)', transform: 'rotate(-90deg)' }}></div>
              <div class="absolute inset-0 flex items-center justify-center"><div class="w-16 h-16 bg-olive-primary rounded-full flex items-center justify-center text-white font-arabic font-bold text-2xl" style={{ transform: rotate }}>كعبه</div></div>
              <div class="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-red-500" style={{ transformOrigin: 'bottom center', transform: `rotate(${rotate.replace('rotate(', '').replace('deg)', '')}deg)` }}></div>
            </div>
            <p class="font-mono text-2xl font-bold text-olive-dark mb-2">{direction?.toFixed(1)}°</p>
            <p class="text-sm text-olive-mid">From True North</p>
          </div>
        )}
      </div>
      <div class="card p-4 bg-olive-light"><p class="text-sm text-olive-mid">💡 For best accuracy, calibrate your device compass by moving it in a figure-8 pattern.</p></div>
    </div>
  );
}
