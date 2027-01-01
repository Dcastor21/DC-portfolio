import React, { useState } from "react";
import { PhoneIcon, MapPinIcon, EnvelopeIcon } from "@heroicons/react/24/solid";
import { useForm, type RegisterOptions } from "react-hook-form";
import { siteConfig } from "../config/site";
import { buildMailto, postMessage, type ContactMessage } from "../lib/contact";

const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORM_ENDPOINT;

type Status = "idle" | "sent" | "drafted" | "failed";

const STATUS_TEXT: Record<Status, string> = {
  idle: "",
  sent: "Thanks! Your message was sent.",
  drafted: `Your email app should open with the message. If it doesn't, write to ${siteConfig.email}.`,
  failed: `That didn't send. Please email ${siteConfig.email} instead.`,
};

type Field = {
  name: keyof ContactMessage;
  label: string;
  type?: string;
  autoComplete?: string;
  rules: RegisterOptions<ContactMessage>;
};

const notBlank = (message: string) => (value: string) => value.trim() !== "" || message;

const FIELDS: Field[] = [
  {
    name: "name",
    label: "Name",
    autoComplete: "name",
    rules: { validate: notBlank("Enter your name") },
  },
  {
    name: "email",
    label: "Email",
    type: "email",
    autoComplete: "email",
    rules: {
      required: "Enter your email",
      pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email" },
    },
  },
  { name: "subject", label: "Subject", rules: { validate: notBlank("Enter a subject") } },
  { name: "message", label: "Message", rules: { validate: notBlank("Enter a message") } },
];

export default function ContactMe() {
  const [status, setStatus] = useState<Status>("idle");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactMessage>();

  const onSubmit = async (message: ContactMessage) => {
    setStatus("idle");
    if (!FORM_ENDPOINT) {
      window.location.href = buildMailto(siteConfig.email, message);
      setStatus("drafted");
      return;
    }
    try {
      await postMessage(FORM_ENDPOINT, message);
      reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center gap-8 max-w-7xl mx-auto px-10 pt-20 pb-24 md:pt-24">
      <h3 className="uppercase tracking-[20px] text-gray-500 text-xl md:text-2xl">
        Contact
      </h3>
      <div className="flex flex-col my-auto space-y-4 md:space-y-5 2xl:space-y-10">
        <h4 className="text-xl md:text-2xl lg:text-3xl 2xl:text-4xl font-semibold text-center">
          I have got just what you need.{" "}
          <span className="decoration-darkGreen/50 underline">Let&apos;s talk.</span>
        </h4>

        <div className="space-y-1 md:space-y-3 2xl:space-y-5 text-lg md:text-2xl">
          {siteConfig.phone && (
            <p className="flex items-center space-x-5 justify-center">
              <PhoneIcon aria-hidden className="text-darkGreen h-7 w-7" />
              <span>{siteConfig.phone}</span>
            </p>
          )}
          <p className="flex items-center space-x-5 justify-center">
            <EnvelopeIcon aria-hidden className="text-darkGreen h-7 w-7" />
            <a href={`mailto:${siteConfig.email}`} className="hover:underline">
              {siteConfig.email}
            </a>
          </p>
          <p className="flex items-center space-x-5 justify-center">
            <MapPinIcon aria-hidden className="text-darkGreen h-7 w-7" />
            <span>{siteConfig.location}</span>
          </p>
        </div>

        <form
          noValidate
          onSubmit={handleSubmit(onSubmit)}
          className="grid w-80 grid-cols-1 gap-2 text-left md:w-[460px] md:grid-cols-2 mx-auto"
        >
          {FIELDS.map(({ name, label, type = "text", autoComplete, rules }) => {
            const error = errors[name]?.message;
            const props = {
              ...register(name, rules),
              id: `contact-${name}`,
              className: "contactInput w-full",
              "aria-invalid": Boolean(error),
              "aria-describedby": error ? `contact-${name}-error` : undefined,
            };
            return (
              <div key={name} className={type === "email" || name === "name" ? "" : "md:col-span-2"}>
                <label htmlFor={props.id} className="text-sm font-medium text-gray-600">
                  {label}
                </label>
                {name === "message" ? (
                  <textarea {...props} rows={3} />
                ) : (
                  <input {...props} type={type} autoComplete={autoComplete} />
                )}
                {error && (
                  <p id={props["aria-describedby"]} className="text-sm text-red-700">
                    {error}
                  </p>
                )}
              </div>
            );
          })}
          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-lg bg-darkGreen px-10 py-3 text-lg font-bold text-white transition-colors hover:bg-darkGreen/90 disabled:opacity-60 md:col-span-2"
          >
            {isSubmitting ? "Sending…" : "Send message"}
          </button>
          <p role="status" className="min-h-[1.25rem] text-center text-sm text-gray-600 md:col-span-2">
            {STATUS_TEXT[status]}
          </p>
        </form>
      </div>
    </div>
  );
}
