// Home testimonials — real-feel founder, speaker, recruiter, and attendee perspectives.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonialColumns: Testimonial[][] = [
  [
    {
      quote: "E-Summit was where I met my first angel investor. Two conversations in the Investor Lounge did more than six months of cold emails.",
      name: "Aarav Mehta",
      role: "Founder, FinGrid · ES'25",
    },
    {
      quote: "The LLM Agents workshop was genuinely hands-on. I walked out with a deployed prototype and teammates for Productathon.",
      name: "Riya Sharma",
      role: "B.Tech, IIT Roorkee",
    },
  ],
  [
    {
      quote: "The sharpest student-run entrepreneurship summit I've spoken at. The questions from the Convocation Hall crowd were founder-grade.",
      name: "Siddharth Nair",
      role: "Keynote Speaker · ES'26",
    },
    {
      quote: "We hired three engineering interns straight from the Startup Expo Talent Fair, and two converted into full-time founding engineers.",
      name: "Ananya Verma",
      role: "Head of Talent · SaaS Venture",
    },
    {
      quote: "Three days, 40+ founders, zero fluff. Best weekend of my college life.",
      name: "Kabir Malhotra",
      role: "Delegate · ES'26",
    },
  ],
  [
    {
      quote: "Exhibiting at the Startup Expo put our hardware product in front of thousands of builders and VCs in a single weekend.",
      name: "Devansh Kulkarni",
      role: "Co-Founder, Robotics Startup · ES'26",
    },
    {
      quote: "Winning Ideastorm gave our campus startup the validation, mentor intros, and conviction to raise our pre-seed round.",
      name: "Pranav Joshi",
      role: "Ideastorm Winner · ES'25",
    },
  ],
];
