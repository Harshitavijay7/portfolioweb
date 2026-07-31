"use client";

import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SITE } from "@/lib/data";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { useState, type FormEvent } from "react";

const CONTACT_CARDS = [
  {
    icon: Mail,
    label: "Email",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: Phone,
    label: "Phone",
    value: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s+/g, "")}`,
  },
  {
    icon: Github,
    label: "GitHub",
    value: "Harshitavijay7",
    href: SITE.github,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "harshita-lalwani",
    href: SITE.linkedin,
  },
];

type FormStatus = "idle" | "sending" | "sent";

export function Contact() {
  const [status, setStatus] = useState<FormStatus>("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = encodeURIComponent(String(data.get("name") ?? ""));
    const email = encodeURIComponent(String(data.get("email") ?? ""));
    const message = encodeURIComponent(String(data.get("message") ?? ""));

    // Opens the visitor's mail client pre-filled with their message.
    window.location.href = `mailto:${SITE.email}?subject=Portfolio%20inquiry%20from%20${name}&body=${message}%0A%0AFrom%3A%20${name}%20(${email})`;

    setTimeout(() => {
      setStatus("sent");
      form.reset();
    }, 600);
  }

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title="Let's build something together"
          description="Have a project in mind, an opportunity to share, or just want to say hi? My inbox is open."
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {CONTACT_CARDS.map((card, i) => (
              <motion.a
                key={card.label}
                href={card.href}
                target={card.href.startsWith("http") ? "_blank" : undefined}
                rel={
                  card.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="group flex items-center gap-4 rounded-3xl border border-black/[0.06] bg-white/70 p-5 shadow-card backdrop-blur-xl transition-all hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-grad-primary text-white shadow-soft">
                  <card.icon size={18} />
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-450">{card.label}</p>
                  <p className="truncate font-medium text-ink group-hover:text-indigo-600">
                    {card.value}
                  </p>
                </div>
              </motion.a>
            ))}

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.32 }}
              className="flex items-center gap-4 rounded-3xl border border-black/[0.06] bg-white/70 p-5 shadow-card backdrop-blur-xl sm:col-span-2 lg:col-span-1"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-grad-primary text-white shadow-soft">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs text-slate-450">Based in</p>
                <p className="font-medium text-ink">India</p>
              </div>
            </motion.div>
          </div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="rounded-4xl border border-black/[0.06] bg-white/70 p-7 shadow-card backdrop-blur-xl sm:p-9"
          >
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="name" className="text-sm font-medium text-ink/80">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Your name"
                  className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="text-sm font-medium text-ink/80">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@example.com"
                  className="rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-1.5">
              <label htmlFor="message" className="text-sm font-medium text-ink/80">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                placeholder="Tell me about your project or opportunity..."
                className="resize-none rounded-2xl border border-black/10 bg-white/80 px-4 py-3 text-sm text-ink outline-none transition-colors focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            <motion.button
              type="submit"
              disabled={status === "sending"}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-grad-primary px-6 py-3.5 text-sm font-medium text-white shadow-soft transition-shadow hover:shadow-glow disabled:opacity-70 sm:w-auto"
            >
              {status === "idle" && (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
              {status === "sending" && (
                <>
                  <Loader2 size={16} className="animate-spin" /> Opening mail
                  client...
                </>
              )}
              {status === "sent" && (
                <>
                  <CheckCircle2 size={16} /> Ready to send!
                </>
              )}
            </motion.button>
            <p className="mt-3 text-xs text-slate-450">
              This opens your email client with the message pre-filled — no
              data is stored on this site.
            </p>
          </motion.form>
        </div>
      </Container>
    </section>
  );
}
