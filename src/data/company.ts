// Company details of the distributor. Everything null is hidden on the site until filled in.
export const company = {
  legalName: null as string | null,
  phone: null as string | null, // e.g. "+373 60 000 000"
  phone2: null as string | null,
  email: null as string | null,
  address: { ro: null as string | null, ru: null as string | null },
  hours: { ro: null as string | null, ru: null as string | null },
  whatsapp: null as string | null, // digits only, e.g. "37360000000"
  telegram: null as string | null, // username without @
  viber: null as string | null,
  instagram: null as string | null,
  facebook: null as string | null,
};
