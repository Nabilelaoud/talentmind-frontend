"use client";

import { useState } from "react";
import { submitContact } from "../../services/api";
import { useGlobal } from "../../context/GlobalContext";

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  need: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  need: "demo",
  message: "",
};

export default function ContactForm() {
  const { contactStatus, setContactStatus, showToast } = useGlobal();
  const [form, setForm] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const setField = (k: keyof FormState, v: string) => {
    setForm((f) => ({ ...f, [k]: v }));
  };

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.name.trim()) e.name = "Nom requis";
    if (!form.company.trim()) e.company = "Entreprise requise";
    if (!form.email.trim()) e.email = "Email requis";
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = "Email invalide";
    if (!form.message.trim()) e.message = "Message requis";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const onSubmit = async (ev: React.FormEvent) => {
    ev.preventDefault();
    if (!validate()) return;

    setContactStatus({ loading: true, success: false, error: null });

    try {
      await submitContact(form);
      setContactStatus({ loading: false, success: true, error: null });
      showToast("success", "Message envoyé avec succès ✅");
      setForm(initialState);
      setErrors({});
    } catch (err: any) {
      setContactStatus({
        loading: false,
        success: false,
        error: err?.message || "Erreur",
      });
      showToast("error", err?.message || "Erreur lors de l’envoi ❌");
    }
  };

  return (
    <main className="p-10 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Contact / Demander une démo
      </h1>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <input
            className="border p-2 w-full bg-transparent"
            placeholder="Nom *"
            value={form.name}
            onChange={(e) => setField("name", e.target.value)}
          />
          {errors.name && (
            <p className="text-red-400 text-sm mt-1">{errors.name}</p>
          )}
        </div>

        <div>
          <input
            className="border p-2 w-full bg-transparent"
            placeholder="Entreprise *"
            value={form.company}
            onChange={(e) => setField("company", e.target.value)}
          />
          {errors.company && (
            <p className="text-red-400 text-sm mt-1">{errors.company}</p>
          )}
        </div>

        <div>
          <input
            className="border p-2 w-full bg-transparent"
            placeholder="Email *"
            value={form.email}
            onChange={(e) => setField("email", e.target.value)}
          />
          {errors.email && (
            <p className="text-red-400 text-sm mt-1">{errors.email}</p>
          )}
        </div>

        <div>
          <input
            className="border p-2 w-full bg-transparent"
            placeholder="Téléphone"
            value={form.phone}
            onChange={(e) => setField("phone", e.target.value)}
          />
        </div>

        <div>
          <select
            className="border p-2 w-full bg-black"
            value={form.need}
            onChange={(e) => setField("need", e.target.value)}
          >
            <option value="demo">Demander une démo</option>
            <option value="expert">Parler à un expert</option>
            <option value="rh">Conseil RH</option>
            <option value="hub">TalentMind Hub</option>
            <option value="maroc">Filiales Maroc</option>
          </select>
        </div>

        <div>
          <textarea
            className="border p-2 w-full bg-transparent min-h-[120px]"
            placeholder="Message *"
            value={form.message}
            onChange={(e) => setField("message", e.target.value)}
          />
          {errors.message && (
            <p className="text-red-400 text-sm mt-1">{errors.message}</p>
          )}
        </div>

        <button
          disabled={contactStatus.loading}
          className="bg-white text-black px-4 py-2 disabled:opacity-60"
        >
          {contactStatus.loading ? "Envoi..." : "Envoyer"}
        </button>

        {contactStatus.success && (
          <p className="text-green-400 text-sm">Envoyé ✅</p>
        )}
        {contactStatus.error && (
          <p className="text-red-400 text-sm">{contactStatus.error}</p>
        )}
      </form>
    </main>
  );
}
