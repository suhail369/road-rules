import { maker, type T } from "../../author";
import type { SourceRef } from "../../schema";

export { sign, tx, type Row } from "../../author";

const accessed = "2026-12-21";
const IRC = "Indian Roads Congress";
const MORTH = "Ministry of Road Transport and Highways";

export const refs = {
  mvdr: { title: "Motor Vehicles (Driving) Regulations, 2017", publisher: MORTH, edition: "G.S.R. 634(E), 23 June 2017", url: "https://morth.gov.in/backend/old_files/notifications_document/Motor-Vehicle-Driving-Regulation-2017-H-E.pdf", accessed, primary: true },
  irc35: { title: "IRC:35-2015 Code of Practice for Road Markings", publisher: IRC, edition: "Second Revision, 2015", url: "https://law.resource.org/pub/in/bis/irc/irc.gov.in.035.2015.pdf", accessed, primary: true },
  irc67: { title: "IRC:67-2012 Code of Practice for Road Signs", publisher: IRC, edition: "Third Revision, 2012 (replaced by IRC:67-2022)", url: "https://law.resource.org/pub/in/bis/irc/irc.gov.in.067.2012.pdf", accessed, primary: true },
  irc65: { title: "IRC:65-2017 Guidelines for Planning and Design of Roundabouts", publisher: IRC, edition: "First Revision, 2017", url: "https://law.resource.org/pub/in/bis/irc/irc.gov.in.065.2017.pdf", accessed, primary: true },
  act: { title: "Motor Vehicles (Amendment) Act, 2019", publisher: "Ministry of Law and Justice", edition: "No. 32 of 2019", url: "https://morth.gov.in/backend/old_files/notifications_document/Motor%20Vehicles%20(Amendment)%20Act%202019.pdf", accessed, primary: true },
  act88: { title: "Motor Vehicles Act, 1988", publisher: "Government of India (copy on the High Court of Tripura website)", edition: "Act 59 of 1988", url: "https://www.thc.nic.in/Central%20Governmental%20Acts/Motor%20Vehicles%20Act,%201988..pdf", accessed: "2026-12-22", primary: true },
  child: { title: "Central Motor Vehicles (Second Amendment) Rules, 2022", publisher: MORTH, edition: "G.S.R. 126(E), 15 February 2022", url: "https://morth.gov.in/backend/old_files/notifications_document/GSR%20126(E)%2015%20Feb%202022%20safety%20features%20for%20child.pdf", accessed, primary: true },
  speed: { title: "S.O. 1522(E): maximum speed limits", publisher: MORTH, edition: "6 April 2018", url: "https://morth.gov.in/backend/old_files/notifications_document/Draft_Notification_no_S_O_1522E_dated_6_4_2018_regarding_Revised_Speed_Limits.pdf", accessed, primary: true },
  circular: { title: "Guidelines for Road/Pavement Marking (circular)", publisher: MORTH, edition: "7 January 2019", url: "https://morth.gov.in/backend/old_files/circulars_document/Guidelines_for_Road_Pavement_Marking_circular_dated_07.01.2019.pdf", accessed, primary: true },
  goa: { title: "Traffic Awareness and Road Safety (student book)", publisher: "SCERT, Government of Goa", edition: "2021 print", url: "https://scert.goa.gov.in/wp-content/uploads/2022/04/Student-5-Traffic-Awareness-and-Road-Safety.pdf", accessed, primary: false },
  kolkata: { title: "Guidelines for Pedestrians", publisher: "Kolkata Traffic Police", url: "https://www.kolkatatrafficpolice.gov.in/guidelines_for_pedestrians.html", accessed, primary: false },
} satisfies Record<string, SourceRef>;

/** src("mvdr", "reg 7(1)"): a source plus the part that was read. */
export const src = (key: keyof typeof refs, section?: string): SourceRef => ({ ...refs[key], ...(section ? { section } : {}) });

export const make = maker("india");

export const BACKGROUND_NOTE: T = [
  "The sign's look comes from the 2012 sign code. A trade article says the 2022 edition changed the background colour of this sign, but we have not been able to read that edition.",
  "निशान का रूप 2012 के कोड से लिया गया है। एक लेख के अनुसार 2022 के संस्करण में इस निशान की पृष्ठभूमि का रंग बदला है, पर हम वह संस्करण अभी पढ़ नहीं पाए हैं।",
];

export const DESIGN_NOTE: T = [
  "The sign's look comes from the 2012 sign code. A newer edition, IRC:67-2022, exists but we have not been able to read it.",
  "निशान का रूप 2012 के कोड से लिया गया है। इसका नया संस्करण IRC:67-2022 आ चुका है, पर हम उसे अभी पढ़ नहीं पाए हैं।",
];
