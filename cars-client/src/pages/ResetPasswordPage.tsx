import { useState, type ChangeEvent, type SyntheticEvent } from 'react';
import { Link, useSearchParams } from 'react-router';
import { resetPassword } from '../services/authService';

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const email = searchParams.get('email');
  const token = searchParams.get('token');

  const [newPassword, setNewPassword] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handlePasswordChange(event: ChangeEvent<HTMLInputElement>) {
    setNewPassword(event.target.value);
  }

  async function handleSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!email || !token) {
      return;
    }

    try {
      setIsSubmitting(true);
      setError(null);
      const result = await resetPassword(email, token, newPassword);
      setMessage(result);
    } catch {
      setError('Nie udało się zmienić hasła.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (!email || !token) {
    return (
      <section className="card">
        <h1>Nieprawidłowy link</h1>
        <Link to="/login">Wróć do logowania</Link>
      </section>
    );
  }

  return (
    <section className="card">
      <h1>Ustaw nowe hasło</h1>
      {message && <p>{message}</p>}
      {error && <p className="error-msg">{error}</p>}
      <form className="car-form" onSubmit={handleSubmit}>
        <label>
          Nowe hasło
          <input
            type="password"
            value={newPassword}
            onChange={handlePasswordChange}
            required
          />
        </label>
        <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
          {isSubmitting ? 'Zapisywanie...' : 'Zmień hasło'}
        </button>
      </form>
      <p style={{ marginTop: '1rem' }}>
        <Link to="/login">Przejdź do logowania</Link>
      </p>
    </section>
  );
}