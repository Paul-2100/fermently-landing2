import React, { useState } from 'react';
import { supabase } from '../utils/supabaseClient';

export default function FormulaireContact() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const form = e.currentTarget;
    const name = (form.elements.namedItem('nom') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;

    const { error } = await supabase.from('contacts').insert([{ name, email, message }]);
    setLoading(false);

    if (error) {
      setError("Erreur lors de l'envoi. Veuillez réessayer.");
    } else {
      setSubmitted(true);
    }
  };

  return (
    <section className="contact-section">
      <h2>Contactez-nous</h2>
      {submitted ? (
        <p className="merci">Merci pour votre message !</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="text" name="nom" placeholder="Votre nom" required />
          <input type="email" name="email" placeholder="Votre email" required />
          <textarea name="message" placeholder="Votre message" required />
          <button type="submit" disabled={loading}>{loading ? "Envoi..." : "Envoyer"}</button>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </form>
      )}
      <style jsx>{`
        .contact-section {
          background: #f6f6f6;
          padding: 48px 20px;
          border-radius: 24px;
          max-width: 420px;
          margin: 40px auto;
          box-shadow: 0 4px 24px rgba(200, 180, 180, 0.08);
        }
        h2 {
          color: #7d7d7d;
          margin-bottom: 24px;
          font-family: 'Montserrat', sans-serif;
        }
        form {
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        input, textarea {
          padding: 12px;
          border: 1px solid #e0cfcf;
          border-radius: 8px;
          font-size: 1rem;
          background: #fff8f4;
        }
        textarea {
          min-height: 80px;
          resize: vertical;
        }
        button {
          background: #f8bfae;
          color: #5a5a5a;
          border: none;
          border-radius: 8px;
          padding: 12px;
          font-size: 1.1rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        button:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }
        button:hover {
          background: #fceabb;
        }
        .merci {
          color: #5a5a5a;
          font-size: 1.1rem;
        }
      `}</style>
    </section>
  );
}