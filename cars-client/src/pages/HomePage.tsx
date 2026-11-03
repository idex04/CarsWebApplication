import { Link } from 'react-router';

export default function HomePage() {
  return (
    <div className="card">
      <h1>Cars Client</h1>
      <p>
        Aplikacja kliencka w React + TypeScript obsługująca katalog samochodów z
        wykorzystaniem lokalnego serwera REST API (json-server).
      </p>
      <Link to="/cars" className="btn btn-primary">
        Przejdź do listy samochodów
      </Link>
    </div>
  );
}