const FLOOR_PLAN_STORAGE_KEY = 'realestate.admin.floorPlans.v1';

export function saveAdminFloorPlans(plans) {
  if (!plans || typeof plans !== 'object') return;
  localStorage.setItem(FLOOR_PLAN_STORAGE_KEY, JSON.stringify(plans));
}

export function loadAdminFloorPlans() {
  const raw = localStorage.getItem(FLOOR_PLAN_STORAGE_KEY);
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : null;
  } catch {
    return null;
  }
}

export function clearAdminFloorPlans() {
  localStorage.removeItem(FLOOR_PLAN_STORAGE_KEY);
}

export { FLOOR_PLAN_STORAGE_KEY };
