import type { IconType } from "react-icons";
import {
  SiAntdesign,
  SiCss,
  SiExpress,
  SiExpo,
  SiFramer,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiJsonwebtokens,
  SiMui,
  SiNestjs,
  SiNextdotjs,
  SiNodedotjs,
  SiPrisma,
  SiReact,
  SiReacthookform,
  SiReactquery,
  SiRedux,
  SiSass,
  SiSequelize,
  SiStyledcomponents,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import {
  MdAccountBalance,
  MdApi,
  MdArchitecture,
  MdCheckCircle,
  MdCode,
  MdDescription,
  MdDevices,
  MdLanguage,
  MdPhoneIphone,
  MdSecurity,
  MdSpeed,
  MdStorage,
  MdTranslate,
} from "react-icons/md";
import { FaDatabase, FaExchangeAlt, FaLayerGroup, FaMobileAlt } from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
import { TbBrandReactNative, TbDragDrop } from "react-icons/tb";
import { HiOutlineCube } from "react-icons/hi2";
import { BsFileEarmarkExcelFill } from "react-icons/bs";

type TechMeta = {
  Icon: IconType;
  color: string;
};

const TECH_MAP: Record<string, TechMeta> = {
  react: { Icon: SiReact, color: "#61DAFB" },
  "next.js": { Icon: SiNextdotjs, color: "#000000" },
  nextjs: { Icon: SiNextdotjs, color: "#000000" },
  nestjs: { Icon: SiNestjs, color: "#E0234E" },
  "nestjs / node.js": { Icon: SiNestjs, color: "#E0234E" },
  typescript: { Icon: SiTypescript, color: "#3178C6" },
  javascript: { Icon: SiJavascript, color: "#F7DF1E" },
  "node.js": { Icon: SiNodedotjs, color: "#339933" },
  nodejs: { Icon: SiNodedotjs, color: "#339933" },
  "rest apis": { Icon: MdApi, color: "#009688" },
  "rest api": { Icon: MdApi, color: "#009688" },
  vite: { Icon: SiVite, color: "#646CFF" },
  "ssr / ssg": { Icon: SiNextdotjs, color: "#000000" },
  "component architecture": { Icon: MdArchitecture, color: "#1D4ED8" },
  "feature-based architecture": { Icon: FaLayerGroup, color: "#1D4ED8" },
  "معماری کامپوننت": { Icon: MdArchitecture, color: "#1D4ED8" },
  "معماری مبتنی بر فیچر": { Icon: FaLayerGroup, color: "#1D4ED8" },
  "bileşen mimarisi": { Icon: MdArchitecture, color: "#1D4ED8" },
  "feature-based mimari": { Icon: FaLayerGroup, color: "#1D4ED8" },
  express: { Icon: SiExpress, color: "#000000" },
  "dto validation": { Icon: MdCheckCircle, color: "#1D4ED8" },
  "اعتبارسنجی dto": { Icon: MdCheckCircle, color: "#1D4ED8" },
  "dto doğrulama": { Icon: MdCheckCircle, color: "#1D4ED8" },
  sql: { Icon: BiLogoPostgresql, color: "#4169E1" },
  prisma: { Icon: SiPrisma, color: "#2D3748" },
  typeorm: { Icon: FaDatabase, color: "#FE0900" },
  sequelize: { Icon: SiSequelize, color: "#52B0E7" },
  "multi-tenant models": { Icon: MdStorage, color: "#4479A1" },
  "مدل‌های چندمستأجری": { Icon: MdStorage, color: "#4479A1" },
  "çok kiracılı modeller": { Icon: MdStorage, color: "#4479A1" },
  "react native": { Icon: TbBrandReactNative, color: "#61DAFB" },
  expo: { Icon: SiExpo, color: "#000020" },
  "integrator apps": { Icon: FaMobileAlt, color: "#1D4ED8" },
  "driver apps": { Icon: MdPhoneIphone, color: "#1D4ED8" },
  "اپ اینتگریتور": { Icon: FaMobileAlt, color: "#1D4ED8" },
  "اپ راننده": { Icon: MdPhoneIphone, color: "#1D4ED8" },
  "entegratör uygulamaları": { Icon: FaMobileAlt, color: "#1D4ED8" },
  "sürücü uygulamaları": { Icon: MdPhoneIphone, color: "#1D4ED8" },
  "ant design": { Icon: SiAntdesign, color: "#0170FE" },
  mui: { Icon: SiMui, color: "#007FFF" },
  tailwind: { Icon: SiTailwindcss, color: "#06B6D4" },
  sass: { Icon: SiSass, color: "#CC6699" },
  "framer motion": { Icon: SiFramer, color: "#0055FF" },
  "styled components": { Icon: SiStyledcomponents, color: "#DB7093" },
  "tanstack query": { Icon: SiReactquery, color: "#FF4154" },
  zustand: { Icon: HiOutlineCube, color: "#443E38" },
  "redux toolkit": { Icon: SiRedux, color: "#764ABC" },
  "react hook form": { Icon: SiReacthookform, color: "#EC5990" },
  "jwt / otp auth": { Icon: SiJsonwebtokens, color: "#000000" },
  "jwt / otp": { Icon: SiJsonwebtokens, color: "#000000" },
  "احراز هویت jwt / otp": { Icon: SiJsonwebtokens, color: "#000000" },
  "jwt / otp kimlik doğrulama": { Icon: SiJsonwebtokens, color: "#000000" },
  "claim-based rbac": { Icon: MdSecurity, color: "#1D4ED8" },
  "rbac مبتنی بر claim": { Icon: MdSecurity, color: "#1D4ED8" },
  "claim tabanlı rbac": { Icon: MdSecurity, color: "#1D4ED8" },
  rbac: { Icon: MdSecurity, color: "#1D4ED8" },
  "secure api contracts": { Icon: MdApi, color: "#009688" },
  "قراردادهای امن api": { Icon: MdApi, color: "#009688" },
  "güvenli api sözleşmeleri": { Icon: MdApi, color: "#009688" },
  "signalr realtime": { Icon: FaExchangeAlt, color: "#512BD4" },
  signalr: { Icon: FaExchangeAlt, color: "#512BD4" },
  "بلادرنگ signalr": { Icon: FaExchangeAlt, color: "#512BD4" },
  "signalr gerçek zamanlı": { Icon: FaExchangeAlt, color: "#512BD4" },
  "i18n en / tr": { Icon: MdTranslate, color: "#26A69A" },
  "i18n انگلیسی / ترکی": { Icon: MdTranslate, color: "#26A69A" },
  i18n: { Icon: MdTranslate, color: "#26A69A" },
  "rtl / jalali": { Icon: MdLanguage, color: "#26A69A" },
  "rtl / جلالی": { Icon: MdLanguage, color: "#26A69A" },
  recharts: { Icon: MdSpeed, color: "#22B5BF" },
  exceljs: { Icon: BsFileEarmarkExcelFill, color: "#217346" },
  "psp / bank integrations": { Icon: MdAccountBalance, color: "#1D4ED8" },
  "psp integrations": { Icon: MdAccountBalance, color: "#1D4ED8" },
  "یکپارچه‌سازی psp / بانک": { Icon: MdAccountBalance, color: "#1D4ED8" },
  "psp / banka entegrasyonları": { Icon: MdAccountBalance, color: "#1D4ED8" },
  "e-invoicing": { Icon: MdDescription, color: "#1D4ED8" },
  "e-fatura": { Icon: MdDescription, color: "#1D4ED8" },
  "فاکتور الکترونیک": { Icon: MdDescription, color: "#1D4ED8" },
  git: { Icon: SiGit, color: "#F05032" },
  github: { Icon: SiGithub, color: "#181717" },
  "chrome devtools": { Icon: MdDevices, color: "#4285F4" },
  agile: { Icon: MdSpeed, color: "#1D4ED8" },
  "اجایل": { Icon: MdSpeed, color: "#1D4ED8" },
  "html / css": { Icon: SiHtml5, color: "#E34F26" },
  html: { Icon: SiHtml5, color: "#E34F26" },
  css: { Icon: SiCss, color: "#1572B6" },
  "dnd-kit": { Icon: TbDragDrop, color: "#000000" },
};

const FALLBACK: TechMeta = { Icon: MdCode, color: "#1D4ED8" };

export function getTechMeta(label: string): TechMeta {
  const key = label.trim().toLowerCase().replace(/\s+/g, " ");
  return TECH_MAP[key] ?? FALLBACK;
}

function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
  const raw = hex.replace("#", "");
  if (raw.length !== 3 && raw.length !== 6) return null;
  const full =
    raw.length === 3
      ? raw
          .split("")
          .map((c) => c + c)
          .join("")
      : raw;
  const n = Number.parseInt(full, 16);
  if (Number.isNaN(n)) return null;
  return { r: (n >> 16) & 255, g: (n >> 8) & 255, b: n & 255 };
}

function isNearBlack(hex: string): boolean {
  const rgb = hexToRgb(hex);
  if (!rgb) return false;
  return (rgb.r + rgb.g + rgb.b) / 3 < 40;
}

function withAlpha(hex: string, alpha: number): string {
  const rgb = hexToRgb(hex);
  if (!rgb) return hex;
  return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${alpha})`;
}

type TechIconProps = {
  label: string;
  className?: string;
  /** Override brand color when needed (e.g. dark surfaces). */
  color?: string;
};

export function TechIcon({ label, className = "h-3.5 w-3.5", color }: TechIconProps) {
  const meta = getTechMeta(label);
  return (
    <meta.Icon
      className={`shrink-0 ${className}`}
      style={{ color: color ?? meta.color }}
      aria-hidden
    />
  );
}

type TechTagProps = {
  label: string;
  className?: string;
  iconClassName?: string;
  /** light = paper sections, dark = hero/navy surfaces */
  tone?: "light" | "dark";
};

export function TechTag({
  label,
  className = "",
  iconClassName = "h-3.5 w-3.5",
  tone = "light",
}: TechTagProps) {
  const { Icon, color } = getTechMeta(label);
  const brand = isNearBlack(color) ? (tone === "dark" ? "#93C5FD" : "#334155") : color;
  const iconColor = tone === "dark" && isNearBlack(color) ? "#E2E8F0" : brand;

  const style =
    tone === "dark"
      ? {
          background: withAlpha(brand, 0.16),
          borderColor: withAlpha(brand, 0.38),
          color: "#F8FAFC",
        }
      : {
          background: withAlpha(brand, 0.08),
          borderColor: withAlpha(brand, 0.22),
          color: "#1E293B",
        };

  return (
    <span
      className={`tech-tag inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[0.72rem] font-semibold tracking-tight transition-colors duration-200 ${className}`}
      style={style}
    >
      <Icon className={`shrink-0 ${iconClassName}`} style={{ color: iconColor }} aria-hidden />
      <span>{label}</span>
    </span>
  );
}
