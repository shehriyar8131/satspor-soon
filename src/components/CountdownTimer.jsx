import useCountdown from '../hooks/useCountdown';

const pad = (n) => String(n).padStart(2, '0');

const units = [
  { key: 'days',    label: 'Days' },
  { key: 'hours',   label: 'Hours' },
  { key: 'minutes', label: 'Minutes' },
  { key: 'seconds', label: 'Seconds' },
];

export default function CountdownTimer({ targetDate }) {
  const timeLeft = useCountdown(targetDate);

  return (
    <div className="cs-countdown-wrap">
      {units.map(({ key, label }) => (
        <div key={key} className="cs-countdown-box">
          <span className="cs-countdown-num">{pad(timeLeft[key])}</span>
          <span className="cs-countdown-label">{label}</span>
        </div>
      ))}
    </div>
  );
}
