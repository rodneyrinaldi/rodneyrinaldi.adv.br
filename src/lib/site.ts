/**
 * Site-wide facts: author, contact and related sites. Single source for header, footer,
 * structured data and the contact panel (same data as herdei.adv.br, D-011).
 */
import { pick, type Locale } from "./i18n";
import { t } from "./texts";

export const site = {
  url: "https://advogado.rodneyrinaldi.com.br",
  name: "Rodney Rinaldi",
  author: {
    name: "Rodney Rinaldi",
    registration: "OAB/SP 417.198",
  },
  contact: {
    phoneDisplay: "(11) 91222-7040",
    phoneDisplayIntl: "+55 11 91222-7040",
    phoneE164: "+5511912227040",
    email: "contato@rodneyrinaldi.com.br",
    address: {
      street: "Tv. Dona Paula, 13",
      district: "Higienópolis",
      city: "São Paulo",
      state: "SP",
    },
  },
  social: [
    { name: "Instagram", url: "https://www.instagram.com/rodneyrinaldi" },
    { name: "Facebook", url: "https://www.facebook.com/rodneyrinaldi" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/rodneyrinaldi" },
  ],
  herdeiUrl: "https://herdei.adv.br",
  blogUrl: "https://blog.rodneyrinaldi.com.br",
} as const;

/** Phone as shown: national format in Portuguese, international in English and Spanish. */
export function phoneDisplay(lang: Locale): string {
  return lang === "pt" ? site.contact.phoneDisplay : site.contact.phoneDisplayIntl;
}

/** WhatsApp link with a ready message in the page language. */
export function whatsappUrl(lang: Locale): string {
  const number = site.contact.phoneE164.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(pick(t.waMessage, lang))}`;
}

export function addressLine(): string {
  const a = site.contact.address;
  return `${a.street} · ${a.district}`;
}

export function cityLine(): string {
  const a = site.contact.address;
  return `${a.city}, ${a.state}`;
}
