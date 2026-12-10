import React from 'react';
import { Link } from 'react-router-dom';

export const NotFoundPage: React.FC = () => {
  return (
    <section className="pd-80">
      <div className="container grid-2">
        <div className="center">
          <img src="/img/404.png" alt="Page not found" style={{ maxHeight: 320 }} />
        </div>
        <div>
          <h1 className="c-darkpink" style={{ fontSize: 44, marginBottom: 12 }}>
            Error 404
          </h1>
          <h3 style={{ marginBottom: 14 }}>Oops! We couldn&apos;t find that page.</h3>
          <p style={{ color: '#666', marginBottom: 24 }}>
            The page you are looking for may have been moved or does not exist. Let&apos;s get you
            back on track.
          </p>
          <Link to="/" className="btn-awm btn-awm-primary">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
};
