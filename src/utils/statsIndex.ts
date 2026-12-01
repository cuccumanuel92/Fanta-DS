const sources = import.meta.glob("../data/fc_stats_flat.json", { eager: true, import: "default" });
const raw = sources["../data/fc_stats_flat.json"] ?? [];

export type FcStat = {
  id: string;
  role: "P" | "D" | "C" | "A";
  name: string;
  team: string;
  pg: number;
  mv: number;
  fm: number;
  gf: number;
  ass: number;
  amm: number;
  esp: number;
  au: number;
  rs: number;
  rf: number;
  rp: number;
};

const norm = (s: string) =>
  (s ?? "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’`]/g, "")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

export const makeKey = (role: string, name: string, team: string) =>
  `${role}|${norm(name)}|${norm(team)}`;

const stats = Array.isArray(raw) ? raw as FcStat[] : [];
export const statsAvailable = stats.length > 0;
if (!statsAvailable) console.warn("FantaDS: statistiche storiche non disponibili; nessun dato sintetico utilizzato.");

export const statsByKey = new Map<string, FcStat>(
  stats.map((s) => [makeKey(s.role, s.name, s.team), s])
);