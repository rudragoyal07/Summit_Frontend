// Signup form types + pure per-step validators (no side effects, no backend).

export type SignupStep = 1 | 2 | 3;

export interface SignupValues {
  fullName: string;
  email: string;
  otp: string;
  referralCode: string;
  role: string;
  collegeName: string;
  yearOfStudy: string;
  gender: string;
  phone: string;
  state: string;
  country: string;
  pincode: string;
  password: string;
  confirmPassword: string;
  acceptTerms: boolean;
}

export type SignupField = keyof SignupValues;
export type SignupErrors = Partial<Record<SignupField, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^[6-9]\d{9}$/;
const PINCODE_RE = /^[1-9]\d{5}$/;
const OTP_RE = /^\d{6}$/;

export const PASSWORD_MIN_LENGTH = 8;

export const isEmail = (v: string): boolean => EMAIL_RE.test(v.trim());
export const isPhone = (v: string): boolean => PHONE_RE.test(v.trim());
export const isPincode = (v: string): boolean => PINCODE_RE.test(v.trim());
export const isOtp = (v: string): boolean => OTP_RE.test(v.trim());

/** Keeps only digits, capped to `max` characters (for phone / OTP / pincode inputs). */
export const digitsOnly = (v: string, max: number): string => v.replace(/\D/g, "").slice(0, max);

export function validateEmail(email: string): string | undefined {
  if (!email.trim()) return "Please enter your email.";
  if (!isEmail(email)) return "Please enter a valid email address.";
  return undefined;
}

export function validateOtp(otp: string): string | undefined {
  if (!otp.trim()) return "Please enter the code sent to your email.";
  if (!isOtp(otp)) return "The code must be 6 digits.";
  return undefined;
}

function compact(errors: Record<string, string | undefined>): SignupErrors {
  const out: SignupErrors = {};
  for (const [key, msg] of Object.entries(errors)) {
    if (msg) out[key as SignupField] = msg;
  }
  return out;
}

export function validateStepOne(v: SignupValues): SignupErrors {
  return compact({
    fullName: v.fullName.trim().length < 2 ? "Please enter your full name." : undefined,
    email: validateEmail(v.email),
    otp: validateOtp(v.otp),
  });
}

export function validateStepTwo(v: SignupValues): SignupErrors {
  const isStudent = v.role === "student";
  return compact({
    role: v.role ? undefined : "Please tell us who you are.",
    collegeName: isStudent && !v.collegeName.trim() ? "Please enter your college name." : undefined,
    yearOfStudy: isStudent && !v.yearOfStudy ? "Please select your year." : undefined,
    gender: v.gender ? undefined : "Please select an option.",
    phone: !v.phone.trim() ? "Please enter your phone number." : !isPhone(v.phone) ? "Enter a valid 10-digit mobile number." : undefined,
    state: v.state ? undefined : "Please select your state.",
    country: v.country.trim() ? undefined : "Please enter your country.",
    pincode: !v.pincode.trim() ? "Please enter your pincode." : !isPincode(v.pincode) ? "Enter a valid 6-digit pincode." : undefined,
  });
}

export function validateStepThree(v: SignupValues): SignupErrors {
  return compact({
    password:
      v.password.length < PASSWORD_MIN_LENGTH ? `Password must be at least ${PASSWORD_MIN_LENGTH} characters.` : undefined,
    confirmPassword: !v.confirmPassword
      ? "Please re-enter your password."
      : v.confirmPassword !== v.password
        ? "Passwords do not match."
        : undefined,
    acceptTerms: v.acceptTerms ? undefined : "Please accept the Terms & Privacy Policy.",
  });
}

export const STEP_VALIDATORS: Record<SignupStep, (v: SignupValues) => SignupErrors> = {
  1: validateStepOne,
  2: validateStepTwo,
  3: validateStepThree,
};

/** Props shared by the three step field groups. */
export interface SignupStepFieldsProps {
  values: SignupValues;
  errors: SignupErrors;
  setField: <K extends SignupField>(field: K, value: SignupValues[K]) => void;
}
