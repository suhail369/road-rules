import { maker } from "../../author";
import type { SourceRef } from "../../schema";

export { sign, tx } from "../../author";

const accessed = "2026-12-22";

export const refs = {
  conv: { title: "Convention on Road Signs and Signals, reprinted in Government Bill HE 20/2026 vp", publisher: "Government of Finland (Finlex)", edition: "Text in force from 12 November 2026", url: "https://www.finlex.fi/fi/hallituksen-esitykset/2026/20", accessed, primary: true },
  agree: { title: "Amendments to the European Agreement supplementing the Convention on Road Signs and Signals (Tractatenblad 2026, 75)", publisher: "Kingdom of the Netherlands", edition: "2026", url: "https://zoek.officielebekendmakingen.nl/trb-2026-75.html", accessed, primary: true },
  traffic: { title: "Convention on Road Traffic, Vienna 1968 (English text)", publisher: "Legal portal of Latvia (likumi.lv)", edition: "With the amendments in force on 3 September 1993", url: "https://likumi.lv/ta/en/en/starptautiskie-ligumi/id/721", accessed, primary: true },
  de: { title: "Germany: Straßenverkehrs-Ordnung (StVO)", publisher: "Bundesministerium der Justiz", edition: "As amended on 30 January 2026", url: "https://www.gesetze-im-internet.de/stvo_2013/", accessed, primary: true },
  ch: { title: "Switzerland: Signalisationsverordnung (SR 741.21)", publisher: "Swiss Federal Chancellery", edition: "As of 1 October 2026", url: "https://res.cloudinary.com/adminch/image/private/s---OeJnFFC--/v1752031280/Bundespublikationen/741-21d.pdf", accessed, primary: true },
  seTraffic: { title: "Sweden: Trafikförordning (1998:1276)", publisher: "Sveriges riksdag", url: "https://data.riksdagen.se/dokument/sfs-1998-1276.text", accessed, primary: true },
  seSigns: { title: "Sweden: Vägmärkesförordning (2007:90)", publisher: "Sveriges riksdag", url: "https://data.riksdagen.se/dokument/sfs-2007-90.text", accessed, primary: true },
  pl: { title: "Poland: regulation on road signs and signals (Dz.U. 2019 poz. 2310)", publisher: "Dziennik Ustaw", edition: "Consolidated text, 2019", url: "https://dziennikustaw.gov.pl/D2019000231001.pdf", accessed, primary: true },
  no: { title: "Norway: Skiltforskriften (FOR-2005-10-07-1219)", publisher: "Lovdata", url: "https://lovdata.no/dokument/SF/forskrift/2005-10-07-1219", accessed: "2026-12-21", primary: true },
  frBike: { title: "France: required equipment for cycling (F34169)", publisher: "Service-Public.gouv.fr", edition: "Checked 10 June 2026", url: "https://www.service-public.gouv.fr/particuliers/vosdroits/F34169", accessed, primary: true },
  koeln: { title: "Safe way to school (Sicherer Schulweg)", publisher: "City of Cologne, Germany", url: "https://www.stadt-koeln.de/artikel/04304/index.html", accessed, primary: true },
} satisfies Record<string, SourceRef>;

/** src("conv", "Annex 1, C-14.1"): a source plus the part that was read. */
export const src = (key: keyof typeof refs, section?: string): SourceRef => ({ ...refs[key], ...(section ? { section } : {}) });
export const make = maker("europe");
