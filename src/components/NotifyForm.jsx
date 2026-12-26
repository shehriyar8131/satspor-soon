import { useState } from 'react';

export default function NotifyForm() {
  const [email, setEmail]       = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError]       = useState('');

  const isValid = (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitted(true);
    setEmail('');
  };

  if (submitted) {
    return (
      <div className="cs-toast" role="status">
        ✅ &nbsp;You're on the list! We'll notify you at launch.
      </div>
    );
  }

  return (
    <form className="cs-notify-form" onSubmit={handleSubmit} noValidate>
      <input
        type="email"
        className="cs-notify-input"
        placeholder="Enter your email address"
        value={email}
        onChange={(e) => { setEmail(e.target.value); setError(''); }}
        aria-label="Email address"
        required
      />
      <button type="submit" className="cs-notify-btn">
        Notify Me
      </button>
      {error && (
        <p style={{ color: '#ff6b6b', fontSize: '0.82rem', width: '100%', marginTop: '4px' }}>
          {error}
        </p>
      )}
    </form>
  );
}
