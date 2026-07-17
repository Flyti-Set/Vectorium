export const companyInfo = {
  publicName: process.env.NEXT_PUBLIC_COMPANY_NAME || "Векториум",
  legalName: process.env.NEXT_PUBLIC_LEGAL_NAME || "",
  inn: process.env.NEXT_PUBLIC_INN || "",
  ogrnip: process.env.NEXT_PUBLIC_OGRNIP || "",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",
  telegramLabel: process.env.NEXT_PUBLIC_TELEGRAM_LABEL || "",
  telegramUrl: process.env.NEXT_PUBLIC_TELEGRAM_URL || ""
};

export const hasPublicContacts = Boolean(companyInfo.email || companyInfo.telegramLabel || companyInfo.telegramUrl);
export const hasLegalDetails = Boolean(companyInfo.legalName && companyInfo.inn && companyInfo.ogrnip);
