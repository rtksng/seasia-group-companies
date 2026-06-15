"use client";

import { Check } from "lucide-react";
import { useState } from "react";

type FormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
  website: string;
  message: string;
};

const initialState: FormData = {
  name: "",
  email: "",
  phone: "",
  company: "",
  website: "",
  message: "",
};

export default function ContactForm() {
  const [formData, setFormData] = useState<FormData>(initialState);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const validate = () => {
    if (!formData.name.trim()) return "Name is required";
    if (!formData.email.trim()) return "Email is required";

    const emailRegex =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email))
      return "Please enter a valid email address";

    if (!formData.message.trim())
      return "Message is required";

    return null;
  };

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    const validationError = validate();

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setLoading(true);

      // Replace with your API route
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Something went wrong");
      }

      setSuccess(
        "Thank you! Our partnership team will contact you shortly."
      );

      setFormData(initialState);
    } catch (err) {
      setError(
        "Unable to submit the form. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="bg-[#ECF8F9] px-6 py-16 xl:py-24 2xl:py-32">
      <div className="mx-auto container">
        {/* Header */}
        <div className="mb-12 text-center space-y-4">



          <div className="">
            <p className=" text-sm font-bold uppercase tracking-[0.02em]  text-[#479FA5]">
              Join the ecosystem
            </p>

            <h2 className=" text-[32px] md:text-[40px] lg:text-[46px] font-bold  text-[#1E1E2D]">
              Join Your Hands With{" "}
              <span className="text-[#479FA5]">
                Seasia Group of Companies
              </span>
            </h2>


            <p className=" text-lg font-medium leading-[160%] text-[#666666]">
            Tell us a bit about your goals and we&apos;ll reach out with a tailored
            partnership plan.
            </p>

          </div>

          <div className="mx-auto flex w-3xl flex-wrap justify-between rounded-xl font-semibold border border-gray-200 bg-white p-2 px-5 text-sm text-gray-700">
            <span className="flex items-center gap-2">
              <Check className="h-5 w-5 text-[#479FA5] bg-[#479FA51A] rounded-full p-1" />
              Fast onboarding
            </span>

            <span className="flex items-center gap-2">
              <Check className="h-5 w-5 text-[#479FA5] bg-[#479FA51A] rounded-full p-1" />
              Dedicated support
            </span>

            <span className="flex items-center gap-2">
              <Check className="h-5 w-5 text-[#479FA5] bg-[#479FA51A] rounded-full p-1" />
              Access to specialized grids
            </span>
          </div>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl max-w-5xl mx-auto border border-gray-100 bg-white p-8  md:p-10">
          <h3 className="mb-8 text-2xl font-bold">
            Get in Touch
          </h3>

          <form
            onSubmit={handleSubmit}
            className="space-y-6"
          >
            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your full name"
              />

              <FormField
                label="Email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@company.com"
                type="email"
              />

              <FormField
                label="Phone Number"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
              />

              <FormField
                label="Company Name"
                name="company"
                value={formData.company}
                onChange={handleChange}
                placeholder="Company name"
              />
            </div>

            <FormField
              label="Website"
              name="website"
              value={formData.website}
              onChange={handleChange}
              placeholder="https://"
            />

            <FormField
              label="Message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              placeholder="Tell us about your goals and timeline..."
              isTextArea
            />

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            {success && (
              <div className="rounded-lg border border-green-200 bg-green-50 p-3 text-sm text-green-700">
                {success}
              </div>
            )}

<button
  type="submit"
  disabled={loading}
  className="w-full rounded-full bg-[#479FA5] cursor-pointer py-4 text-base font-bold leading-[100%] text-white transition-colors hover:bg-[#3f8f94] disabled:cursor-not-allowed disabled:opacity-60"
>
  {loading ? "Submitting..." : "Submit"}
</button>
          </form>
        </div>
      </div>
    </section>
  );
}

type FormFieldProps = {
  label: string;
  name: string;
  value: string;
  placeholder: string;
  onChange: (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) => void;
  type?: string;
  isTextArea?: boolean;
};

function FormField({
  label,
  name,
  value,
  placeholder,
  onChange,
  type = "text",
  isTextArea = false,
}: FormFieldProps) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-sm font-bold text-[#1E1E2D]">
        {label}
      </label>

      {isTextArea ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          rows={5}
          placeholder={placeholder}
          className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="rounded-lg border border-gray-300 p-3 outline-none transition focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20"
        />
      )}
    </div>
  );
}