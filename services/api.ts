export type Pillar = {
  title: string;
  description: string;
};

export type SolutionBlock = {
  title: string;
  items: string[];
};

export async function getPillars(): Promise<Pillar[]> {
  // Here we simulate fetching data
  return [
    {
      title: "Conseil RH",
      description: "Accompagnement stratégique en gestion du capital humain.",
    },
    {
      title: "TalentMind Hub",
      description: "Recrutement intelligent, matching IA et dashboards RH.",
    },
    {
      title: "Filiales Maroc",
      description: "Accompagnement RH et administratif pour l’implantation.",
    },
  ];
}

export async function getSolutions(): Promise<SolutionBlock[]> {
  return [
    {
      title: "Stratégies de gestion du capital humain",
      items: ["Audit RH", "Organisation & processus", "Plans de formation"],
    },
    {
      title: "TalentMind Hub",
      items: ["CVthèque", "Matching IA", "Dashboards RH"],
    },
    {
      title: "Accompagnement filiales au Maroc",
      items: ["Onboarding RH", "Administration", "Gestion opérationnelle"],
    },
  ];
}

export async function submitContact(formData: Record<string, any>) {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(formData),
  });

  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    throw new Error(data?.message || "Erreur lors de l’envoi du formulaire.");
  }

  return res.json();
}
