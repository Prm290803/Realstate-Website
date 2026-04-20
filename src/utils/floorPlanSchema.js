const ALLOWED_ROOM_TYPES = new Set([
  'balcony',
  'living',
  'bedroom',
  'bathroom',
  'kitchen',
  'dining',
  'utility',
  'foyer',
  'theater',
  'pool',
  'gym',
  'terrace',
  'wine',
]);

const ROOM_TYPE_ALIASES = {
  storage: 'utility',
  store: 'utility',
  open: 'terrace',
  entry: 'foyer',
  parking: 'utility',
  stair: 'utility',
  outdoor: 'terrace',
  toilet: 'bathroom',
  wc: 'bathroom',
};

function isObject(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function isFiniteNumber(value) {
  return typeof value === 'number' && Number.isFinite(value);
}

function normalizeViewBox(viewBox) {
  if (typeof viewBox !== 'string') {
    return null;
  }

  const parts = viewBox.trim().split(/\s+/).map(Number);
  if (parts.length !== 4 || parts.some((part) => !Number.isFinite(part))) {
    return null;
  }

  const [minX, minY, width, height] = parts;
  if (width <= 0 || height <= 0) {
    return null;
  }

  return `${minX} ${minY} ${width} ${height}`;
}

function normalizeRoom(rawRoom, index) {
  if (!isObject(rawRoom)) {
    return { room: null, errors: [`Room at index ${index} must be an object`] };
  }

  const errors = [];
  const room = {
    id: typeof rawRoom.id === 'string' ? rawRoom.id.trim() : '',
    label: typeof rawRoom.label === 'string' ? rawRoom.label.trim() : '',
    dim: typeof rawRoom.dim === 'string' ? rawRoom.dim.trim() : '',
    x: Number(rawRoom.x),
    y: Number(rawRoom.y),
    w: Number(rawRoom.w),
    h: Number(rawRoom.h),
    type: typeof rawRoom.type === 'string' ? rawRoom.type.trim().toLowerCase() : '',
  };

  if (!room.id) errors.push(`Room at index ${index} is missing "id"`);
  if (!room.label) errors.push(`Room "${room.id || index}" is missing "label"`);
  if (!room.dim) room.dim = 'N/A';

  if (!isFiniteNumber(room.x)) errors.push(`Room "${room.id || index}" has invalid "x"`);
  if (!isFiniteNumber(room.y)) errors.push(`Room "${room.id || index}" has invalid "y"`);
  if (!isFiniteNumber(room.w) || room.w <= 0) errors.push(`Room "${room.id || index}" has invalid "w"`);
  if (!isFiniteNumber(room.h) || room.h <= 0) errors.push(`Room "${room.id || index}" has invalid "h"`);

  if (room.type && ROOM_TYPE_ALIASES[room.type]) {
    room.type = ROOM_TYPE_ALIASES[room.type];
  }

  if (!room.type) {
    errors.push(`Room "${room.id || index}" is missing "type"`);
  } else if (!ALLOWED_ROOM_TYPES.has(room.type)) {
    errors.push(`Room "${room.id || index}" has unsupported type "${room.type}"`);
  }

  return { room: errors.length === 0 ? room : null, errors };
}

function normalizePlan(unitId, rawPlan) {
  if (!isObject(rawPlan)) {
    return { plan: null, errors: [`Plan "${unitId}" must be an object`] };
  }

  const errors = [];
  const viewBox = normalizeViewBox(rawPlan.viewBox);
  const legend = typeof rawPlan.legend === 'string' ? rawPlan.legend.trim() : '';
  const area = typeof rawPlan.area === 'string' ? rawPlan.area.trim() : '';
  const plot = typeof rawPlan.plot === 'string' ? rawPlan.plot.trim() : '';
  const facing = typeof rawPlan.facing === 'string' ? rawPlan.facing.trim() : '';
  const roomsInput = Array.isArray(rawPlan.rooms) ? rawPlan.rooms : null;

  if (!viewBox) {
    errors.push(`Plan "${unitId}" has invalid "viewBox". Expected format: "0 0 600 450"`);
  }

  const computedLegend = legend || [
    area ? `Area: ${area}` : '',
    plot ? `Plot: ${plot}` : '',
    facing ? `Facing: ${facing}` : '',
  ].filter(Boolean).join(' | ') || 'Floor Plan';

  if (!roomsInput || roomsInput.length === 0) {
    errors.push(`Plan "${unitId}" must include a non-empty "rooms" array`);
  }

  const roomIds = new Set();
  const rooms = [];

  if (roomsInput) {
    roomsInput.forEach((room, index) => {
      const { room: normalizedRoom, errors: roomErrors } = normalizeRoom(room, index);
      if (roomErrors.length > 0) {
        errors.push(...roomErrors);
        return;
      }

      if (roomIds.has(normalizedRoom.id)) {
        errors.push(`Plan "${unitId}" has duplicate room id "${normalizedRoom.id}"`);
        return;
      }

      roomIds.add(normalizedRoom.id);
      rooms.push(normalizedRoom);
    });
  }

  if (errors.length > 0) {
    return { plan: null, errors };
  }

  return {
    plan: { viewBox, rooms, legend: computedLegend },
    errors: [],
  };
}

export function validateAndNormalizePlans(payload) {
  const rawPlans = isObject(payload?.plans) ? payload.plans : payload;
  if (!isObject(rawPlans)) {
    return {
      ok: false,
      plans: null,
      errors: ['Payload must be an object of plans or { plans: { ... } }'],
    };
  }

  const unitEntries = Object.entries(rawPlans);
  if (unitEntries.length === 0) {
    return { ok: false, plans: null, errors: ['No plans found in payload'] };
  }

  const normalized = {};
  const errors = [];

  unitEntries.forEach(([unitId, rawPlan]) => {
    const cleanUnitId = String(unitId || '').trim().toUpperCase();
    if (!cleanUnitId) {
      errors.push('Encountered a plan with empty unit id');
      return;
    }

    const { plan, errors: planErrors } = normalizePlan(cleanUnitId, rawPlan);
    if (planErrors.length > 0) {
      errors.push(...planErrors);
      return;
    }

    normalized[cleanUnitId] = plan;
  });

  if (Object.keys(normalized).length === 0) {
    return { ok: false, plans: null, errors: errors.length > 0 ? errors : ['No valid plans found'] };
  }

  return {
    ok: errors.length === 0,
    plans: normalized,
    errors,
  };
}

export const BROCHURE_AI_OUTPUT_TEMPLATE = `{
  "plans": {
    "2BHK": {
      "viewBox": "0 0 520 400",
      "legend": "Carpet Area: 1,250-1,450 sq ft",
      "rooms": [
        { "id": "living", "label": "Living Room", "dim": "22' x 18'", "x": 10, "y": 65, "w": 210, "h": 185, "type": "living" }
      ]
    }
  }
}`;

export const FLOORPLAN_EXTRACTION_PROMPT = `You are a real-estate floor plan extraction assistant.
Extract all apartment configurations from brochure content and produce strict JSON only.
Rules:
- Output valid JSON object in this shape: { "plans": { "<UNIT_ID>": { "viewBox", "legend", "rooms" } } }
- UNIT_ID examples: "2BHK", "3BHK", "4BHK", "PENTHOUSE"
- Each room must include: id, label, dim, x, y, w, h, type
- Coordinates must be numeric and represent a non-overlapping 2D plan
- Use room types only from: balcony, living, bedroom, bathroom, kitchen, dining, utility, foyer, theater, pool, gym, terrace, wine
- Keep dimensions exactly as in brochure when available
- Do not include markdown or explanation, return JSON only`;
