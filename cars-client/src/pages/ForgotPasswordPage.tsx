import { useState, type SyntheticEvent } from 'react';
import { Link } from 'react-router';
import { forgotPassword } from '../services/authService';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      setIsSubmitting(true);
      setError(null);
      const result = await forgotPassword(email);
      setMessage(result);
    } catch {
      setError('Wystąpił błąd podczas wysyłania wiadomości.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="card">
      <h1>Odzyskiwanie hasła</h1>
      {message && <p>{message}</p>}
      {error && <p className="error-msg">{error}</p>}
      <form className="car-form" onSubmit={handleSubmit}>
        <label>
          Podaj swój adres e-mail
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Wysyłanie...' : 'Wyślij link resetujący'}
        </button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        <Link to="/login">Wróć do logowania</Link>
      </p>
    </section>
  );
}