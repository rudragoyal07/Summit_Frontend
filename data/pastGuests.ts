export interface PastGuest {
  name: string;
  title: string;
  company?: string;
  photo: string;
  /** Position the original photo within the 181 x 201 portrait window. */
  frame: [width: number, left: number, top: number];
  /** Silhouette in window coordinates. Transparent portraits need no clipping. */
  outline?: string;
}

export const PAST_GUESTS: PastGuest[] = [
  {
    name: "Mohit Yadav",
    title: "Co-founder",
    company: "Minimalist",
    // https://indianexpress.com/article/entertainment/television/shark-tank-india-mohit-yadav-investors-rejected-mortgaged-house-rs-1-cr-earned-it-2955-times-10468975/lite/
    photo: "/images/home/guests/mohit-yadav.webp",
    frame: [520, -163, -10],
    outline: "M-6 229.8L2.8 178.8Q5.3 146 16.4 145.3Q27.1 139.2 49.6 133.7Q58.7 130.1 69.1 117.1Q59.9 109.9 57.3 96Q52.5 94.3 50.5 76.8Q49.9 70.9 53.4 71.9L51.8 56.6L53.8 44.6Q46.9 26.4 62.6 16.6Q69.4 8.5 81.7 13.1Q92.1 11.1 103.2 16.6Q118.4 19.3 122 36.1L122 48.5L122.4 66Q126.3 62.2 125.9 72.5Q125.6 90.8 117.1 91.4L116.5 107L129.5 114.2Q133.7 120 138.6 132Q171.8 138.8 194.5 152.5Q201 154.1 203.3 176.6L213.4 229.2Z",
  },
  {
    name: "Mohit Saxena",
    title: "Co-founder",
    company: "InMobi",
    // https://www.inmobi.com/company/leadership/mohit-saxena
    photo: "/images/home/guests/mohit-saxena.jpg",
    frame: [249, -32, 9],
    outline: "M0 198L24 171L42 156L49 133Q51 130 59 131V119Q46 122 48 99Q48 87 51 87L49 62Q48 42 64 29Q74 13 108 24Q130 30 141 44L143 68L140 82L139 89L141 114Q142 120 134 126L121 145L119 160L130 172Q134 175 123 180Q137 188 143 202H0Z",
  },
  {
    name: "Dr. A. Velumani",
    title: "Founder",
    company: "Thyrocare",
    // https://www.bookmyspeaker.com/speakers/dr-velumani
    photo: "/images/home/guests/dr-a-velumani.webp",
    frame: [174, 8, 2],
    outline: "M50 202L72 179Q77 164 88 156Q74 140 70 126L67 105L63 89Q64 85 68 87L69 63Q73 32 90 24Q103 14 126 15Q164 19 165 66L165 86Q175 81 174 96Q175 113 161 122L157 137L175 160L182 164V202Z",
  },
  {
    name: "Acharya Prashant",
    title: "Philosopher & Author",
    // Transparent cutout based on the supplied white-shirt portrait.
    photo: "/images/home/guests/acharya-prashant.webp",
    frame: [200, -14, 2],
  },
  {
    name: "Neha Agrawal",
    title: "Educator",
    company: "Mathematically Inclined",
    // https://trustandsafetyindia.org/speakers/neha-agrawal
    photo: "/images/home/guests/neha-agrawal.webp",
    frame: [500, -212, -75],
    outline: "M0 202V162L15 152Q31 127 41 91Q49 42 72 25Q84 17 102 16Q119 12 135 41Q142 55 141 74L152 157L171 163L181 176V202Z",
  },
  {
    name: "Dr. Vijender Singh Chauhan",
    title: "Educator",
    company: "Drishti IAS",
    // https://www.youtube.com/watch?v=3UQVUpu6KyA
    photo: "/images/home/guests/dr-vijender-singh-chauhan.jpg",
    frame: [588, -400, -51],
    outline: "M0 202V156Q28 145 66 137L54 123L49 110L46 90L43 81Q43 77 46 78Q33 50 49 33Q65 11 90 14Q108 14 111 26Q131 34 133 66Q139 66 140 78L145 98L139 100L137 119L151 135L181 141V202Z",
  },
  {
    name: "Siddharth Maheshwari",
    title: "Co-founder",
    company: "Newton School",
    // https://rishihood.edu.in/rishihood-team/siddharth-maheshwari
    photo: "/images/home/guests/siddharth-maheshwari.webp",
    frame: [282, -38, -21],
  },
  {
    name: "Abhilash Thapliyal",
    title: "Actor & Radio Host",
    // https://www.freepressjournal.in/entertainment/being-an-outsider-has-its-struggles-you-dont-just-get-opportunities-insiders-often-receive-offers-by-default-abhilash-thapliyal-fpj-exclusive
    photo: "/images/home/guests/abhilash-thapliyal.webp",
    frame: [386, -46, -15],
    outline: "M42 202L43 190Q44 177 61 164L63 150L79 136L81 122L72 117L67 108L64 112L60 104L56 98L54 91L45 78L43 66L40 59L43 49Q42 34 50 31L61 22L72 19Q65 9 82 11Q94 7 99 23Q118 18 128 29L130 39L137 48L138 61L142 76L139 81L146 96L153 101L181 107V202Z",
  },
  {
    name: "Prafull Billore",
    title: "Founder",
    company: "MBA Chai Wala",
    // https://echai.ventures/founders/prafull-billore
    photo: "/images/home/guests/prafull-billore.webp",
    frame: [202, -10, 0],
    outline: "M0 202V158Q17 139 38 139Q44 123 69 114V104L63 92Q57 91 57 69L59 68Q52 39 67 24Q79 5 107 16Q126 21 126 66Q133 63 129 79L121 96L120 103L121 116Q142 115 157 127L178 143L182 155V202Z",
  },
  {
    name: "Sanyam Sharma",
    title: "Co-founder",
    company: "Desh Videsh Travels",
    // https://www.newindianexpress.com/lifestyle/2022/jun/29/sanyam-sharma-on-completing-two-years-in-content-creation-2470831.html
    photo: "/images/home/guests/sanyam-sharma.webp",
    frame: [326, -42, -14],
    outline: "M0 202V173Q10 161 37 149L62 134L68 123L65 105Q54 106 50 83L46 78Q41 52 56 31Q65 13 92 11Q120 11 127 33L132 56L130 83Q127 101 120 112L119 140L129 153L139 159Q161 165 171 202Z",
  },
  {
    name: "Sanjeev Bikhchandani",
    title: "Founder",
    company: "Info Edge",
    // https://www.ey.com/en_in/entrepreneur-of-the-year/jury/sanjeev-bikhchandani
    photo: "/images/home/guests/sanjeev-bikhchandani.jpg",
    frame: [354, -57, -24],
    outline: "M11 202L14 181L18 175L14 157L23 132Q25 124 39 120L64 112L71 106L65 99L57 77Q50 68 51 49Q52 29 72 19Q86 9 103 15Q124 14 129 50Q139 49 136 68L132 82L138 94L181 105V202Z",
  },
  {
    name: "Neelu Khatri",
    title: "Co-founder",
    company: "Akasa Air",
    // https://dibrulitfest.com/speaker/neelu-khatri/
    photo: "/images/home/guests/neelu-khatri.jpg",
    frame: [219, -19, 2],
    outline: "M0 202V169Q6 158 24 145Q31 136 36 100L39 68Q49 9 91 9Q122 10 141 56Q152 122 161 132L172 148L181 153V202Z",
  },
  {
    name: "Amrita Sirohia",
    title: "Co-founder",
    company: "INDmoney",
    // https://india.womenleadersasia.com/speakers/
    photo: "/images/home/guests/amrita-sirohia.webp",
    frame: [318, -60, -14],
    outline: "M19 202Q15 182 23 154L32 124Q38 116 52 116L53 79Q48 40 66 20Q85 0 108 13Q132 25 136 93L138 108Q171 111 178 138L176 143L181 155V201Z",
  },
  {
    name: "Mandar Joshi",
    title: "Founder",
    company: "M Strategy Global",
    // https://vedanovacare.com/board-members
    photo: "/images/home/guests/mandar-joshi.jpg",
    frame: [179, 1, -5],
    outline: "M8 202L19 150L23 142L60 127L69 121L68 110Q58 97 56 81Q49 79 48 68Q48 61 54 64V45Q54 24 75 14Q88 7 101 17Q121 26 123 44L125 61Q134 56 130 70L124 86L122 103L135 117L179 140L182 202Z",
  },
  {
    name: "Ganesh Prasad",
    title: "Co-founder",
    company: "Think School",
    // https://www.rotoris.com/friends-and-partners/ganesh-prasad-sridharan
    photo: "/images/home/guests/ganesh-prasad.webp",
    frame: [760, -282, -41],
    outline: "M0 202L6 174Q7 168 23 160L50 146L64 122L68 119V112L59 94Q51 94 51 77Q51 69 55 71L55 38Q56 26 70 19Q72 12 87 11Q105 8 112 19Q129 22 129 45L127 68Q134 64 132 81Q131 93 126 93L120 109L126 117L142 133L181 150V202Z",
  },
  {
    name: "Aditya Singh",
    title: "Co-founder",
    company: "All In Capital",
    // https://india.entrepreneur.com/news-and-trends/all-in-capital-launches-inr-200-cr-fund-ii-eyes-inr-300-cr/488785
    photo: "/images/home/guests/aditya-singh.webp",
    frame: [1053, -139, -74],
    outline: "M0 202V154L41 145L50 123L61 121L53 99Q47 85 51 73L50 55Q46 41 60 24Q73 16 92 14Q116 15 133 33Q141 45 135 63L130 83Q124 109 112 123L121 145L170 167L182 184V202Z",
  },
  {
    name: "Rahul Sharma",
    title: "Co-founder",
    company: "Zetwerk",
    // https://india.entrepreneur.com/news-and-trends/rahul-sharma-the-ideator/445944
    photo: "/images/home/guests/rahul-sharma.webp",
    frame: [420, -137, -34],
    outline: "M0 202V188L6 179L25 168L57 157Q56 143 65 137L61 121Q54 115 51 94Q43 96 43 72L45 63L50 65Q53 28 76 17Q94 5 113 19Q134 33 132 65Q141 57 138 78L131 95L128 96L121 121L130 122L136 137Q145 144 181 151V202Z",
  },
  {
    name: "Rajesh Sawhney",
    title: "Founder",
    company: "GSF Accelerator",
    // https://www.gsfindia.com/our-team
    photo: "/images/home/guests/rajesh-sawhney.jpg",
    frame: [259, -40, -12],
    outline: "M0 202V163Q4 147 10 145L59 126L63 119Q53 108 52 92L48 78Q48 70 52 70Q45 32 74 16Q95 0 117 23Q135 34 132 71Q139 68 132 89L124 106V116Q134 126 143 130L181 148V202Z",
  },
  {
    name: "Parijat Jain",
    title: "Former Partner",
    company: "Bain & Company",
    // https://educationworld.in/parijat-jain-transforming-mathematics-and-stem-learning-in-india/
    photo: "/images/home/guests/parijat-jain.jpg",
    frame: [324, -73, 1],
    outline: "M9 202V150Q10 131 28 125L52 116L61 101L65 86Q58 86 55 73L56 54Q51 32 72 16Q89 2 109 14Q127 22 129 42L127 54Q134 53 124 74L118 90L113 101L121 112L152 126L159 142L180 181V202Z",
  },
  {
    name: "Ashish Arora",
    title: "Founder",
    company: "Physics Galaxy",
    // https://unacademy.com/%40unacademy-user-3flwmh8qxfjf/special-classes?goal=all&type=special
    photo: "/images/home/guests/ashish-arora.webp",
    frame: [229, -7, 8],
  },
  {
    name: "Rachit Chawla",
    title: "Founder & CEO",
    company: "Finway",
    // https://finway.in/leaderteam.php
    photo: "/images/home/guests/rachit-chawla.jpg",
    frame: [358, -85, -6],
    outline: "M0 202V161L44 141L60 123L61 115L57 98Q50 98 49 81Q48 76 52 76L51 50Q50 30 71 24Q82 10 101 18Q132 21 131 48L129 79Q135 74 130 91Q128 96 123 97L114 119L123 130L181 151V202Z",
  },
  {
    name: "Kunal Bahl",
    title: "Co-founder",
    company: "Snapdeal",
    // https://sharktank-india.com/kunal-bahl/
    photo: "/images/home/guests/kunal-bahl.webp",
    frame: [320, -68, 10],
    outline: "M0 202V166Q5 148 54 127L62 119L55 102L50 79L51 58Q52 43 63 28Q73 9 97 14Q128 17 127 51L128 66Q137 62 128 90L123 95L119 108L132 121L180 145L182 202Z",
  },
  {
    name: "Pankaj Chaddah",
    title: "Co-founder",
    company: "Zomato",
    // https://inc42.com/person/pankaj-chaddah/
    photo: "/images/home/guests/pankaj-chaddah.jpg",
    frame: [224, -24, -16],
    outline: "M0 202V183Q13 170 43 159L41 128L38 120Q31 122 28 101Q24 82 31 87L31 62Q30 22 74 14Q109 8 127 36Q138 57 135 84L141 112Q137 138 118 157L115 172Q140 180 164 202Z",
  },
  {
    name: "Aloke Bajpai",
    title: "Co-founder & CEO",
    company: "ixigo",
    // https://iitk.ac.in/dora/profile/Mr-Aloke-Bajpai
    photo: "/images/home/guests/aloke-bajpai.jpg",
    frame: [261, -41, -19],
    outline: "M0 202V132L39 122L57 104L56 88Q47 91 49 66L54 64V48Q55 25 73 17Q92 5 111 18Q126 26 126 61Q135 58 131 80Q130 85 125 86L122 101L129 108L143 122L181 135V202Z",
  },
];
