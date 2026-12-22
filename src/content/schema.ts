/**
 * Content schema. Zod is the single source of truth; the TypeScript types are inferred from it.
 *
 * Two additions to Build Spec v2 (see docs/DECISIONS.md, D2):
 *  - every text shown to users is a LocalText { en, hi? }
 *  - each item carries hiReview, because a verified rule can still have an unchecked translation
 */
import { z } from "zod";

import { LANGS, REGION_IDS, SUBCATEGORIES, TAB_IDS } from "./constants";
export { LANGS, REGION_IDS, SUBCATEGORIES, TAB_IDS };

const ALL_SUBCATEGORIES = [
  ...SUBCATEGORIES.signs, ...SUBCATEGORIES.lines, ...SUBCATEGORIES.symbols, ...SUBCATEGORIES.rules,
] as const;

export const LocalText = z.strictObject({ en: z.string().min(1), hi: z.string().min(1).optional() });

/** Names of colours in a region's token file. Specs can only use these names, never raw colours. */
export const COLOUR_TOKENS = [
  "signRed", "signBlue", "signDeepBlue", "signGreen", "signBrown", "signYellow", "signLime", "signOrange", "signWhite", "signBlack",
  "asphalt", "markWhite", "markYellow", "markBlue", "markGreen", "markRed", "kerb", "verge", "footpath",
] as const;
export const ColourToken = z.enum(COLOUR_TOKENS);

export const SignShape = z.enum([
  "octagon", "inverted_triangle", "triangle", "circle", "diamond",
  "rectangle", "square", "pentagon", "pennant", "crossbuck", "none",
]);

// ---------------------------------------------------------------- visuals

export const PICTOGRAMS = [
  "pedestrian_crossing", "school_children", "curve_left", "slippery_road", "men_at_work", "gate", "train",
  "cattle", "deer", "horn", "letter_p", "u_turn", "overtake", "two_way_arrows", "oncoming_priority",
  "arrow_left", "arrow_down_left", "hospital_bed", "fuel_pump", "bus_lane_board", "no_entry_bar",
  "block_ahead", "block_left", "block_right", "block_keep_left", "block_split", "block_turn_left", "block_turn_right",
  "no_turn_left", "no_turn_right", "two_cars", "bend_left", "bend_right", "walker_lines", "children_pair", "elders",
  "car_skid", "horse", "steam_train", "u_turn_arch", "bus_side", "bus_exit", "sun", "exclamation",
  "walker_ms", "bend_left_ms", "bend_right_ms", "cow_ms", "deer_ms", "slow_board_ms", "children_lines", "elephant", "tram", "hump", "roundabout_ring", "motorcycle_side", "chevron_right",
  "rail_crossbuck_ms", "school_board_ms", "camera_board_ms", "oku_parking_ms",
  "no_left_au", "no_right_au", "no_u_turn_au", "curve_right_au", "turn_right_au", "crossing_legs_au", "crossing_ahead_au", "children_au", "skid_au", "hump_au", "kangaroo_au", "stock_au", "rail_lights_au", "rail_ahead_au", "no_entry_au", "limit_board_au", "no_stopping_au", "no_parking_au", "clearway_au", "one_way_au", "u_turn_ok_au", "roadwork_ahead_au", "left_only_au", "ahead_only_au", "keep_left_au", "keep_right_au", "hook_turn_au", "bus_lane_au", "bus_only_au", "transit_t2_au", "transit_t3_au", "shared_zone_au", "school_zone_au", "school_board_au", "crossbuck_au", "road_worker_au", "accessible_au", "info_i_au",
  "turn_left_us", "curve_left_us", "walker_us", "deer_us", "skid_us", "children_us", "worker_us", "ring_us", "lane_ends_us", "yield_us", "all_way_us", "speed_limit_us", "do_not_enter_us", "no_left_us", "no_right_us", "no_u_turn_us", "no_parking_us", "no_parking_time_us", "no_standing_us", "no_stopping_us", "one_way_arrow_us", "one_way_us", "left_only_us", "ahead_only_us", "keep_right_us", "bus_lane_us", "hov_us", "move_over_us", "signal_camera_us", "limit_camera_us", "school_limit_us", "no_passing_us", "speed_hump_us", "road_work_us", "rail_ahead_us", "crossbuck_us", "hospital_us", "gas_us", "wrong_way_us", "guide_us", "accessible_us",
  "bend_left_eu", "bend_right_eu", "crossroads_eu", "side_road_eu", "ring_eu", "two_way_eu", "lights_eu", "crossing_eu", "children_eu", "bicycle_eu", "skid_eu", "hump_eu", "works_eu", "cow_eu", "deer_eu", "barrier_eu", "steam_eu", "tram_eu", "car_eu", "man_eu", "pass_cars_eu", "trumpet_eu", "oncoming_first_eu", "turn_left_eu", "turn_right_eu", "u_turn_eu", "ahead_eu", "pass_left_eu", "pass_right_eu", "family_eu", "shared_path_eu", "chains_eu", "priority_road_eu", "priority_end_eu", "you_first_eu", "height_eu", "weight_eu", "limit_end_eu", "all_end_eu", "motorway_eu", "motorway_end_eu", "one_way_eu", "one_way_side_eu", "walk_here_eu", "town_eu", "town_end_eu", "home_zone_eu", "zone_eu", "hospital_h_eu", "hospital_bed_eu", "fuel_eu", "bus_stop_eu", "rail_cross_eu", "rail_cross_double_eu", "countdown_eu",
  "height_in", "load_in", "roundabout_in", "lights_in", "narrow_in", "steep_in",
] as const;

export const SignFace = z.strictObject({
  shape: SignShape,
  fill: ColourToken,
  border: ColourToken,
  /** Contrasting edge outside the border, as on a STOP sign or a yellow diamond. */
  outline: ColourToken.optional(),
  /** Words on the sign face, exactly as the real sign shows them. Not translated. */
  legend: z.strictObject({ lines: z.array(z.string()).min(1).max(5), lang: z.string(), colour: ColourToken, /** Coloured panel behind the words. */ panel: ColourToken.optional() }).optional(),
  pictogram: z.strictObject({ name: z.enum(PICTOGRAMS), colour: ColourToken }).optional(),
  /** Red bars drawn over the symbol. */
  /** "single" runs bottom-left to top-right, "single_down" top-left to bottom-right. */
  bar: z.enum(["single", "single_down", "cross"]).optional(),
  /** Rectangles only: width and height out of 100. Words and symbol are fitted inside. */
  size: z.tuple([z.number().min(20).max(100), z.number().min(20).max(100)]).optional(),
  /** Rectangles only: symbol above the words, or beside them. */
  layout: z.enum(["column", "row"]).optional(),
  /** Coloured square behind the sign, as on Singapore zone signs. */
  backing: ColourToken.optional(),
  /** Word plate fixed under the sign. */
  plate: z.strictObject({ lines: z.array(z.string()).min(1).max(3), lang: z.string(), fill: ColourToken, colour: ColourToken, /** Line just inside the edge. */ border: ColourToken.optional() }).optional(),
  /** Speed limit disc fixed under the sign. */
  limit: z.string().optional(),
  /** Red count-down stripes on the post plate at railway crossings. */
  postStripes: z.number().int().min(1).max(3).optional(),
});
export const SignSpec = z.strictObject({ faces: z.array(SignFace).min(1).max(3) });

export const VehicleKind = z.enum(["car", "bus", "motorcycle", "bicycle", "auto", "ambulance", "pedestrian"]);

export const LineSpec = z.strictObject({
  /** Position across the road: 0 = left kerb, 1 = right kerb. */
  at: z.number().min(0).max(1),
  colour: ColourToken,
  pattern: z.enum(["solid", "broken", "zigzag"]),
  /** Key into tokens.dashes; required for broken lines. */
  dash: z.string().optional(),
  count: z.union([z.literal(1), z.literal(2)]).default(1),
  /** Key into tokens.widths. */
  width: z.string().default("line"),
  /** English words painted along the middle of the line, as on Indian zigzags. */
  word: z.string().optional(),
  /** Stops short of the picture edge, with a small bar across each end. */
  ends: z.boolean().default(false),
});
const Mover = z.strictObject({
  kind: VehicleKind,
  at: z.number().min(0).max(1),
  y: z.number().min(0).max(1),
  heading: z.enum(["up", "down"]),
});
const MovePath = z.strictObject({
  from: z.strictObject({ at: z.number(), y: z.number() }),
  to: z.strictObject({ at: z.number(), y: z.number() }),
  allowed: z.boolean(),
});
/** A straight road seen from above, drawn from the region's tokens. */
export const RoadSegmentSpec = z.strictObject({
  lines: z.array(LineSpec),
  leftEdge: z.enum(["verge", "footpath", "median"]).default("verge"),
  rightEdge: z.enum(["verge", "footpath", "median"]).default("verge"),
  kerbPaint: z.enum(["plain", "yellow", "black_white", "black_yellow"]).default("plain"),
  vehicles: z.array(Mover).default([]),
  moves: z.array(MovePath).default([]),
  /** Small direction arrows showing which way each lane flows. */
  flow: z.array(z.strictObject({ at: z.number(), heading: z.enum(["up", "down"]) })).default([]),
});

/** A single painted marking in one lane. */
export const MarkingSpec = z.discriminatedUnion("type", [
  z.strictObject({ type: z.literal("arrows"), lanes: z.array(z.array(z.enum(["left", "straight", "right"])).min(1)).min(1).max(3) }),
  z.strictObject({ type: z.literal("deflection"), towards: z.enum(["left", "right"]) }),
  /** Slanted arrows in a lane that ends. */
  z.strictObject({ type: z.literal("lane_reduction") }),
  /** Lane between the two directions, used from both sides to turn left. */
  z.strictObject({ type: z.literal("two_way_left") }),
  /** Two parallel lines above, bars along the road below: the two families of crosswalk. */
  z.strictObject({ type: z.literal("crosswalks") }),
  /** Row of solid triangles across the lane, pointing at the driver. */
  z.strictObject({ type: z.literal("yield_triangles") }),
  z.strictObject({ type: z.literal("hov_lane") }),
  z.strictObject({ type: z.literal("shared_lane") }),
  /** Numbered stretches of painted curb, top to bottom. */
  z.strictObject({ type: z.literal("curb_colours"), colours: z.array(ColourToken).min(2).max(6) }),
  /** Split where a road divides; the V shapes point at oncoming drivers. */
  z.strictObject({ type: z.literal("gore") }),
  z.strictObject({ type: z.literal("rail_x"), letter: z.string() }),
  z.strictObject({ type: z.literal("words"), lines: z.array(z.string()).min(1).max(2), lang: z.string(), surface: ColourToken.optional(), colour: ColourToken.default("markWhite"), ruled: z.boolean().default(false), stopLines: z.boolean().default(false), arrow: z.enum(["straight", "left", "right"]).optional() }),
  z.strictObject({ type: z.literal("zebra"), beacons: z.boolean().default(false), zigzag: z.boolean().default(false), stripe: ColourToken.default("markWhite"), /** Thick line before the stripes on each approach. */ stopLines: z.boolean().default(false), /** Yellow line along the edge before the crossing, as in Switzerland. */ noStopLine: z.boolean().default(false) }),
  z.strictObject({ type: z.literal("box"), fill: z.enum(["hatch", "cross"]).default("hatch"), colour: ColourToken.default("markYellow") }),
  z.strictObject({ type: z.literal("hump"), style: z.enum(["checks", "yellow_black", "chevrons"]).default("checks") }),
  z.strictObject({ type: z.literal("bus_box"), word: z.string(), lang: z.string() }),
  z.strictObject({ type: z.literal("bus_lane_lines"), lines: z.array(ColourToken).min(1).max(2), ticks: ColourToken }),
  z.strictObject({ type: z.literal("red_surface") }),
  z.strictObject({ type: z.literal("side_triangles") }),
  z.strictObject({ type: z.literal("merge_pair") }),
  /** Yellow bars across the road. lane = only across the half that drives up to the hazard. */
  z.strictObject({ type: z.literal("bars"), lane: z.boolean().default(false) }),
  /** Painted island that widens ahead of the driver. chevron: V shapes point at the driver, both sides drive the same way. diagonal: the two sides drive opposite ways. */
  z.strictObject({ type: z.literal("hatch"), fill: z.enum(["chevron", "diagonal"]).default("chevron") }),
  z.strictObject({ type: z.literal("ladder"), /** Two lines on each side instead of one. */ double: z.boolean().default(false) }),
  z.strictObject({ type: z.literal("stop_line") }),
  z.strictObject({ type: z.literal("give_way_line"), triangle: z.boolean().default(true), rows: z.union([z.literal(1), z.literal(2)]).default(2), /** Triangle with a thick filled top, as in Malaysia. */ solidTop: z.boolean().default(false), /** Thin broken line across the other half, so the edge of the major road carries on. */ continuity: z.boolean().default(false) }),
  z.strictObject({ type: z.literal("bicycle_lane"), surface: ColourToken.default("markGreen"), line: ColourToken.default("markWhite"), /** Word painted with the bicycle. */ word: z.string().optional(), /** false = no arrow above the bicycle (it is only drawn for right-hand traffic). */ arrow: z.boolean().optional() }),
  z.strictObject({ type: z.literal("bus_lane"), word: z.array(z.string()), lang: z.string(), colour: ColourToken.default("markWhite"), surface: ColourToken.optional(), vehicle: VehicleKind.default("bus") }),
  z.strictObject({ type: z.literal("roundel"), value: z.string(), ring: ColourToken.default("markWhite") }),
  z.strictObject({ type: z.literal("parking_bay"), word: z.string(), lang: z.string(), surface: ColourToken, /** Painted picture above the word. */ symbol: z.enum(["auto"]).optional() }),
  z.strictObject({ type: z.literal("object_stripes") }),
  z.strictObject({ type: z.literal("motorcycle_box") }),
  z.strictObject({ type: z.literal("accessible_bay") }),
  /** Row of parking spaces beside the kerb, drawn in one line colour. */
  z.strictObject({ type: z.literal("bays"), colour: ColourToken, wheelchair: z.boolean().default(false) }),
  /** Two rows of painted squares with a cyclist between them. */
  z.strictObject({ type: z.literal("cycle_crossing") }),
  /** Zebra crossing with one zigzag line in the lane before it, as in New South Wales. */
  z.strictObject({ type: z.literal("zigzag_approach") }),
  /** Stop line, posts and flags of a school crossing. */
  z.strictObject({ type: z.literal("flag_crossing"), flag: ColourToken, words: z.array(z.string()).length(2), lang: z.string() }),
  /** Pairs of triangles along both edges, and a painted speed number. */
  z.strictObject({ type: z.literal("dragons_teeth"), value: z.string() }),
  /** Waiting area for bicycles between two stop lines at traffic lights. */
  z.strictObject({ type: z.literal("bicycle_box"), surface: ColourToken }),
  z.strictObject({ type: z.literal("rail_approach"), word: z.string(), lang: z.string() }),
]);

const Point = z.strictObject({ x: z.number(), y: z.number() });
/** A rule diagram. Positions are written per region for its own traffic side; the SVG is never flipped. */
export const SceneSpec = z.strictObject({
  layout: z.enum(["straight", "crossroads", "side_road", "roundabout", "divider_gap", "level_crossing", "hill", "signals", "gear"]),
  /** Lamps for the "signals" layout and for a signal head beside a junction. */
  signals: z.array(z.strictObject({
    lamp: z.enum(["red", "amber", "green", "green_arrow_left", "red_arrow_left", "amber_arrow_left", "red_arrow_right", "amber_arrow_right", "green_arrow_right", "bus_b", "red_amber"]), flashing: z.boolean().default(false),
  })).optional(),
  gear: z.enum(["seatbelt", "helmet", "horn", "bicycle_helmet", "look_both_ways", "look_right_first", "look_left_first", "school_zone",
    "police", "breakdown", "first_aid", "speeds", "gap", "phone", "drink", "licence", "three_up", "lights", "no_stopping_place", "tunnel"]).optional(),
  actors: z.array(z.strictObject({
    kind: VehicleKind, x: z.number(), y: z.number(), rotate: z.number().default(0), /** Bus with its rear warning lights on. */ flashing: z.boolean().optional(), /** Yellow school bus with its stop sign out. */ stopArm: z.boolean().optional(), focus: z.boolean().default(false),
  })).default([]),
  paths: z.array(z.strictObject({ points: z.array(Point).min(2).max(4), allowed: z.boolean(), step: z.number().int().optional() })).default([]),
  crossing: z.boolean().default(false),
  /** Stripe colour of the crossing; white unless the region says otherwise. */
  crossingColour: ColourToken.optional(),
  /** Rows of blocks in the give way line of the "side_road" layout. */
  giveWayRows: z.union([z.literal(0), z.literal(1), z.literal(2)]).default(2),
  /** Stripe colour of the gate at a level crossing; black unless the region says otherwise. */
  boomColour: ColourToken.optional(),
  animated: z.boolean().default(false),
});

// ---------------------------------------------------------------- Point & Learn

const XY = z.tuple([z.number(), z.number()]);
const Lamp = z.enum(["red", "green", "red_arrow_right"]);
/** One thing drawn on the 640 by 640 street plan. Positions are written per region; nothing is ever flipped. */
export const StreetPart = z.discriminatedUnion("type", [
  /** A sign from one of the region's own cards, so the scene can never show a different design. */
  z.strictObject({ type: z.literal("sign"), item: z.string(), face: z.number().int().optional(), x: z.number(), y: z.number(), size: z.number() }),
  z.strictObject({ type: z.literal("line"), a: XY, b: XY, colour: ColourToken, w: z.number().optional(), count: z.union([z.literal(1), z.literal(2)]).optional(), /** Name of a broken-line pattern in the region tokens. */ dash: z.string().optional(), zigzag: z.boolean().optional() }),
  z.strictObject({ type: z.literal("zebra"), x: z.number(), y: z.number(), w: z.number(), h: z.number(), colour: ColourToken }),
  z.strictObject({ type: z.literal("box"), x: z.number(), y: z.number(), w: z.number(), h: z.number(), colour: ColourToken, fill: z.enum(["hatch", "cross"]) }),
  z.strictObject({ type: z.literal("area"), x: z.number(), y: z.number(), w: z.number(), h: z.number(), colour: ColourToken }),
  z.strictObject({ type: z.literal("words"), x: z.number(), y: z.number(), rotate: z.number().optional(), lines: z.array(z.string()).min(1), lang: z.string(), size: z.number(), colour: ColourToken }),
  z.strictObject({ type: z.literal("bicycle"), x: z.number(), y: z.number(), k: z.number() }),
  z.strictObject({ type: z.literal("motorcycle"), x: z.number(), y: z.number(), k: z.number(), colour: ColourToken }),
  z.strictObject({ type: z.literal("beacon"), x: z.number(), y: z.number() }),
  z.strictObject({ type: z.literal("signal"), x: z.number(), y: z.number(), lamp: Lamp }),
  z.strictObject({ type: z.literal("vehicle"), kind: VehicleKind, x: z.number(), y: z.number(), rotate: z.number().optional(), focus: z.boolean().optional(), stopArm: z.boolean().optional(), k: z.number().optional() }),
]);

export const Hotspot = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  /** Name of the button over the object. */
  label: LocalText,
  /** Card the question is about. Its sources stand behind the answer. */
  item: z.string(),
  x: z.number(), y: z.number(), w: z.number(), h: z.number(),
  question: LocalText,
  /** Two (yes or no) or three. */
  options: z.array(LocalText).min(2).max(3),
  answer: z.number().int().min(0),
  /** Shown after the right answer. */
  right: LocalText,
  /** Shown after a wrong answer. Helps without giving the answer away. */
  hint: LocalText,
});

export const StreetScene = z.strictObject({
  region: z.enum(REGION_IDS),
  alt: LocalText,
  parts: z.array(StreetPart),
  spots: z.array(Hotspot).min(6).max(10),
});

export const VisualSpec = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("sign"), spec: SignSpec }),
  z.strictObject({ kind: z.literal("road"), spec: RoadSegmentSpec }),
  z.strictObject({ kind: z.literal("marking"), spec: MarkingSpec }),
  z.strictObject({ kind: z.literal("scene"), spec: SceneSpec }),
  z.strictObject({ kind: z.literal("pending") }),
]);

// ---------------------------------------------------------------- content

export const SourceRef = z.strictObject({
  title: z.string(),
  publisher: z.string(),
  edition: z.string().optional(),
  section: z.string().optional(),
  url: z.url().optional(),
  accessed: z.iso.date(),
  primary: z.boolean(),
  note: z.string().optional(),
});

export const ContentItem = z.strictObject({
  id: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/),
  conceptId: z.string().regex(/^[a-z0-9]+(_[a-z0-9]+)*$/),
  region: z.enum(REGION_IDS),
  tab: z.enum(TAB_IDS),
  subcategory: z.enum(ALL_SUBCATEGORIES),
  title: LocalText,
  grammar: z.strictObject({ shape: SignShape, colourRole: z.string() }).optional(),
  colorPatternTag: LocalText,
  simple: z.strictObject({ text: LocalText, speechText: LocalText.optional() }),
  full: z.strictObject({
    rule: LocalText,
    exceptions: z.array(LocalText).optional(),
    timing: LocalText.optional(),
    scope: LocalText.optional(),
  }),
  localRulesVary: z.boolean(),
  localNote: LocalText.optional(),
  visual: VisualSpec,
  altText: LocalText,
  sources: z.array(SourceRef),
  reviewStatus: z.enum(["verified", "needs_review"]),
  reviewNote: LocalText.optional(),
  hiReview: z.enum(["draft", "reviewed"]).default("draft"),
});

export const RegionTokens = z.strictObject({
  /** Only the colours this region uses. The validator rejects a drawing that names a missing one. */
  colours: z.partialRecord(ColourToken, z.string().regex(/^#[0-9a-f]{6}$/)),
  /** Side of the road traffic keeps to in the drawings. */
  side: z.enum(["left", "right"]).default("left"),
  /** Paint between opposite directions. */
  centre: ColourToken.default("markWhite"),
  /** Shape of painted lane arrows; see render/LaneArrow.tsx. */
  arrow: z.enum(["slim", "slim_wide", "barbed", "barbed_foot", "swept"]).optional(),
  /** Zigzag lines: joined = one thin line, strokes = separate strokes with small gaps, wide = one line that swings far out from the kerb. */
  zigzag: z.enum(["joined", "strokes", "wide"]).optional(),
  /** Border width as a share of sign size. */
  borderRatio: z.strictObject({ circle: z.number(), triangle: z.number(), octagon: z.number(), rectangle: z.number() }),
  /** Shrinks the pictures inside warning triangles, where a region's pictures are wide. 1 = full size. */
  triangleArt: z.number().optional(),
  /** Road paint widths in millimetres. */
  widths: z.record(z.string(), z.number()),
  /** Broken-line patterns in millimetres. */
  dashes: z.record(z.string(), z.strictObject({ mark: z.number(), gap: z.number() })),
  fonts: z.strictObject({ sign: z.string(), road: z.string() }),
});

export const RegionConfig = z.strictObject({
  id: z.enum(REGION_IDS),
  name: LocalText,
  code: z.string(),
  trafficKeeps: z.enum(["left", "right"]),
  speedUnit: z.enum(["km/h", "mph"]),
  roundabout: z.enum(["clockwise", "counterclockwise"]),
  /** Null when no primary source settles it (see docs/CONTENT_REPORT.md C17). */
  pedestrianLookFirst: z.enum(["left", "right"]).nullable(),
  speechLang: z.string(),
  signTextLangs: z.array(z.string()),
  grammar: z.array(z.strictObject({ groupId: z.string(), shape: SignShape, colourRole: z.string(), heading: LocalText, /** Second, coloured half of the heading. */ accent: LocalText.optional() })),
  tokens: RegionTokens,
  scopeNote: LocalText.optional(),
  references: z.array(SourceRef),
});

export type RegionId = (typeof REGION_IDS)[number];
export type TabId = (typeof TAB_IDS)[number];
export type Lang = (typeof LANGS)[number];
export type Subcategory = (typeof ALL_SUBCATEGORIES)[number];
export type LocalText = z.infer<typeof LocalText>;
export type ColourToken = z.infer<typeof ColourToken>;
export type SignShape = z.infer<typeof SignShape>;
/** Specs as written in content files, before Zod fills in defaults. Renderers accept these. */
export type SignFace = z.input<typeof SignFace>;
export type SignSpec = z.input<typeof SignSpec>;
export type RoadSegmentSpec = z.input<typeof RoadSegmentSpec>;
export type MarkingSpec = z.input<typeof MarkingSpec>;
export type SceneSpec = z.input<typeof SceneSpec>;
export type VisualSpec = z.input<typeof VisualSpec>;
export type VehicleKind = z.infer<typeof VehicleKind>;
export type PictogramName = (typeof PICTOGRAMS)[number];
export type SourceRef = z.infer<typeof SourceRef>;
export type ContentItem = z.input<typeof ContentItem>;
export type RegionTokens = z.input<typeof RegionTokens>;
export type RegionConfig = z.input<typeof RegionConfig>;
export type StreetPart = z.infer<typeof StreetPart>;
export type Hotspot = z.infer<typeof Hotspot>;
export type StreetScene = z.infer<typeof StreetScene>;
export interface RegionContent { config: RegionConfig; items: ContentItem[] }
export interface RegionBundle extends RegionContent { scene: StreetScene }
