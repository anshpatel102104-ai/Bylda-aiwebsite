// Fictional team data for the public coaching examples.
export const sampleDays = 60;
export const callsPerRepDay = 39;
export const sampleReps = [
  { id: "ben", name: "Ben" },
  { id: "james", name: "James" },
] as const;
export type SampleRep = (typeof sampleReps)[number]["id"];

export const sampleBehaviors = [
  {
    id: "clarification",
    key: "clarification",
    label: "Did reps clarify the objection?",
    dailyCompleted: [11, 14],
  },
  {
    id: "understanding",
    key: "listening",
    label: "Did reps check for understanding?",
    dailyCompleted: [19, 22],
  },
  {
    id: "discovery",
    key: "discovery",
    label: "Did reps uncover the buyer’s needs?",
    dailyCompleted: [29, 32],
  },
  {
    id: "next-step",
    key: "next-step",
    label: "Did reps confirm the next step?",
    dailyCompleted: [31, 33],
  },
] as const;
export type SampleBehavior = (typeof sampleBehaviors)[number];

export function completedOnDay(
  behavior: SampleBehavior,
  rep: SampleRep,
  day: number,
) {
  const recentChange = day < 30 ? 1 : day < 60 ? -1 : -3;
  return behavior.dailyCompleted[rep === "ben" ? 0 : 1] + recentChange;
}

export function sampleMeasure(
  behavior: SampleBehavior,
  days = sampleDays,
  rep?: SampleRep,
  startDay = 0,
) {
  const members = rep
    ? sampleReps.filter((member) => member.id === rep)
    : sampleReps;
  let completed = 0;
  for (let day = startDay; day < startDay + days; day++) {
    for (const member of members)
      completed += completedOnDay(behavior, member.id, day);
  }
  // Every call in this example has one eligible exchange per behavior.
  const calls = days * callsPerRepDay * members.length;
  return { completed, opportunities: calls, calls, missed: calls - completed };
}

export const formatSampleCount = (value: number) =>
  value.toLocaleString("en-US");
