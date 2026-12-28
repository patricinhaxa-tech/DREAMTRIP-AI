import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Mail, Globe } from "lucide-react";

export function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General inquiry");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError("");
    if (name.trim().length < 2) {
      setError("Please enter your name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (message.trim().length < 10) {
      setError("Please include a brief message (at least 10 characters).");
      return;
    }
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pt-28 pb-24">
      <div className="mx-auto max-w-[1040px] px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-[12px] font-semibold tracking-[0.12em] text-[#B9975B]">
              CONTACT
            </p>
            <h1 className="mt-3 font-display text-[clamp(2rem,3.4vw,2.75rem)] font-bold tracking-[-0.025em] text-[#142B45]">
              We&apos;d love to hear from you.
            </h1>
            <p className="mt-4 text-[15.5px] leading-relaxed text-[#64748B]">
              Questions about itineraries, destination requests, or future travel partnerships? Send a note and our team will respond thoughtfully.
            </p>

            <div className="mt-10 space-y-5 text-[14px]">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE8DB] text-[#B9975B]">
                  <Mail className="h-5 w-5 stroke-[1.7]" />
                </div>
                <div>
                  <p className="font-semibold text-[#142B45]">Email</p>
                  <p className="text-[#64748B]">hello@dreamtrip.ai</p>
                </div>
              </div>
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EFE8DB] text-[#B9975B]">
                  <Globe className="h-5 w-5 stroke-[1.7]" />
                </div>
                <div>
                  <p className="font-semibold text-[#142B45]">Global coverage</p>
                  <p className="text-[#64748B]">Supporting curious travelers across every timezone.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-[28px] bg-white p-8 shadow-soft sm:p-10">
              {submitted ? (
                <div className="py-10 text-center">
                  <CheckCircle2 className="mx-auto h-12 w-12 text-[#B9975B]" />
                  <h2 className="mt-4 font-display text-[24px] font-bold text-[#142B45]">
                    Message received
                  </h2>
                  <p className="mx-auto mt-2 max-w-sm text-[15px] text-[#64748B]">
                    Thank you, {name.trim()}. Your note about &ldquo;{topic}&rdquo; has been logged for our team.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName("");
                      setEmail("");
                      setMessage("");
                    }}
                    className="mt-7 rounded-full border border-[#142B45]/15 px-6 py-2.5 text-[14px] font-medium text-[#142B45] cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-[13px] font-medium text-[#142B45]">
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="mt-1.5 w-full rounded-2xl border border-[#142B45]/12 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] focus:border-[#B9975B] focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-email" className="block text-[13px] font-medium text-[#142B45]">
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-1.5 w-full rounded-2xl border border-[#142B45]/12 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] focus:border-[#B9975B] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-topic" className="block text-[13px] font-medium text-[#142B45]">
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-1.5 w-full rounded-2xl border border-[#142B45]/12 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] focus:border-[#B9975B] focus:bg-white focus:outline-none"
                    >
                      <option>General inquiry</option>
                      <option>Destination suggestion</option>
                      <option>Travel partnerships</option>
                      <option>Feedback & product ideas</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-[13px] font-medium text-[#142B45]">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help?"
                      className="mt-1.5 w-full rounded-2xl border border-[#142B45]/12 bg-[#FAF7F2] px-4 py-3 text-[15px] text-[#142B45] focus:border-[#B9975B] focus:bg-white focus:outline-none"
                    />
                  </div>

                  {error && (
                    <div role="alert" className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-[13px] text-red-700">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#0E1B2C] px-6 py-3.5 text-[15px] font-semibold text-white hover:bg-[#192D48] transition-colors cursor-pointer"
                  >
                    Send message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
