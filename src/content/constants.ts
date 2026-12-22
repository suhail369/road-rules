/** Plain constants with no Zod import, so the app bundle stays small. */
export const REGION_IDS = ["india", "us", "australia", "singapore", "europe", "malaysia"] as const;
export const TAB_IDS = ["signs", "lines", "symbols", "rules"] as const;
export const LANGS = ["en", "hi"] as const;

export const SUBCATEGORIES = {
  signs: ["priority", "regulatory", "warning", "guide"],
  lines: ["line_patterns", "line_colour", "stop_give_way_lines", "parking_lines", "zigzags", "boxes", "kerbs"],
  symbols: ["crossings", "lane_arrows", "dedicated_lanes", "painted_words", "parking_access"],
  rules: ["traffic_side", "signals", "junction_priority", "roundabouts", "emergency_vehicles", "pedestrians_safety", "driving_safety"],
} as const;
