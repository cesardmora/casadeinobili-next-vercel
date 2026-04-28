export const site = {
  name: "Case dei Nobili",
  title: "Case dei Nobili | A five-century collection in Korčula",
  description:
    "Four historic residences on the island of Korčula. Each one, a livable chapter of Dalmatian history.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  email: "case.dei.nobili@vongriesheim.com",
  curatorPhone: "+34 616 969 596",
  conciergePhone: "+385 996 551 938",
};

export function absoluteUrl(path = "/") {
  return new URL(path, site.url).toString();
}

