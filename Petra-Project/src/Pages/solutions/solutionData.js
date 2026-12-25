import {
  LayoutDashboard,
  LineChart,
  Megaphone,
  PanelsTopLeft,
  School,
  ShieldCheck,
  BookOpen,
  SquarePen,
  Wallet,
  ClipboardCheck,
  LibraryBig,
} from "lucide-react";

export const solutionGroups = [
  {
    header: "For Schools",
    items: [
      { title: "School OS", path: "/solution/school-os", desc: "Core operations and campus management" },
      { title: "Financial Management", path: "/solution/financial-management", desc: "Fees, payments and financial visibility" },
      { title: "CBT Engine", path: "/solution/cbt-engine", desc: "Digital assessments and exam workflows" },
    ],
  },
  {
    header: "For Parents",
    items: [
      { title: "Nuvora Pay", path: "/solution/petra-pay", desc: "School fee payments and receipts" },
      { title: "FlexPay", path: "/solution/flexpay", desc: "Structured installment payment plans" },
      { title: "Performance", path: "/solution/performance", desc: "Academic updates and progress" },
    ],
  },
  {
    header: "For Students",
    items: [
      { title: "AI Study App", path: "/solution/ai-study-app", desc: "AI-supported study and practice" },
      { title: "Learning Hub", path: "/solution/learning-hub", desc: "Timetables, tasks and learning tools" },
      { title: "Digital Library", path: "/solution/digital-library", desc: "Learning materials and references" },
    ],
  },
  {
    header: "For Teachers",
    items: [
      { title: "Teacher Workspace", path: "/solution/teacher-workspace", desc: "Classroom and teaching workflows" },
      { title: "Lesson Planner", path: "/solution/lesson-planner", desc: "Plan and organize lessons" },
      { title: "Assessment Tools", path: "/solution/assessment-tools", desc: "Create, grade and review assessments" },
    ],
  },
  {
    header: "For Administrators",
    items: [
      { title: "School Analytics", path: "/solution/school-analytics", desc: "School-wide operational insights" },
      { title: "Admissions", path: "/solution/admissions", desc: "Applications and enrollment workflows" },
      { title: "Communication Hub", path: "/solution/communication-hub", desc: "Announcements and school messaging" },
    ],
  },
];

const sharedFaq = [
  {
    question: "Can these modules work together?",
    answer: "The modules are designed as parts of the wider Nuvora platform, so schools can connect the workflows that are relevant to their operations.",
  },
  {
    question: "Can people use Nuvora on mobile devices?",
    answer: "The public website and application interfaces are designed to adapt to phones, tablets and desktop screens.",
  },
  {
    question: "Can we learn more before getting started?",
    answer: "Yes. Use the contact page to discuss your school's needs and arrange a product conversation.",
  },
];

const baseFeatures = {
  "School OS": [
    "Keep student, staff, class and school records in one workspace.",
    "Coordinate everyday school administration and academic activity.",
    "Give each role a focused view of the work they need to do.",
  ],
  "Financial Management": [
    "Review fee collections, balances and payment records.",
    "Organize invoices, extra fees and payment workflows.",
    "Give finance teams a clearer view of school activity.",
  ],
  "CBT Engine": [
    "Organize digital tests and examination workflows.",
    "Support assessment delivery and score review.",
    "Keep results and examination records easier to follow.",
  ],
  "Nuvora Pay": [
    "Give parents a clear route to review and pay school fees.",
    "Keep payment status and transaction history accessible.",
    "Make receipts easier to retrieve after a payment.",
  ],
  FlexPay: [
    "Present installment plans with clear payment expectations.",
    "Help families follow an agreed payment schedule.",
    "Give school finance teams visibility into plan activity.",
  ],
  Performance: [
    "Bring published academic updates into one view.",
    "Help parents follow progress and important milestones.",
    "Make school updates easier for families to understand.",
  ],
  "AI Study App": [
    "Give learners another way to explore difficult topics.",
    "Support revision with guided explanations and practice.",
    "Make study support available through a focused learning experience.",
  ],
  "Learning Hub": [
    "Bring schedules, tasks and learning information together.",
    "Help students keep track of their academic routine.",
    "Make key learning resources easier to return to.",
  ],
  "Digital Library": [
    "Organize learning materials in a searchable collection.",
    "Support reading, revision and independent study.",
    "Keep useful resources accessible across devices.",
  ],
  "Teacher Workspace": [
    "Bring class, student and teaching tasks into one workspace.",
    "Coordinate attendance, assessments and classroom information.",
    "Reduce unnecessary switching between daily teacher tasks.",
  ],
  "Lesson Planner": [
    "Organize lesson plans around classes and subjects.",
    "Keep teaching topics and preparation notes together.",
    "Make planning activity easier to review and update.",
  ],
  "Assessment Tools": [
    "Create and organize classroom assessments.",
    "Record and review marks in a structured workflow.",
    "Make assessment information easier to follow over time.",
  ],
  "School Analytics": [
    "Bring academic, finance and operational information together.",
    "Review activity through clear school-level summaries.",
    "Support decisions with organized information.",
  ],
  Admissions: [
    "Keep applicant information and enrollment steps organized.",
    "Track the progress of applications through the school process.",
    "Give staff a clearer view of admission activity.",
  ],
  "Communication Hub": [
    "Organize announcements and school updates.",
    "Keep messages and notifications within reach.",
    "Support clearer communication across the school community.",
  ],
};

const previewData = {
  "School OS": [
    { title: "School overview", description: "A central view of records and the activity that keeps school operations moving." },
    { title: "People and records", description: "Keep student, staff and class information organized by role." },
    { title: "Daily operations", description: "Bring common administrative tasks closer together." },
  ],
  "Financial Management": [
    { title: "Finance overview", description: "Review key fee and payment activity in one place." },
    { title: "Payment records", description: "Find transactions and follow their current status." },
    { title: "Invoices and balances", description: "Keep billing information structured and accessible." },
  ],
  "CBT Engine": [
    { title: "Exam workspace", description: "Organize assessments and examination activity." },
    { title: "Question and test flow", description: "Keep exam content and delivery steps easy to follow." },
    { title: "Results review", description: "Review submitted work and assessment outcomes." },
  ],
  "Nuvora Pay": [
    { title: "Fees overview", description: "Give families a clear view of assigned fees and balances." },
    { title: "Checkout journey", description: "Keep the payment process focused and understandable." },
    { title: "Payment history", description: "Make transaction records and receipts easy to find." },
  ],
  FlexPay: [
    { title: "Payment plan", description: "Present installment expectations in a clear schedule." },
    { title: "Plan activity", description: "Follow payment progress against the agreed plan." },
    { title: "Finance visibility", description: "Help teams understand the state of installment payments." },
  ],
  Performance: [
    { title: "Progress overview", description: "Bring published learning updates into one place." },
    { title: "Academic records", description: "Review scores and report information by learner." },
    { title: "Family updates", description: "Make important school progress easier to understand." },
  ],
  "AI Study App": [
    { title: "Study workspace", description: "Give learners a focused place to explore a topic." },
    { title: "Guided explanations", description: "Break learning questions into more manageable steps." },
    { title: "Revision practice", description: "Keep practice and study activity organized." },
  ],
  "Learning Hub": [
    { title: "Learning overview", description: "Bring schedules and current learning tasks together." },
    { title: "Weekly routine", description: "Help learners see what is coming up in their school week." },
    { title: "Learning resources", description: "Keep useful materials close to the student's daily workflow." },
  ],
  "Digital Library": [
    { title: "Library collection", description: "Organize learning materials in one searchable space." },
    { title: "Reading workspace", description: "Make it easier to return to resources while studying." },
    { title: "Saved materials", description: "Keep references and revision materials organized." },
  ],
  "Teacher Workspace": [
    { title: "Teacher overview", description: "Bring classroom priorities and assigned work together." },
    { title: "Class workspace", description: "Keep student, attendance and subject information close." },
    { title: "Teaching activity", description: "Review assessments and classroom tasks in context." },
  ],
  "Lesson Planner": [
    { title: "Planning overview", description: "Organize lesson preparation by class and subject." },
    { title: "Lesson structure", description: "Keep topics and teaching notes in a consistent format." },
    { title: "Weekly plan", description: "Review upcoming lessons and preparation priorities." },
  ],
  "Assessment Tools": [
    { title: "Assessment overview", description: "Bring classroom assessments into one organized view." },
    { title: "Marking workflow", description: "Keep grading activity and recorded marks structured." },
    { title: "Results insight", description: "Review assessment outcomes and identify what needs attention." },
  ],
  "School Analytics": [
    { title: "School snapshot", description: "Review organized information from across the school." },
    { title: "Activity trends", description: "Bring recurring academic and operational activity into view." },
    { title: "Decision support", description: "Make key information easier for school leaders to review." },
  ],
  Admissions: [
    { title: "Admissions overview", description: "Review applicant activity and current enrollment stages." },
    { title: "Application review", description: "Keep submitted information and review steps organized." },
    { title: "Enrollment progress", description: "Follow each application through the admission journey." },
  ],
  "Communication Hub": [
    { title: "Communication overview", description: "Keep important school updates visible to the right people." },
    { title: "Announcements", description: "Organize school-wide notices and messages." },
    { title: "Notifications", description: "Make new information easier to track and revisit." },
  ],
};

const solutionMeta = {
  "School OS": { icon: School, accent: "#2563eb", eyebrow: "For schools", badge: "Operations" },
  "Financial Management": { icon: Wallet, accent: "#2563eb", eyebrow: "For schools", badge: "Finance" },
  "CBT Engine": { icon: ClipboardCheck, accent: "#2563eb", eyebrow: "For schools", badge: "Assessment" },
  "Nuvora Pay": { icon: ShieldCheck, accent: "#2563eb", eyebrow: "For parents", badge: "Payments" },
  FlexPay: { icon: Wallet, accent: "#2563eb", eyebrow: "For parents", badge: "Installments" },
  Performance: { icon: LineChart, accent: "#2563eb", eyebrow: "For parents", badge: "Progress" },
  "AI Study App": { icon: BookOpen, accent: "#2563eb", eyebrow: "For students", badge: "AI study" },
  "Learning Hub": { icon: PanelsTopLeft, accent: "#2563eb", eyebrow: "For students", badge: "Learning" },
  "Digital Library": { icon: LibraryBig, accent: "#2563eb", eyebrow: "For students", badge: "Library" },
  "Teacher Workspace": { icon: LayoutDashboard, accent: "#2563eb", eyebrow: "For teachers", badge: "Workspace" },
  "Lesson Planner": { icon: SquarePen, accent: "#2563eb", eyebrow: "For teachers", badge: "Planning" },
  "Assessment Tools": { icon: ClipboardCheck, accent: "#2563eb", eyebrow: "For teachers", badge: "Grading" },
  "School Analytics": { icon: LineChart, accent: "#2563eb", eyebrow: "For administrators", badge: "Insights" },
  Admissions: { icon: School, accent: "#2563eb", eyebrow: "For administrators", badge: "Enrollment" },
  "Communication Hub": { icon: Megaphone, accent: "#2563eb", eyebrow: "For administrators", badge: "Messaging" },
};

export function getSolutionData(title) {
  const meta = solutionMeta[title];
  if (!meta) {
    throw new Error(`Unknown Nuvora solution: ${title}`);
  }

  return {
    title,
    ...meta,
    summary: `${title} brings its part of the school workflow into a more organized, connected experience inside Nuvora.`,
    highlights: baseFeatures[title],
    benefits: [
      "Keep related information together instead of scattered across separate tools.",
      "Give each user a clearer view of the tasks and information relevant to their role.",
      "Make everyday activity easier to review, follow and manage.",
    ],
    screenshots: previewData[title],
    faq: sharedFaq,
  };
}
