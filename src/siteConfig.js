import newsItems from "../config/news.json";
import siteData from "../config/site.json";
import publicationItems from "../config/publications.json";
import experienceItems from "../config/experience.json";
import projectItems from "../config/projects.json";
import heroData from "../config/hero.json";
import aboutData from "../config/about.json";
import educationData from "../config/education.json";
import awardsData from "../config/awards.json";
import presentationItems from "../config/presentations.json";
import themeSource from "../config/theme.jsonc?raw";
import previewItems from "../config/publication-previews.json";
import { parseConfig } from "./utils/parseConfig";

const theme = parseConfig(themeSource, "config/theme.jsonc", true);

const assets = import.meta.glob("./assets/**/*", {
  eager: true,
  query: "?url",
  import: "default",
});

function resolveAsset(path) {
  if (!path) return path;
  const key = path.startsWith("assets/") ? `./${path}` : path;
  const asset = assets[key];
  if (!asset) throw new Error(`Config references an unknown asset: ${path}`);
  return asset;
}

export { newsItems };
export const site = siteData;

export const scholarProfileUrl = heroData.socialLinks.find(link => link.icon === "scholar")?.url;
export const publicationPreviews = Object.fromEntries(
  Object.entries(previewItems).map(([id, preview]) => [id, {
    ...preview,
    figure: resolveAsset(preview.figure),
  }]),
);

export const hero = {
  ...heroData,
  profileImage: resolveAsset(heroData.profileImage),
  brandLogo: resolveAsset(heroData.brandLogo),
  primaryLinks: heroData.primaryLinks.map((link) => ({
    ...link,
    url: link.asset ? resolveAsset(link.asset) : link.url,
  })),
};

export const about = aboutData;

export const education = {
  ...educationData,
  items: educationData.items.map((item) => ({ ...item, logo: resolveAsset(item.logo) })),
};
export const awards = awardsData;
export const presentations = presentationItems;
export function isSectionVisible(section) {
  return section.enabled === true && Array.isArray(section.items) && section.items.length > 0;
}

export const publications = publicationItems.map((publication) => ({
  ...publication,
  image: resolveAsset(publication.image),
}));

// Experience entries are written one role per item; the page groups roles by
// organization (like LinkedIn) and lists ongoing positions first.
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const today = new Date();
function toMonthIndex(value) {
  if (/present/i.test(value)) return today.getFullYear() * 12 + today.getMonth();
  const [year, month = "1"] = value.split(".");
  return Number(year) * 12 + Number(month) - 1;
}
function formatMonth(value) {
  if (/present/i.test(value)) return "Present";
  const [year, month] = value.split(".");
  return month ? `${MONTHS[Number(month) - 1]} ${year}` : year;
}
// LinkedIn-style label, e.g. "Mar 2025 - Present · 1 yr 10 mos".
export function periodLabel(start, end) {
  const months = toMonthIndex(end) - toMonthIndex(start) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const length = [years && `${years} yr${years > 1 ? "s" : ""}`, rest && `${rest} mo${rest > 1 ? "s" : ""}`].filter(Boolean).join(" ");
  const range = start === end ? formatMonth(start) : `${formatMonth(start)} - ${formatMonth(end)}`;
  return `${range} · ${length}`;
}

// Total months actually held across roles (overlaps counted once, gaps excluded).
function tenureLabel(roles) {
  const months = new Set();
  roles.forEach((role) => {
    for (let m = toMonthIndex(role.start); m <= toMonthIndex(role.end); m += 1) months.add(m);
  });
  const years = Math.floor(months.size / 12);
  const rest = months.size % 12;
  return [years && `${years} yr${years > 1 ? "s" : ""}`, rest && `${rest} mo${rest > 1 ? "s" : ""}`].filter(Boolean).join(" ");
}

function periodBounds(period) {
  const [start, end = start] = period.split(/\s*[—–-]\s*/).map((part) => part.trim());
  return { start, end, ongoing: /present/i.test(end) };
}

export const experiences = Object.values(experienceItems.reduce((groups, experience) => {
  const group = groups[experience.organization] ??= {
    organization: experience.organization,
    logo: resolveAsset(experience.logo),
    roles: [],
  };
  const bounds = periodBounds(experience.period);
  group.roles.push({ ...experience, ...bounds, periodLabel: periodLabel(bounds.start, bounds.end) });
  return groups;
}, {})).map((group) => {
  const roles = [...group.roles].sort((a, b) => Number(b.ongoing) - Number(a.ongoing) || (a.ongoing ? 0 : toMonthIndex(b.end) - toMonthIndex(a.end)));
  const ongoing = roles.some((role) => role.ongoing);
  const start = roles.reduce((min, role) => (role.start < min ? role.start : min), roles[0].start);
  const end = ongoing ? "Present" : roles.reduce((max, role) => (role.end > max ? role.end : max), roles[0].end);
  const latestStart = roles.reduce((max, role) => (role.start > max ? role.start : max), roles[0].start);
  return {
    ...group, roles, ongoing, start, end, latestStart,
    period: start === end ? start : `${start} — ${end}`,
    periodLabel: periodLabel(start, end),
    tenureLabel: tenureLabel(roles),
    badge: ongoing ? "Now" : end.slice(0, 4),
  };
}).sort((a, b) => Number(b.ongoing) - Number(a.ongoing)
  || (a.ongoing ? b.latestStart.localeCompare(a.latestStart) : b.end.localeCompare(a.end)));

export const projects = projectItems.map((project) => ({
  ...project,
  image: resolveAsset(project.image),
  video: resolveAsset(project.video),
}));

export function applyTheme() {
  Object.entries(theme).forEach(([name, value]) => {
    if (value) document.documentElement.style.setProperty(name, value);
  });
}
