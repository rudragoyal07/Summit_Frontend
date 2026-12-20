// The logo coordinates refer to the two original workshop posters, in pixels.
export interface PreviousWorkshop {
  title: string;
  host: string;
  logo: { sheet: 1 | 2; x: number; y: number; fullBleed?: boolean };
  description: string;
  takeaways: [string, string];
}

export const PREVIOUS_WORKSHOPS: PreviousWorkshop[] = [
  {
    title: "Supply Chain Workshop",
    host: "Blue Dart & DHL",
    logo: { sheet: 1, x: 66, y: 49 },
    description: "A parcel can cross a country overnight and still miss its delivery window. What happens between pickup and the customer’s door?",
    takeaways: [
      "Use tracking scans to find where a shipment stalled.",
      "Compare delivery speed and cost across different routes.",
    ],
  },
  {
    title: "Product Design Workshop",
    host: "Zomato | District",
    logo: { sheet: 1, x: 404, y: 48, fullBleed: true },
    description: "A movie booking starts with a simple question about what to watch. Screen by screen, the design guides viewers from browsing shows to paying for tickets.",
    takeaways: [
      "Map the steps from discovering a show to confirming a booking.",
      "Test a prototype to spot confusing choices before launch.",
    ],
  },
  {
    title: "Finance Workshop",
    host: "a product specialist at CRED",
    logo: { sheet: 1, x: 741, y: 48 },
    description: "A successful payment is only part of the experience. Clear due dates, reminders and receipts help people stay in control of their money.",
    takeaways: [
      "Make the amount owed and the payment deadline easy to find.",
      "Design clear next steps for pending or failed payments.",
    ],
  },
  {
    title: "Content Workshop",
    host: "a creative producer at TVF",
    logo: { sheet: 1, x: 66, y: 364, fullBleed: true },
    description: "An awkward interview or a disagreement between friends can carry an entire scene. The craft lies in deciding what each character wants and what gets in the way.",
    takeaways: [
      "Build a story around a familiar moment and a clear conflict.",
      "Use dialogue and timing to give a scene its payoff.",
    ],
  },
  {
    title: "Drone Technology Workshop",
    host: "Faradic",
    logo: { sheet: 1, x: 404, y: 364 },
    description: "How does a drone hold its position in a gust of wind? A look at the sensors, flight controller and motors that keep a craft steady.",
    takeaways: [
      "Connect sensor readings to changes in motor speed.",
      "Explore how payload weight affects flight time.",
    ],
  },
  {
    title: "Tools for Success",
    host: "National University of Singapore (NUS)",
    logo: { sheet: 1, x: 741, y: 364 },
    description: "A big project becomes easier to start when a team agrees on what progress looks like this week. Small goals and regular feedback keep the work on track.",
    takeaways: [
      "Turn a broad goal into a milestone the team can measure.",
      "Use a short weekly review to decide what to change next.",
    ],
  },
  {
    title: "Consulting Workshop",
    host: "Grant Thornton",
    logo: { sheet: 2, x: 66, y: 66 },
    description: "Sales are rising, yet profits are falling. A consulting approach turns a question like this into a set of explanations a team can test.",
    takeaways: [
      "Break a business problem into questions about costs and revenue.",
      "Support a recommendation with evidence and a clear next step.",
    ],
  },
  {
    title: "Startups Workshop",
    host: "Odoo",
    logo: { sheet: 2, x: 404, y: 66 },
    description: "A startup’s first few orders might fit in a spreadsheet. As orders grow, sales, inventory and billing teams need a shared view of each purchase.",
    takeaways: [
      "Trace a customer order from quotation to invoice.",
      "Spot repeated data entry that a connected workflow can remove.",
    ],
  },
  {
    title: "Tech Workshop",
    host: "a Microsoft Azure cloud specialist",
    logo: { sheet: 2, x: 741, y: 66 },
    description: "Moving an app from a laptop to the cloud brings new decisions about hosting, data and access. Azure offers a way to connect those pieces.",
    takeaways: [
      "Match an app’s compute and storage needs to cloud services.",
      "Use access controls and logs to manage a live application.",
    ],
  },
  {
    title: "People Analytics Workshop",
    host: "Myntra",
    logo: { sheet: 2, x: 66, y: 383 },
    description: "A long hiring process can cost a team good candidates. Looking at each stage separately helps reveal where people wait or drop out.",
    takeaways: [
      "Compare time spent at each stage of the hiring process.",
      "Check team sizes and context before interpreting retention rates.",
    ],
  },
  {
    title: "Startups Workshop",
    host: "Google",
    logo: { sheet: 2, x: 404, y: 383 },
    description: "What makes a first-time visitor come back? A small product experiment can help founders decide which feature deserves their next week of work.",
    takeaways: [
      "Turn customer feedback into a testable product idea.",
      "Choose a measure of repeat use before running the experiment.",
    ],
  },
  {
    title: "Startups Workshop",
    host: "Amazon Web Services (AWS)",
    logo: { sheet: 2, x: 741, y: 383 },
    description: "A launch can bring a sudden rush of visitors. Early cloud decisions shape how a startup handles the spike and what it pays once traffic settles.",
    takeaways: [
      "Plan for changing demand with services that scale with usage.",
      "Set budget alerts to catch unexpected cloud costs early.",
    ],
  },
];
