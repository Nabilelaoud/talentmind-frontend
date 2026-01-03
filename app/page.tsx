import HomeClient from "./home/HomeClient";

export const metadata = {
  title: "TalentMind – Conseil RH & Capital Humain",
  description:
    "TalentMind accompagne les entreprises dans la stratégie RH, le pilotage du capital humain et les solutions innovantes basées sur l’IA.",
};

export default function HomePage() {
  return <HomeClient />;
}
