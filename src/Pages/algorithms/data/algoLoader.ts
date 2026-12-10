import type ALGODATA from "./AlgoData";

export type AlgoCategoryData = (typeof ALGODATA)[number];
export type AlgoSubTopicData = AlgoCategoryData["items"][number];

type CategoryImporter = () => Promise<{ default: AlgoCategoryData }>;

const CATEGORY_IMPORTERS: Record<string, CategoryImporter> = {
  arrays: () => import("./categories/Array") as Promise<{ default: AlgoCategoryData }>,
  sorting: () => import("./categories/Sorting") as Promise<{ default: AlgoCategoryData }>,
  graphs: () => import("./categories/Graph") as Promise<{ default: AlgoCategoryData }>,
  trees: () => import("./categories/Tree") as Promise<{ default: AlgoCategoryData }>,
  dynamic_programming: () =>
    import("./categories/DynamicPrograming") as Promise<{ default: AlgoCategoryData }>,
  linked_lists: () => import("./categories/LinkedList") as Promise<{ default: AlgoCategoryData }>,
  stacks: () => import("./categories/Stack") as Promise<{ default: AlgoCategoryData }>,
  queues: () => import("./categories/Queue") as Promise<{ default: AlgoCategoryData }>,
  hash_maps: () => import("./categories/Hashmap") as Promise<{ default: AlgoCategoryData }>,
  heap: () => import("./categories/Heap") as Promise<{ default: AlgoCategoryData }>,
  recursion: () => import("./categories/Recursion") as Promise<{ default: AlgoCategoryData }>,
  strings: () => import("./categories/String") as Promise<{ default: AlgoCategoryData }>,
  tries: () => import("./categories/Trie") as Promise<{ default: AlgoCategoryData }>,
  greedy: () => import("./categories/Greedy") as Promise<{ default: AlgoCategoryData }>,
  bit_manipulation: () => import("./categories/Bits") as Promise<{ default: AlgoCategoryData }>,
  range_structures: () =>
    import("./categories/RangeStructures") as Promise<{ default: AlgoCategoryData }>,
};

const categoryCache = new Map<string, AlgoCategoryData>();

function normalizeTopicKey(topic: string): string {
  return topic
    .trim()
    .toLowerCase()
    .replace(/[-\s]+/g, "_");
}

export async function loadAlgoCategory(topic: string): Promise<AlgoCategoryData | undefined> {
  const key = normalizeTopicKey(topic);
  if (categoryCache.has(key)) {
    return categoryCache.get(key);
  }
  const importer = CATEGORY_IMPORTERS[key];
  if (!importer) return undefined;
  const mod = await importer();
  categoryCache.set(key, mod.default);
  return mod.default;
}
