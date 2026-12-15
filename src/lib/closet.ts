import { LEGACY_LOOK_JEANS_ID, LEGACY_LOOK_JERSEY_ID, LOOK_JEANS, LOOK_JERSEY } from "@/lib/integrated-denim";

export const CLOSET_KEY = "ms.closet.v1";
export const BAG_KEY = "ms.bag.v1";

export type Store = {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
};

export type PieceSelection = {
  productRef: string;
  /** line: /line catalogue. runner: footwear. house: the collection (house-catalogue). */
  kind: "line" | "runner" | "house";
  color: string;
  size: string;
  qty: number;
  lookId: string;
  groupIds: string[];
  createdAt: string;
  updatedAt: string;
};

export type OutfitGroup = {
  id: string;
  name: string;
  lookId: string;
  createdAt: string;
};

export type ClosetData = {
  version: 1;
  pieces: PieceSelection[];
  groups: OutfitGroup[];
};

export type BagItem = {
  productId: string;
  /** Defaults to runner for older bag payloads. */
  kind?: "runner" | "line";
  size: string;
  qty: number;
  color?: string;
};

export type BagData = { version: 1; items: BagItem[] };

export const emptyCloset = (): ClosetData => ({ version: 1, pieces: [], groups: [] });
export const emptyBag = (): BagData => ({ version: 1, items: [] });

const pieceKey = (piece: Pick<PieceSelection, "productRef" | "color" | "size" | "lookId">) =>
  [piece.productRef, piece.color, piece.size, piece.lookId].join("|");

export function readJson<T>(raw: string | null, fallback: T, version: 1): T {
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as { version?: number };
    if (!parsed || parsed.version !== version) return fallback;
    return parsed as T;
  } catch {
    return fallback;
  }
}

export function loadCloset(store: Store): ClosetData {
  const data = readJson<ClosetData>(store.getItem(CLOSET_KEY), emptyCloset(), 1);
  if (!Array.isArray(data.pieces) || !Array.isArray(data.groups)) return emptyCloset();
  const cataloguePieces = data.pieces.map((piece): PieceSelection => {
    if (piece.kind !== "house") return piece;
    if (piece.productRef === LEGACY_LOOK_JEANS_ID) return { ...piece, productRef: LOOK_JEANS.id, color: LOOK_JEANS.color };
    if (piece.productRef === LEGACY_LOOK_JERSEY_ID) {
      return { ...piece, kind: "line", productRef: LOOK_JERSEY.ref, color: LOOK_JERSEY.color };
    }
    return piece;
  });
  if (cataloguePieces.every((piece, index) => piece === data.pieces[index])) return data;

  const pieces = new Map<string, PieceSelection>();
  for (const piece of cataloguePieces) {
    const key = pieceKey(piece);
    const existing = pieces.get(key);
    if (!existing) {
      pieces.set(key, piece);
      continue;
    }
    const latest = piece.updatedAt > existing.updatedAt ? piece : existing;
    pieces.set(key, { ...latest, groupIds: [...new Set([...existing.groupIds, ...piece.groupIds])] });
  }
  return { ...data, pieces: [...pieces.values()] };
}

export function loadBag(store: Store): BagData {
  const data = readJson<BagData>(store.getItem(BAG_KEY), emptyBag(), 1);
  if (!Array.isArray(data.items)) return emptyBag();
  return data;
}

export function writeCloset(store: Store, data: ClosetData) {
  store.setItem(CLOSET_KEY, JSON.stringify(data));
}

export function writeBag(store: Store, data: BagData) {
  store.setItem(BAG_KEY, JSON.stringify(data));
}

export function hasPiece(
  data: ClosetData,
  input: Pick<PieceSelection, "productRef" | "color" | "size" | "lookId">,
) {
  const key = pieceKey(input);
  return data.pieces.some((piece) => pieceKey(piece) === key);
}

export function addPiece(
  data: ClosetData,
  input: Omit<PieceSelection, "qty" | "groupIds" | "createdAt" | "updatedAt"> & { groupId?: string },
  now: string,
): ClosetData {
  const key = pieceKey({ ...input, size: input.size });
  const found = data.pieces.find((piece) => pieceKey(piece) === key);
  if (found) {
    const groupIds = input.groupId && !found.groupIds.includes(input.groupId) ? [...found.groupIds, input.groupId] : found.groupIds;
    return {
      ...data,
      pieces: data.pieces.map((piece) => (piece === found ? { ...piece, groupIds, updatedAt: now } : piece)),
    };
  }
  return {
    ...data,
    pieces: [
      ...data.pieces,
      {
        productRef: input.productRef,
        kind: input.kind,
        color: input.color,
        size: input.size,
        qty: 1,
        lookId: input.lookId,
        groupIds: input.groupId ? [input.groupId] : [],
        createdAt: now,
        updatedAt: now,
      },
    ],
  };
}

export function saveLook(
  data: ClosetData,
  look: { slug: string; title: string; pieces: { ref: string; color: string }[] },
  now: string,
): ClosetData {
  const existing = data.groups.find((group) => group.lookId === look.slug);
  const group: OutfitGroup = existing ?? { id: `look-${look.slug}`, name: look.title, lookId: look.slug, createdAt: now };
  let next: ClosetData = existing ? data : { ...data, groups: [...data.groups, group] };
  for (const item of look.pieces) {
    next = addPiece(next, { productRef: item.ref, kind: "line", color: item.color, size: "", lookId: look.slug, groupId: group.id }, now);
  }
  return next;
}

/** Save a mixed-catalogue outfit as one Closet group without turning it into a checkout. */
export function saveMixedLook(
  data: ClosetData,
  look: {
    slug: string;
    title: string;
    pieces: { ref: string; kind: PieceSelection["kind"]; color: string; size?: string }[];
  },
  now: string,
): ClosetData {
  const existing = data.groups.find((group) => group.lookId === look.slug);
  const group: OutfitGroup = existing ?? { id: `look-${look.slug}`, name: look.title, lookId: look.slug, createdAt: now };
  let next: ClosetData = existing ? data : { ...data, groups: [...data.groups, group] };
  for (const item of look.pieces) {
    next = addPiece(next, {
      productRef: item.ref,
      kind: item.kind,
      color: item.color,
      size: item.size ?? "",
      lookId: look.slug,
      groupId: group.id,
    }, now);
  }
  return next;
}

export function removePiece(data: ClosetData, productRef: string, color: string, size: string, lookId: string): { data: ClosetData; removed: PieceSelection | null } {
  const key = pieceKey({ productRef, color, size, lookId });
  const removed = data.pieces.find((piece) => pieceKey(piece) === key) ?? null;
  return { data: { ...data, pieces: data.pieces.filter((piece) => pieceKey(piece) !== key) }, removed };
}

export function restorePiece(data: ClosetData, piece: PieceSelection): ClosetData {
  return addPiece(data, { ...piece, groupId: piece.groupIds[0] }, piece.updatedAt);
}

export function renameGroup(data: ClosetData, id: string, name: string): ClosetData {
  return { ...data, groups: data.groups.map((group) => (group.id === id ? { ...group, name: name.slice(0, 60) } : group)) };
}

export function createGroup(data: ClosetData, name: string, now: string, selected: PieceSelection[] = []): ClosetData {
  const trimmed = name.trim().slice(0, 60);
  if (!trimmed) return data;
  const id = `group-${now}-${data.groups.length + 1}`;
  const keys = new Set(selected.map((piece) => pieceKey(piece)));
  return {
    ...data,
    groups: [...data.groups, { id, name: trimmed, lookId: "", createdAt: now }],
    pieces: data.pieces.map((piece) =>
      keys.has(pieceKey(piece)) && !piece.groupIds.includes(id)
        ? { ...piece, groupIds: [...piece.groupIds, id], updatedAt: now }
        : piece,
    ),
  };
}

export function setPieceSize(data: ClosetData, productRef: string, color: string, fromSize: string, lookId: string, size: string, now: string): ClosetData {
  const key = pieceKey({ productRef, color, size: fromSize, lookId });
  const source = data.pieces.find((piece) => pieceKey(piece) === key);
  if (!source || fromSize === size) return data;
  const dest = pieceKey({ productRef, color, size, lookId });
  const clash = data.pieces.find((piece) => pieceKey(piece) === dest);
  if (clash) {
    const groupIds = [...new Set([...clash.groupIds, ...source.groupIds])];
    return {
      ...data,
      pieces: data.pieces
        .filter((piece) => pieceKey(piece) !== key)
        .map((piece) => (piece === clash ? { ...piece, groupIds, updatedAt: now } : piece)),
    };
  }
  return {
    ...data,
    pieces: data.pieces.map((piece) => (pieceKey(piece) === key ? { ...piece, size, updatedAt: now } : piece)),
  };
}

export type BagDecision =
  | { ok: true; productId: string; size: string; qty: number }
  | { ok: false; productRef: string; reason: string };

/** Runners with a size check out. Priced Line styles enter the bag for a quotation checkout. */
export function decideBag(input: {
  productRef: string;
  kind: "line" | "runner";
  size: string;
  launch: boolean;
  priced?: boolean;
}): BagDecision {
  if (input.kind === "runner") {
    if (!input.launch) {
      return { ok: false, productRef: input.productRef, reason: "This runner is not open for checkout." };
    }
    if (!input.size) return { ok: false, productRef: input.productRef, reason: "Choose a size before checkout." };
    return { ok: true, productId: input.productRef, size: input.size, qty: 1 };
  }
  if (!input.priced) {
    return { ok: false, productRef: input.productRef, reason: "This style is made through an enquiry. It is not a checkout item." };
  }
  return { ok: true, productId: input.productRef, size: input.size || "", qty: 1 };
}

export function addToBag(
  bag: BagData,
  decisions: BagDecision[],
  meta: { kind?: "runner" | "line"; color?: string } = {},
): { bag: BagData; added: string[]; blocked: { productRef: string; reason: string }[]; alreadyThere: string[] } {
  const added: string[] = [];
  const blocked: { productRef: string; reason: string }[] = [];
  const alreadyThere: string[] = [];
  let items = bag.items;
  for (const decision of decisions) {
    if (!decision.ok) {
      blocked.push({ productRef: decision.productRef, reason: decision.reason });
      continue;
    }
    const kind = meta.kind ?? "runner";
    const existing = items.find(
      (item) =>
        item.productId === decision.productId &&
        item.size === decision.size &&
        (item.kind ?? "runner") === kind &&
        (item.color ?? "") === (meta.color ?? ""),
    );
    if (existing) {
      alreadyThere.push(decision.productId);
      continue;
    }
    items = [
      ...items,
      {
        productId: decision.productId,
        kind,
        size: decision.size,
        qty: decision.qty,
        color: meta.color,
      },
    ];
    added.push(decision.productId);
  }
  return { bag: { version: 1, items }, added, blocked, alreadyThere };
}

export function removeBagItem(
  bag: BagData,
  productId: string,
  size: string,
  kind: "runner" | "line" = "runner",
  color = "",
): BagData {
  return {
    ...bag,
    items: bag.items.filter(
      (item) =>
        !(
          item.productId === productId &&
          item.size === size &&
          (item.kind ?? "runner") === kind &&
          (item.color ?? "") === color
        ),
    ),
  };
}
