// Signup copy, select options, step meta and initial form state (Figma 424:1330 / 424:1428 / 424:1552).
import type { SignupStep, SignupValues } from "@/lib/signupValidation";

export interface SignupOption {
  label: string;
  value: string;
}

export interface SignupStepMeta {
  /** Stepper label (Figma "Labels"). */
  label: string;
  heading: string;
  subheading: string;
  /** Primary button label. */
  submitLabel: string;
  /** Show the "Already have an account? Log in" row under the buttons. */
  showLoginLink: boolean;
  /** Figma y of the form card / left panel and the frame height at 1440px (exact literal classes for Tailwind). */
  cardOffsetClass: string;
  panelOffsetClass: string;
  frameHeightClass: string;
  /** Step 1 heading uses Satoshi Bold, steps 2–3 Rubik Medium (as drawn). */
  headingFontClass: string;
}

export const SIGNUP_STEPS: Record<SignupStep, SignupStepMeta> = {
  1: {
    label: "Verify email",
    heading: "Create your account",
    subheading: "We'll send a 6-digit code to verify your email.",
    submitLabel: "Next",
    showLoginLink: true,
    cardOffsetClass: "min-[1440px]:mt-[141px]",
    panelOffsetClass: "min-[1440px]:mt-[221px]",
    frameHeightClass: "min-[1440px]:h-[1000px]",
    headingFontClass: "font-satoshi font-bold",
  },
  2: {
    label: "About you",
    heading: "Tell us about yourself",
    subheading: "This helps us tailor events and passes for you.",
    submitLabel: "Next",
    showLoginLink: false,
    cardOffsetClass: "min-[1440px]:mt-[145px]",
    panelOffsetClass: "min-[1440px]:mt-[246px]",
    frameHeightClass: "min-[1440px]:h-[1062px]",
    headingFontClass: "font-rubik font-medium",
  },
  3: {
    label: "Password",
    heading: "Set your password",
    subheading: "Almost there. Choose a password to finish creating your account.",
    submitLabel: "Create Account",
    showLoginLink: true,
    cardOffsetClass: "min-[1440px]:mt-[194px]",
    panelOffsetClass: "min-[1440px]:mt-[215px]",
    frameHeightClass: "min-[1440px]:h-[1000px]",
    headingFontClass: "font-rubik font-medium",
  },
};

export const SIGNUP_STEP_ORDER: SignupStep[] = [1, 2, 3];
export const SIGNUP_TOTAL_STEPS = SIGNUP_STEP_ORDER.length;

/** Id of the field focused when a step opens. */
export const SIGNUP_FIRST_FIELD: Record<SignupStep, string> = {
  1: "signup-fullName",
  2: "signup-role",
  3: "signup-password",
};

export const signupFieldId = (name: string): string => `signup-${name}`;

export const SIGNUP_PANEL = {
  titleLead: "Be a part of",
  wordmarkAlt: "E-Summit'27",
  description: "Join India's most remarkable entrepreneurial fest at IIT Roorkee, 29–31 January 2027.",
  perks: [
    "One account for passes, events and workshops",
    "Track your registrations in one place",
    "Early access to speaker announcements",
  ],
} as const;

export const SIGNUP_COPY = {
  backLabel: "Back",
  loginPrompt: "Already have an account?",
  loginLabel: "Log in",
  sendOtp: "Send OTP",
  resendOtp: "Resend",
  verifyOtp: "Verify",
  verifiedOtp: "Verified",
  termsLead: "I agree to the",
  termsLink: "Terms & Privacy Policy",
  successHeading: "You're all set!",
  successBody: "Your E-Summit'27 account has been created. Grab your pass and start exploring events, workshops and speakers.",
  successPrimary: "Get Tickets",
  successSecondary: "Back to home",
} as const;

export const SIGNUP_FIELDS = {
  fullName: { label: "Full name", placeholder: "Enter your full name" },
  email: { label: "Email", placeholder: "you@example.com" },
  otp: { label: "OTP", placeholder: "Enter 6-digit code" },
  referralCode: { label: "Referral code (optional)", placeholder: "Enter a referral code if you have one" },
  role: { label: "I am a", placeholder: "Select one" },
  collegeName: { label: "College name", placeholder: "Enter your college name" },
  yearOfStudy: { label: "Year of study", placeholder: "Select year" },
  gender: { label: "Gender", placeholder: "Select gender" },
  phone: { label: "Phone number", placeholder: "10-digit mobile number" },
  state: { label: "State", placeholder: "Select state" },
  country: { label: "Country", placeholder: "Enter country" },
  pincode: { label: "Pincode", placeholder: "Enter pincode" },
  password: { label: "Password", placeholder: "Minimum 8 characters" },
  confirmPassword: { label: "Confirm password", placeholder: "Re-enter your password" },
} as const;

export const ROLE_OPTIONS: SignupOption[] = [
  { label: "Student", value: "student" },
  { label: "Working professional", value: "professional" },
  { label: "Founder", value: "founder" },
  { label: "Other", value: "other" },
];

export const YEAR_OPTIONS: SignupOption[] = [
  { label: "1st year", value: "1" },
  { label: "2nd year", value: "2" },
  { label: "3rd year", value: "3" },
  { label: "4th year", value: "4" },
  { label: "5th year", value: "5" },
  { label: "Postgraduate", value: "pg" },
];

export const GENDER_OPTIONS: SignupOption[] = [
  { label: "Male", value: "male" },
  { label: "Female", value: "female" },
  { label: "Non-binary", value: "non-binary" },
  { label: "Prefer not to say", value: "undisclosed" },
];

const INDIAN_STATES = [
  "Andaman and Nicobar Islands", "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chandigarh", "Chhattisgarh",
  "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jammu and Kashmir",
  "Jharkhand", "Karnataka", "Kerala", "Ladakh", "Lakshadweep", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya",
  "Mizoram", "Nagaland", "Odisha", "Puducherry", "Punjab", "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura",
  "Uttar Pradesh", "Uttarakhand", "West Bengal",
];

export const STATE_OPTIONS: SignupOption[] = [
  ...INDIAN_STATES.map((s) => ({ label: s, value: s })),
  { label: "Outside India", value: "outside-india" },
];

export const SIGNUP_INITIAL_VALUES: SignupValues = {
  fullName: "",
  email: "",
  otp: "",
  referralCode: "",
  role: "student",
  collegeName: "",
  yearOfStudy: "",
  gender: "",
  phone: "",
  state: "",
  country: "India",
  pincode: "",
  password: "",
  confirmPassword: "",
  acceptTerms: false,
};
