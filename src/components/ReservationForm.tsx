import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";

export default function ReservationForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:00");
  const [guests, setGuests] = useState("2");
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(
      `Merci ${name} ! Votre demande pour ${guests} personne(s), le ${date} à ${time}, est prête.`
    );
  }

  return (
    <section id="reservations" className="border-t border-white/10 pt-8">
      <p className="text-xs uppercase tracking-[0.2em] text-[#c8a65d]">
        Votre expérience
      </p>

      <h2 className="mt-3 font-serif text-2xl">
        Réservations
      </h2>

      <div className="mt-3 h-0.5 w-12 bg-[#c8a65d]" />

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="name" className="mb-2 block text-xs text-white/70">
            Nom complet
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Votre nom"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/40 focus:border-[#c8a65d]"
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
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="vous@exemple.com"
            className="w-full border border-white/15 bg-white/5 px-4 py-3 text-sm outline-none transition placeholder:text-white/40 focus:border-[#c8a65d]"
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
              value={date}
              onChange={(event) => setDate(event.target.value)}
              className="w-full min-w-0 border border-white/15 bg-[#103642] px-2 py-3 text-sm text-white outline-none focus:border-[#c8a65d]"
            />
          </div>

          <div>
            <label htmlFor="time" className="mb-2 block text-xs text-white/70">
              Heure
            </label>
            <select
              id="time"
              name="time"
              value={time}
              onChange={(event) => setTime(event.target.value)}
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
          <label htmlFor="guests" className="mb-2 block text-xs text-white/70">
            Nombre de personnes
          </label>
          <select
            id="guests"
            name="guests"
            value={guests}
            onChange={(event) => setGuests(event.target.value)}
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
          className="w-full bg-[#c8a65d] px-5 py-4 text-xs font-semibold uppercase tracking-widest text-[#092c39] transition hover:bg-[#e1c47d]"
        >
          Envoyer ma demande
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
          Ceci est une démonstration : aucune réservation réelle
          n'est transmise au restaurant.
        </p>
      </form>
    </section>
  );
}