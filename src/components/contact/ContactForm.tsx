"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [topic, setTopic] = useState("Software Engineering Opportunity");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [prepared, setPrepared] = useState(false);
  const [copied, setCopied] = useState(false);

  const buildMailtoHref = () => {
    const subject = `[Portfolio] ${topic} — ${name.trim() || "Visitor"}`;
    const body = `From: ${name.trim()} (${senderEmail.trim()})\nTopic: ${topic}\n\n${message.trim()}`;
    return `mailto:${PROFILE.links.email.value}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setError("Please fill in your name, email, and message before sending.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(senderEmail.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    setPrepared(true);
    window.location.href = buildMailtoHref();
  };

  const handleCopySummary = async () => {
    const text = `To: ${PROFILE.links.email.value}\nFrom: ${name.trim()} (${senderEmail.trim()})\nTopic: ${topic}\n\n${message.trim()}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setError("Clipboard access denied—please use the Compose Email button.");
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="campus-stone-card architectural-corner space-y-4 p-6"
    >
      <div className="flex items-center justify-between border-b border-[#1F2421]/10 pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2E4F3E]">
          <Mail className="h-3.5 w-3.5 text-[#C65D3B]" />
          <span>Direct Message Composer</span>
        </span>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#6B655B]">
          Mailto + Clipboard
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A524C]"
          >
            Your Name
          </label>
          <input
            id="contact-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Recruiter / Engineer Name"
            required
            className="w-full border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#6B655B]/60 focus:border-[#C65D3B] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A524C]"
          >
            Your Email
          </label>
          <input
            id="contact-email"
            type="email"
            value={senderEmail}
            onChange={(e) => setSenderEmail(e.target.value)}
            placeholder="name@company.com"
            required
            className="w-full border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#6B655B]/60 focus:border-[#C65D3B] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A524C]"
        >
          Topic
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F2421] focus:border-[#C65D3B] focus:outline-none"
        >
          <option value="Software Engineering Opportunity">
            Software Engineering Opportunity
          </option>
          <option value="Internship / Product Team Role">
            Internship / Product Team Role
          </option>
          <option value="Research & Technical Collaboration">
            Research &amp; Technical Collaboration
          </option>
          <option value="General Inquiry">General Inquiry</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.16em] text-[#4A524C]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Share role details, project context, or collaboration goals..."
          required
          className="w-full resize-none border border-[#8B6240]/30 bg-[#FAF6EE] px-3.5 py-2.5 text-sm text-[#1F2421] placeholder:text-[#6B655B]/60 focus:border-[#C65D3B] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="font-mono text-xs text-[#C65D3B]">
          {error}
        </p>
      )}

      {prepared && (
        <p className="border border-[#2E4F3E]/35 bg-[#2E4F3E]/10 p-2.5 font-mono text-[11px] text-[#2E4F3E]">
          Email draft opened in your default mail client. You can also copy the formatted message below.
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 pt-1">
        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-[#C65D3B] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6EE] transition-colors hover:bg-[#2E4F3E]"
        >
          <Send className="h-3.5 w-3.5" />
          <span>Compose Email</span>
        </button>

        <button
          type="button"
          onClick={handleCopySummary}
          className="inline-flex items-center gap-2 border border-[#1F2421]/20 bg-[#FAF6EE] px-4 py-2.5 font-mono text-xs uppercase tracking-[0.12em] text-[#1F2421] transition-colors hover:border-[#C65D3B] hover:text-[#C65D3B]"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#2E4F3E]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5 text-[#6B655B]" />
              <span>Copy Draft</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
