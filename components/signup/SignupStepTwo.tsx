// Signup step 2 fields (Figma 424:1484): role, college, year + gender, phone, state + country, pincode.
"use client";

import Input from "@/components/ui/Input";
import Select from "@/components/ui/Select";
import { GENDER_OPTIONS, ROLE_OPTIONS, SIGNUP_FIELDS, STATE_OPTIONS, YEAR_OPTIONS, signupFieldId } from "@/data/signup";
import { digitsOnly, type SignupStepFieldsProps } from "@/lib/signupValidation";

const ROW = "flex w-full flex-col items-start gap-[16px] sm:flex-row";
const HALF = "sm:min-w-px sm:flex-1";

export default function SignupStepTwo({ values, errors, setField }: SignupStepFieldsProps) {
  const f = SIGNUP_FIELDS;
  const isStudent = values.role === "student";
  return (
    <div className="flex w-full flex-col items-start gap-[16px]">
      <Select
        id={signupFieldId("role")}
        name="role"
        label={f.role.label}
        placeholder={f.role.placeholder}
        options={ROLE_OPTIONS}
        required
        value={values.role}
        onChange={(e) => setField("role", e.target.value)}
        error={errors.role}
      />
      <Input
        id={signupFieldId("collegeName")}
        name="collegeName"
        label={f.collegeName.label}
        placeholder={f.collegeName.placeholder}
        autoComplete="organization"
        required={isStudent}
        value={values.collegeName}
        onChange={(e) => setField("collegeName", e.target.value)}
        error={errors.collegeName}
      />
      <div className={ROW}>
        <Select
          id={signupFieldId("yearOfStudy")}
          name="yearOfStudy"
          label={f.yearOfStudy.label}
          placeholder={f.yearOfStudy.placeholder}
          options={YEAR_OPTIONS}
          required={isStudent}
          value={values.yearOfStudy}
          onChange={(e) => setField("yearOfStudy", e.target.value)}
          error={errors.yearOfStudy}
          className={HALF}
        />
        <Select
          id={signupFieldId("gender")}
          name="gender"
          label={f.gender.label}
          placeholder={f.gender.placeholder}
          options={GENDER_OPTIONS}
          required
          value={values.gender}
          onChange={(e) => setField("gender", e.target.value)}
          error={errors.gender}
          className={HALF}
        />
      </div>
      <Input
        id={signupFieldId("phone")}
        name="phone"
        type="tel"
        label={f.phone.label}
        placeholder={f.phone.placeholder}
        autoComplete="tel-national"
        inputMode="numeric"
        maxLength={10}
        required
        value={values.phone}
        onChange={(e) => setField("phone", digitsOnly(e.target.value, 10))}
        error={errors.phone}
      />
      <div className={ROW}>
        <Select
          id={signupFieldId("state")}
          name="state"
          label={f.state.label}
          placeholder={f.state.placeholder}
          options={STATE_OPTIONS}
          required
          value={values.state}
          onChange={(e) => setField("state", e.target.value)}
          error={errors.state}
          className={HALF}
        />
        <Input
          id={signupFieldId("country")}
          name="country"
          label={f.country.label}
          placeholder={f.country.placeholder}
          autoComplete="country-name"
          required
          value={values.country}
          onChange={(e) => setField("country", e.target.value)}
          error={errors.country}
          className={HALF}
        />
      </div>
      <Input
        id={signupFieldId("pincode")}
        name="pincode"
        label={f.pincode.label}
        placeholder={f.pincode.placeholder}
        autoComplete="postal-code"
        inputMode="numeric"
        maxLength={6}
        required
        value={values.pincode}
        onChange={(e) => setField("pincode", digitsOnly(e.target.value, 6))}
        error={errors.pincode}
      />
    </div>
  );
}
