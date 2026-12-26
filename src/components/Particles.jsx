import { useMemo } from 'react';

const PARTICLE_COUNT = 18;

export default function Particles() {
  const particles = useMemo(() =>
    Array.from({ length: PARTICLE_COUNT }, (_, i) => ({
      id: i,
      left:     `${Math.random() * 100}%`,
      width:    `${Math.random() * 4 + 2}px`,
      duration: `${Math.random() * 14 + 10}s`,
      delay:    `${Math.random() * 10}s`,
      bottom:   `-${Math.random() * 20 + 5}%`,
    })), []);

  return (
    <div className="cs-particles" aria-hidden="true">
      {particles.map((p) => (
        <span
          key={p.id}
          className="cs-particle"
          style={{
            left:             p.left,
            bottom:           p.bottom,
            width:            p.width,
            height:           p.width,
            animationDuration: p.duration,
            animationDelay:    p.delay,
          }}
        />
      ))}
    </div>
  );
}
