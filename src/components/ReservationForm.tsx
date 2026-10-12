import React, { useState, type FormEvent } from 'react';
import { CheckCircle2 } from "lucide-react";

interface ReservationData {
  nom: string;
  telephone: string;
  email: string;
  date: string;
  heure: string;
  personnes: string;
}

export default function ReservationForm() {
  const [formData, setFormData] = useState<ReservationData>({
    nom: '',
    telephone: '',
    email: '',
    date: '',
    heure: '19:00',
    personnes: '2',
  });

  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("Envoi de la réservation en cours...");

    try {
      // ⚠️ Remplace 'VOTRE_ID_FORMSPREE' par ton vrai lien Formspree
      const response = await fetch("https://formspree.io/f/xrpeaden", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage(
          `Merci ${formData.nom} ! Votre demande pour ${formData.personnes} personne(s), le ${formData.date} à ${formData.heure}, a bien été envoyée au restaurant.`
        );
        // Réinitialisation du formulaire après succès
        setFormData({
          nom: '',
          telephone: '',
          email: '',
          date: '',
          heure: '19:00',
          personnes: '2',
        });
      } else {
        setMessage("Une erreur s'est produite lors de l'envoi. Veuillez réessayer.");
      }
    } catch {
      setMessage("Erreur de connexion au serveur. Vérifiez votre réseau.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="reservations" className="border-t border-white/10 pt-8">
      <p className="text-xs uppercase tracking-[0.2em] text-[#c8a65d]">
        Votre expérience
      </p>

      <h2 className="mt-3 font-serif text-2xl text-white">
        Réservations
      </h2>

      <div className="mt-3 h-0.5 w-12 bg-[#c8a65d]" />

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="nom" className="mb-2 block text-xs text-white/70">
            Nom complet
          </label>
          <input
            id="nom"
            name="nom"
            autoComplete="name"
            required
            value={formData.nom}
            onChange={handleChange}
            placeholder="Votre nom"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#c8a65d]"
          />
        </div>

        <div>
          <label htmlFor="telephone" className="mb-2 block text-xs text-white/70">
            Téléphone
          </label>
          <input
            id="telephone"
            name="telephone"
            type="tel"
            autoComplete="tel"
            required
            value={formData.telephone}
            onChange={handleChange}
            placeholder="Votre numéro de téléphone"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#c8a65d]"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-xs text-white/70">
            Adresse e-mail
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="vous@exemple.com"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#c8a65d]"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="date" className="mb-2 block text-xs text-white/70">
              Date
            </label>
            <input
              id="date"
              name="date"
              type="date"
              required
              min={new Date().toLocaleDateString("en-CA")}
              value={formData.date}
              onChange={handleChange}
              className="w-full min-w-0 border border-white/15 bg-[#103642] px-2 py-3 text-sm text-white outline-none focus:border-[#c8a65d]"
            />
          </div>

          <div>
            <label htmlFor="heure" className="mb-2 block text-xs text-white/70">
              Heure
            </label>
            <select
              id="heure"
              name="heure"
              value={formData.heure}
              onChange={handleChange}
              className="w-full border border-white/15 bg-[#103642] px-2 py-3 text-sm text-white outline-none focus:border-[#c8a65d]"
            >
              <option value="12:00">12:00</option>
              <option value="13:00">13:00</option>
              <option value="19:00">19:00</option>
              <option value="20:00">20:00</option>
              <option value="21:00">21:00</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="personnes" className="mb-2 block text-xs text-white/70">
            Nombre de personnes
          </label>
          <select
            id="personnes"
            name="personnes"
            value={formData.personnes}
            onChange={handleChange}
            className="w-full border border-white/15 bg-[#103642] px-4 py-3 text-sm text-white outline-none focus:border-[#c8a65d]"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
              <option key={count} value={String(count)}>
                {count} personne{count > 1 ? "s" : ""}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-[#c8a65d] px-5 py-4 text-xs font-semibold uppercase tracking-widest text-[#092c39] transition hover:bg-[#e1c47d] disabled:opacity-50 cursor-pointer"
        >
          {loading ? "Envoi en cours..." : "Envoyer ma demande"}
        </button>

        {message && (
          <div
            role="status"
            className="flex items-start gap-2 border border-[#c8a65d]/40 bg-white/5 p-3 text-sm leading-6 text-white/90"
          >
            <CheckCircle2 className="mt-1 shrink-0 text-[#c8a65d]" size={18} />
            <p>{message}</p>
          </div>
        )}

        <p className="text-xs leading-5 text-white/45">
          Réservation en ligne transmise directement au restaurant.
        </p>
      </form>
    </section>
  );
}