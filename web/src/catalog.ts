export const catalog = {
  home: [
    "daily-brief",
    "Sales coaching for managers",
    "Know what to coach this week.",
    "Find the behaviors your team keeps missing and turn one recent call into a useful one-on-one.",
    "Spend less time reviewing recordings.",
    "Use a real example to agree on a specific change.",
    "Check the next calls to see if it took hold.",
  ],
  calls: [
    "calls",
    "Conversation review",
    "Find the call worth reviewing.",
    "Start with the conversations that show a recurring coaching opportunity.",
    "Hear the buyer’s words in context.",
    "Build feedback around a specific exchange.",
    "Take one question into the next call.",
  ],
  intelligence: [
    "behavior-analysis",
    "Find coaching opportunities",
    "See what keeps happening.",
    "Find the missed chances that repeat across sales calls, so managers can focus on the behavior that needs attention.",
    "Spot patterns in discovery, objection handling and next steps.",
    "Compare how often reps use the same skill.",
    "Use actual opportunities to put raw counts in context.",
  ],
  development: [
    "coaching-focus",
    "Coach one behavior",
    "Give each rep one thing to practice.",
    "Turn a missed chance into a specific question or action the rep can try on their next call.",
    "Agree on a behavior the rep can act on immediately.",
    "Build confidence through repetition in live conversations.",
    "Adjust the focus as the rep improves.",
  ],
  reports: [
    "weekly-reports",
    "One-on-one preparation",
    "Bring better examples to every one-on-one.",
    "Prepare a review around recent calls, a clear practice goal and how the rep is progressing.",
    "Lead with a specific exchange.",
    "Use a common measure from one meeting to the next.",
    "Spend the meeting on coaching.",
  ],
  ask: [
    "ask-bylda",
    "Questions about sales calls",
    "Get to the evidence behind a coaching question.",
    "Use the words buyers and reps actually said to understand what happened before deciding what to coach.",
    "Start with the sales behavior you’re trying to understand.",
    "Read the exchange in context.",
    "Use the evidence to decide what to practice next.",
  ],
  call: [
    "call-review",
    "Call review",
    "Coach from the conversation.",
    "Review the moment when a buyer raised a concern and decide what your rep could have asked next.",
    "Give feedback your rep can recognize.",
    "Turn a missed moment into an actionable question.",
    "Look for that question on later calls.",
  ],
  people: [
    "behavior-profiles",
    "Coaching by rep",
    "Coach each rep where they need it.",
    "See which skills are becoming habits and where a rep could use focused help.",
    "Compare like-for-like opportunities across calls.",
    "Recognize consistent good habits.",
    "Choose a specific focus for each rep.",
  ],
  prospects: [
    "prospects",
    "Buyer conversations",
    "Understand what buyers are asking for.",
    "Find the questions and concerns that recur in sales conversations and use them to sharpen coaching.",
    "Listen for the concern behind the first objection.",
    "Use real buyer language in practice.",
    "Prepare reps for the next similar conversation.",
  ],
  knowledge: [
    "knowledge",
    "Tailored sales scripts",
    "Get sales scripts built for your ideal buyers.",
    "Bylda uses your ideal customer profile and recorded calls to write scripts your reps can use in discovery, when they hear an objection, and when they ask for the next step.",
    "Tailor discovery questions to the buyers your team calls.",
    "Prepare responses to objections your reps actually hear.",
    "Practice the new talk track and track next steps on later calls.",
  ],
  monitors: [
    "monitors",
    "Sales habits over time",
    "Catch the habits that need another pass.",
    "Check whether coached behaviors hold up across later calls and follow up when they start to slip.",
    "Compare usage across comparable periods.",
    "Spot coaching needs while they’re still fresh.",
    "Revisit the behavior with a recent example.",
  ],
  rep: [
    "rep-brief",
    "Sales coaching for reps",
    "Know what to try on your next call.",
    "Get one actionable thing to practice and see how often you use it as more calls come in.",
    "Start with a moment from your own call.",
    "Know exactly what to try next.",
    "See the habit develop with practice.",
  ],
  report: [
    "behavior-change-results",
    "Measure coaching progress",
    "See whether the coaching stuck.",
    "Compare how often reps use the behavior before and after coaching, then decide what to practice next.",
    "Track behavior on new calls as they come in.",
    "Compare the share of eligible chances reps used.",
    "Double down on skills that still need practice.",
  ],
} as const;
export type Area = keyof typeof catalog;
export const areas = Object.keys(catalog) as Area[];
export const featured = ["intelligence", "knowledge", "development", "report"] as const;
export const href = (key: Area) => "/product/" + catalog[key][0] + "/";
export const legacy: Record<string, Area> = {
  "/product/coach-queue": "home",
  "/product/team-trends": "intelligence",
  "/product/outcome-graph": "intelligence",
  "/product/buyer-models": "call",
  "/product/simulations": "development",
  "/for-sales-managers": "home",
  "/for-sales-reps": "rep",
  "/ai-sales-call-analysis": "call",
  "/ai-sales-coaching": "development",
  "/sales-call-auditing": "calls",
  "/sales-performance-analytics": "intelligence",
  "/behavior-graph": "intelligence",
  "/deal-intelligence": "ask",
  "/conversation-intelligence": "calls",
};
export const questions = [
  [
    "What does Bylda do?",
    "Bylda uses your ideal customer profile and recorded calls to write sales scripts, help reps practice specific behaviors, and track what they do on later calls.",
  ],
  [
    "How do I bring in calls?",
    "Start with recorded conversations from the tools your team already uses. Get in touch and we’ll work through how to bring those calls into your coaching workflow.",
  ],
  [
    "What counts as a missed chance?",
    "A buyer has to give the rep a reason to use the behavior. If a buyer raises a concern and the rep answers without clarifying it, that counts as one missed chance. A call can contain several chances or none.",
  ],
  [
    "What makes the coaching specific?",
    "Feedback starts with an actual exchange and a behavior the rep can try. For example, clarify the buyer’s concern before explaining the plan.",
  ],
  [
    "What do reps see?",
    "Reps see their own calls, coaching focus and progress. Managers can compare behaviors across the team.",
  ],
  [
    "How do I know if coaching worked?",
    "Compare how often a rep used the behavior before and after the focus began. Check the number of chances in each period. Use those calls to decide whether to keep practicing the skill or move on to the next one.",
  ],
  [
    "How much does Bylda cost?",
    "Pricing depends on your team and call volume. Request access to discuss what a rollout would look like.",
  ],
];
export const resources = [
  ["Blog", "/blog/"],
  ["FAQ", "/faq/"],
  ["Security", "/security/"],
  ["Changelog", "/changelog/"],
  ["Integrations", "/integrations/"],
];
export const solutions = [
  ["Sales managers", "/#for-managers"],
  ["Sales reps", "/#for-reps"],
];
export const footLinks = [
  ["Coaching", featured.map((k) => [catalog[k][1], href(k)])],
  [
    "Explore",
    [
      ["Platform overview", "/product/"],
      ["How it works", "/how-it-works/"],
      ...solutions,
    ],
  ],
  [
    "Resources",
    [
      ...resources,
      ["Bylda vs Gong", "/gong-alternative/"],
      ["Bylda vs Clari", "/clari-alternative/"],
    ],
  ],
  [
    "Company",
    [
      ["About", "/about/"],
      ["Vision", "/vision/"],
      ["Careers", "/careers/"],
      ["Contact", "/contact/"],
      ["Privacy", "/privacy/"],
      ["Terms", "/terms/"],
      ["Sitemap", "/sitemap/"],
    ],
  ],
] as const;
