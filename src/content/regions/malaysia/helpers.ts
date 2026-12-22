import { maker } from "../../author";
import type { SourceRef } from "../../schema";

export { sign, tx } from "../../author";

const accessed = "2026-12-21";
const today = "2026-12-22";
const JKR = "Jabatan Kerja Raya Malaysia (Public Works Department)";
const archived = "Read through the Internet Archive; the JKR host no longer answers.";

export const refs = {
  signs: { title: "Arahan Teknik (Jalan) 2A/85: Standard Traffic Signs", publisher: JKR, edition: "Pindaan 2019", url: "https://web.archive.org/web/20260626163057/http://epsmg.jkr.gov.my/images/8/81/ATJ_2A.85_P_2019-WM.pdf", accessed, primary: true, note: archived },
  use: { title: "Arahan Teknik (Jalan) 2B/85: Traffic Sign Applications", publisher: JKR, edition: "Pindaan 2019", url: "https://web.archive.org/web/20250223100803/http://epsmg.jkr.gov.my/images/6/6b/4._ATJ2B.85(Pindaan_2019)_internal_used_17122019.pdf", accessed, primary: true, note: archived },
  marks: { title: "Arahan Teknik (Jalan) 2D/85: Road Marking and Delineation", publisher: JKR, edition: "Pindaan 2019", url: "https://web.archive.org/web/20260307083029/http://epsmg.jkr.gov.my/images/9/99/Atj_2d-ori_-_wm.pdf", accessed, primary: true, note: archived },
  act: { title: "Road Transport Act 1987 (Act 333)", publisher: "Laws of Malaysia, copy on the Ministry of Transport website", edition: "As at 1 February 2013; later changes not checked", url: "https://www.mot.gov.my/en/Documents/Act%20333%20-%20Road%20Transport%20Act%201987.pdf", accessed, primary: true },
  jpj: { title: "Kesalahan Berjadual dan Mata Demerit (list of scheduled offences)", publisher: "Jabatan Pengangkutan Jalan (JPJ)", edition: "File dated December 2022", url: "https://www.jpj.gov.my/wp-content/uploads/2022/12/9.1-INFORMASI_K-KESALAHAN-BERJADUAL-DAN-MATA-DEMERIT-PINDAAN-TERKINI-2022-new.pdf", accessed, primary: true },
  crossing: { title: "Lintasan pejalan kaki: hormati hak, utamakan keselamatan", publisher: "Majlis Keselamatan Negara, credited to JPJ", edition: "7 July 2026", url: "https://www.mkn.gov.my/web/ms/2026/07/07/lintasan-pejalan-kaki-hormati-hak-utamakan-keselamatan/", accessed: today, primary: true },
  police: { title: "Keselamatan jalanraya semasa musim perayaan", publisher: "Polis Diraja Malaysia (Royal Malaysia Police)", edition: "Published 3 February 2016, page updated 22 December 2026", url: "https://www.rmp.gov.my/content/keselamatan-jalanraya-semasa-musim-perayaan", accessed: today, primary: true },
  school: { title: "Garis Panduan Pengurusan Sekolah Selamat (circular SPI No. 3 of 2026)", publisher: "Kementerian Pendidikan Malaysia (Ministry of Education)", edition: "1 July 2026", url: "https://www.moe.gov.my/storage/files/shares/pekeliling_dan_garis_panduan/ikhtisas/2026/SPI%20KPM%20BIL.%203%202026%20-%20GP%20PSS.pdf", accessed: today, primary: true },
} satisfies Record<string, SourceRef>;

/** src("marks", "§3.3.3.8"): a source plus the part that was read. Page numbers are the printed ones. */
export const src = (key: keyof typeof refs, section?: string): SourceRef => ({ ...refs[key], ...(section ? { section } : {}) });

export const make = maker("malaysia");
