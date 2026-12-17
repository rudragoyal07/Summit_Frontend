// Past editions entertainment showcase for the Home page.
// To replace any card with a real campus photo later, drop the photo into /public/images/home/entertainment/ and update `image`.

export interface EntertainmentAct {
  id: string;
  name: string;
  category: string;
  caption: string;
  image: string;
}

export const PAST_ENTERTAINMENT: EntertainmentAct[] = [
  {
    id: "ashish-solanki",
    name: "Ashish Solanki",
    category: "Stand-Up Comedy",
    caption: "Packed Convocation Hall set with razor-sharp observational comedy.",
    image: "/images/home/entertainment/ashish-solanki.jpeg",
  },
  {
    id: "gaurav-gupta",
    name: "Gaurav Kapoor",
    category: "Stand-Up Comedy",
    caption: "Full-house evening of stories, crowd work, and nonstop laughter.",
    image: "/images/home/entertainment/gaurav-kapoor.jpeg",
  },
  {
    id: "gurleen-pannu",
    name: "Gurleen Pannu",
    category: "Stand-Up Comedy",
    caption: "Stand-up headliner bringing the house down at IIT Roorkee.",
    image: "/images/home/entertainment/gurleen-pannu.jpeg",
  },
  {
    id: "dj-night",
    name: "DJ Night",
    category: "Music & DJ Nights",
    caption: "Open-air midnight electronic set lighting up the campus grounds.",
    image: "/images/home/entertainment/dj-night.jpg",
  },
  {
    id: "mj5",
    name: "MJ5",
    category: "Live Stage Show",
    caption: "High-voltage moonwalk choreography and synchronized stage performance.",
    image: "/images/home/entertainment/sec.webp",
  },
  {
    id: "drone-show",
    name: "Drone Show",
    category: "Aerial Spectacle",
    caption: "Synchronized luminous drone formations across the Roorkee night sky.",
    image: "/images/home/entertainment/drone-show.jpg",
  },
];
