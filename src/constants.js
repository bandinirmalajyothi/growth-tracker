export const CATEGORIES = ['Personal', 'Work', 'Health', 'Learning', 'Finance', 'Relationships'];

export const TIMEFRAMES = ['Day 1', 'Day 2', 'Week', 'Month', '3–6 Months', '1 Year', '5+ Years'];

export const CAT_DOT = {
  Personal: '#E07B39',
  Work: '#3B7DE8',
  Health: '#27A86A',
  Learning: '#7C4DCC',
  Finance: '#C9A800',
  Relationships: '#D63F6E',
};

export const TIMEFRAME_META = {
  'Day 1': { icon: '☀️', desc: "Today's first focus" },
  'Day 2': { icon: '🌤', desc: "Today's second focus" },
  'Week': { icon: '📅', desc: "This week's intentions" },
  'Month': { icon: '🗒', desc: 'Monthly focus areas' },
  '3–6 Months': { icon: '🎯', desc: 'Near-term goals' },
  '1 Year': { icon: '🗓', desc: 'Annual milestones' },
  '5+ Years': { icon: '🔭', desc: 'Long-horizon vision' },
};

export const EMPTY = {
  items: [],
  nextId: 1,
  dayLabels: { 'Day 1': 'Day 1', 'Day 2': 'Day 2' },
};
