// Home testimonials (Figma 410:2338), grouped exactly as the three Figma masonry columns.
export interface Testimonial {
  quote: string;
  name: string;
  role: string;
}

export const testimonialColumns: Testimonial[][] = [
  [
    {
      quote: "E-Summit was where I met my first angel investor. Two conversations here did more than six months of cold emails.",
      name: "Name Surname",
      role: "Founder, Startup · ES'25",
    },
    {
      quote: "The workshops were genuinely hands-on. I left with a working prototype, not just notes.",
      name: "Name Surname",
      role: "Student, IIT Roorkee",
    },
  ],
  [
    {
      quote: "Best organised student-run summit I've spoken at. The energy in the room was unreal.",
      name: "Name Surname",
      role: "Speaker · ES'26",
    },
    {
      quote: "We hired two interns straight from the internship fair, and both are full-time now.",
      name: "Name Surname",
      role: "Head of Talent, Company",
    },
    {
      quote: "Three days, 40+ founders, zero fluff.",
      name: "Name Surname",
      role: "Attendee · ES'26",
    },
  ],
  [
    {
      quote: "The startup expo put our product in front of thousands of students in a single weekend.",
      name: "Name Surname",
      role: "Co-founder, Startup · ES'26",
    },
    {
      quote: "Pitching at E-Summit gave our team the confidence and the feedback to raise our pre-seed round.",
      name: "Name Surname",
      role: "Founder, Startup · ES'25",
    },
  ],
];
