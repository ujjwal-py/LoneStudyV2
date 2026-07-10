const now = new Date();

// ==================== TODAY ====================

export const startOfDay = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate()
);

export const startOfNextDay = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate() + 1
);


// ==================== THIS WEEK ====================

const day = now.getDay();

const daysSinceMonday = (day + 6) % 7;

export const startOfWeek = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate() - daysSinceMonday
);

export const startOfNextWeek = new Date(
  now.getFullYear(),
  now.getMonth(),
  now.getDate() - daysSinceMonday + 7
);


// ==================== THIS MONTH ====================

export const startOfMonth = new Date(
  now.getFullYear(),
  now.getMonth(),
  1
);

export const startOfNextMonth = new Date(
  now.getFullYear(),
  now.getMonth() + 1,
  1
);