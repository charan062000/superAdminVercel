// features/revenue/revenueSelectors.js
import entities from '@/data/entities';

// Toggle to use uploaded users instead of subscribed seats
const USE_UPLOADED_USERS = false;

// Base segment eligible when MOU is valid and base subscription exists
function eligibleBase(e) {
  return e?.mou?.status === "valid" && e?.subscription?.base;
}

// Extension eligible when valid and payment received
function eligibleExtensions(e) {
  return (e?.subscription?.extensions || []).filter(
    (x) => x?.status === "valid" && x?.paymentStatus === "Received"
  );
}

// Users and amount helpers for base
function baseUsers(e) {
  const base = e?.subscription?.base;
  if (!base) return 0;
  if (USE_UPLOADED_USERS && typeof base.usersUploaded === "number") {
    return base.usersUploaded;
  }
  return Number(base.noOfUsers || 0);
}

function baseAmount(e) {
  const base = e?.subscription?.base;
  if (!base) return 0;
  const users = baseUsers(e);
  const ppu = Number(base.pricePerUser || 0);
  // Prefer precomputed totalPrice for seat-based accounting
  if (!USE_UPLOADED_USERS && typeof base.totalPrice === "number") {
    return Number(base.totalPrice);
  }
  return users * ppu;
}

// Users and amount helpers for extensions
function extUsers(ext) {
  if (!ext) return 0;
  if (USE_UPLOADED_USERS && typeof ext.usersUploaded === "number") {
    return ext.usersUploaded;
  }
  return Number(ext.totalUsers || 0);
}

function extAmount(ext) {
  if (!ext) return 0;
  return extUsers(ext) * Number(ext.pricePerUser || 0);
}

// Service keys supported for Revenue by Services split
const SERVICE_KEYS = [
  { key: "aiResume", label: "AI Resume" },
  { key: "aiCover", label: "AI Cover Letter" },
  { key: "resumeOpt", label: "AI Resume Optimization" },
  { key: "jobSearch", label: "AI Specific Job Resume" },
  { key: "linkedin", label: "LinkedIn Optimization" },
];

// Split one segment's users/amount across services by counts and optional price overrides
function splitByServices({ users, totalAmount, counts = {}, overrides = {} }) {
  const totalUnits = SERVICE_KEYS.reduce(
    (acc, s) => acc + Number(counts[s.key] || 0),
    0
  );
  if (totalUnits <= 0) return [];

  // If you provided per-service prices, use (override * units) as weights
  const overrideWeightSum = SERVICE_KEYS.reduce(
    (acc, s) =>
      acc + (Number(overrides[s.key]) || 0) * (Number(counts[s.key]) || 0),
    0
  );

  return SERVICE_KEYS.map((s) => {
    const units = Number(counts[s.key] || 0);
    if (units <= 0) return { name: s.label, totalUsers: 0, totalAmount: 0 };

    const usersShare = (units / totalUnits) * users;

    let amountShare = 0;
    if (overrideWeightSum > 0) {
      const weight = (Number(overrides[s.key]) || 0) * units;
      amountShare = (weight / overrideWeightSum) * totalAmount;
    } else {
      amountShare = (units / totalUnits) * totalAmount;
    }

    return { name: s.label, totalUsers: usersShare, totalAmount: amountShare };
  });
}

// Revenue by Services (aggregated)
export function computeRevenueByServices() {
  const acc = new Map(); // name -> { name, totalUsers, totalAmount }

  const add = (name, users, amount) => {
    const prev = acc.get(name) || { name, totalUsers: 0, totalAmount: 0 };
    prev.totalUsers += users;
    prev.totalAmount += amount;
    acc.set(name, prev);
  };

  entities.forEach((e) => {
    const counts = e?.servicesCounts || null;
    const overrides = e?.priceOverrides || null;

    // Base segment
    if (eligibleBase(e) && counts) {
      const users = baseUsers(e);
      const amount = baseAmount(e);
      splitByServices({
        users,
        totalAmount: amount,
        counts,
        overrides: overrides || {},
      }).forEach((p) => add(p.name, p.totalUsers, p.totalAmount));
    }

    // Extension segments
    eligibleExtensions(e).forEach((ext) => {
      if (!counts) return; // skip if no composition available
      const users = extUsers(ext);
      const amount = extAmount(ext);
      splitByServices({
        users,
        totalAmount: amount,
        counts,
        overrides: overrides || {},
      }).forEach((p) => add(p.name, p.totalUsers, p.totalAmount));
    });
  });

  return Array.from(acc.values()).map((r) => ({
    ...r,
    totalUsers: Math.round(r.totalUsers),
    totalAmount: Math.round(r.totalAmount),
  }));
}

// Revenue by Colleges
export function computeRevenueByColleges() {
  return (entities || [])
    .filter((e) => e?.kind === "college")
    .map((e) => {
      const baseOk = eligibleBase(e);
      const baseU = baseOk ? baseUsers(e) : 0;
      const baseA = baseOk ? baseAmount(e) : 0;

      const exts = eligibleExtensions(e);
      const extU = exts.reduce((sum, x) => sum + extUsers(x), 0);
      const extA = exts.reduce((sum, x) => sum + extAmount(x), 0);

      return {
        name: e?.name || "",
        code: e?.code || "",
        type: "college",
        totalStudents: baseU + extU,
        totalAmount: baseA + extA,
      };
    })
    .filter((r) => r.totalStudents > 0 || r.totalAmount > 0);
}

// Revenue by Corporates
export function computeRevenueByCorporates() {
  return (entities || [])
    .filter((e) => e?.kind === "corporate")
    .map((e) => {
      const baseOk = eligibleBase(e);
      const baseU = baseOk ? baseUsers(e) : 0;
      const baseA = baseOk ? baseAmount(e) : 0;

      const exts = eligibleExtensions(e);
      const extU = exts.reduce((sum, x) => sum + extUsers(x), 0);
      const extA = exts.reduce((sum, x) => sum + extAmount(x), 0);

      return {
        name: e?.name || "",
        code: e?.code || "",
        type: "corporate",
        totalEmployees: baseU + extU,
        totalAmount: baseA + extA,
      };
    })
    .filter((r) => r.totalEmployees > 0 || r.totalAmount > 0);
}
