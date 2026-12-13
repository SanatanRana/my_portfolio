"use client";

import React, { useState } from "react";
import { Send, Mail, Copy, Check, AlertCircle, CheckCircle2 } from "lucide-react";
import { profileData } from "@/data/profile";
import { Button } from "@/components/ui/Button";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "mailto" | "error";
    text: string;
    mailtoHref?: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  function validate(): FormErrors {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Please enter a short subject (at least 3 characters).";
    }
    if (message.trim().length < 10) {
      next.message = "Please write a message of at least 10 characters.";
    }
    return next;
  }

  function buildMailtoHref(): string {
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${profileData.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatusMessage(null);
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    if (WEB3FORMS_KEY) {
      setSubmitting(true);
      try {
        const res = await fetch("https://api.web3forms.com/submit", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim(),
            from_name: "Sanatan Rana Portfolio Contact Form",
          }),
        });
        const data = (await res.json()) as {
          success?: boolean;
          message?: string;
        };
        if (res.ok && data.success) {
          setStatusMessage({
            type: "success",
            text: "Your message was submitted via Web3Forms. Thank you for reaching out!",
          });
          setName("");
          setEmail("");
          setSubject("");
          setMessage("");
        } else {
          setStatusMessage({
            type: "error",
            text:
              data.message ||
              "Submission failed from the form provider. Please use the direct email link instead.",
            mailtoHref: buildMailtoHref(),
          });
        }
      } catch {
        setStatusMessage({
          type: "error",
          text: "Network error while sending the form. Use the direct email link below to send via your email app.",
          mailtoHref: buildMailtoHref(),
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest v1 mailto fallback when NEXT_PUBLIC_WEB3FORMS_KEY is not configured
    const mailtoHref = buildMailtoHref();
    window.location.href = mailtoHref;
    setStatusMessage({
      type: "mailto",
      text: "Your default email app was triggered with your drafted message. Click the direct link below if it did not open automatically.",
      mailtoHref,
    });
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="glass-surface rounded-3xl p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
        <div>
          <h2 className="text-xl font-bold text-white">Send a Message</h2>
          <p className="mt-1 text-xs text-[#A1A1AA]">
            {WEB3FORMS_KEY
              ? "Direct form submission enabled."
              : "Opens your email client via mailto (or configure NEXT_PUBLIC_WEB3FORMS_KEY for inline API delivery)."}
          </p>
        </div>

        <button
          type="button"
          onClick={copyEmail}
          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#101020] px-3.5 py-1.5 text-xs font-medium text-[#C4B5FD] transition hover:border-[#8B5CF6]/50 hover:text-white"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" />
              <span>Copied {profileData.email}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              <span>Copy {profileData.email}</span>
            </>
          )}
        </button>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
          >
            Full Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "err-name" : undefined}
            className="w-full rounded-xl border border-white/10 bg-[#0B0B19] px-4 py-3 text-sm text-white placeholder-[#A1A1AA] transition focus:border-[#8B5CF6] focus:outline-none"
          />
          {errors.name ? (
            <p id="err-name" className="mt-1.5 text-xs text-rose-400">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "err-email" : undefined}
            className="w-full rounded-xl border border-white/10 bg-[#0B0B19] px-4 py-3 text-sm text-white placeholder-[#A1A1AA] transition focus:border-[#8B5CF6] focus:outline-none"
          />
          {errors.email ? (
            <p id="err-email" className="mt-1.5 text-xs text-rose-400">
              {errors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-subject"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
        >
          Subject
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          required
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          placeholder="Software opportunity, collaboration, or project inquiry"
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? "err-subject" : undefined}
          className="w-full rounded-xl border border-white/10 bg-[#0B0B19] px-4 py-3 text-sm text-white placeholder-[#A1A1AA] transition focus:border-[#8B5CF6] focus:outline-none"
        />
        {errors.subject ? (
          <p id="err-subject" className="mt-1.5 text-xs text-rose-400">
            {errors.subject}
          </p>
        ) : null}
      </div>

      <div className="mt-5">
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-zinc-300"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell me about what you're building or how we can work together..."
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "err-message" : undefined}
          className="w-full rounded-xl border border-white/10 bg-[#0B0B19] px-4 py-3 text-sm text-white placeholder-[#A1A1AA] transition focus:border-[#8B5CF6] focus:outline-none"
        />
        {errors.message ? (
          <p id="err-message" className="mt-1.5 text-xs text-rose-400">
            {errors.message}
          </p>
        ) : null}
      </div>

      {statusMessage ? (
        <div
          role="status"
          className={`mt-5 rounded-2xl border p-4 text-sm ${
            statusMessage.type === "error"
              ? "border-rose-500/40 bg-rose-500/10 text-rose-200"
              : statusMessage.type === "success"
                ? "border-emerald-500/40 bg-emerald-500/10 text-emerald-200"
                : "border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#C4B5FD]"
          }`}
        >
          <div className="flex items-start gap-2.5">
            {statusMessage.type === "error" ? (
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            ) : (
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            )}
            <div>
              <p>{statusMessage.text}</p>
              {statusMessage.mailtoHref ? (
                <a
                  href={statusMessage.mailtoHref}
                  className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold underline hover:text-white"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>Open Email Draft Manually</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <Button type="submit" disabled={submitting} variant="primary" size="lg">
          <Send className="h-4 w-4" />
          <span>{submitting ? "Sending..." : "Send Message"}</span>
        </Button>

        <a
          href={`mailto:${profileData.email}`}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-[#A1A1AA] hover:text-white"
        >
          <Mail className="h-4 w-4 text-[#C4B5FD]" />
          <span>{profileData.email}</span>
        </a>
      </div>
    </form>
  );
}
