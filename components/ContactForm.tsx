"use client";
import emailjs from "@emailjs/browser";
import { useState, type FormEvent } from "react";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle"|"sending"|"sent"|"error">("idle");
  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      await emailjs.sendForm("service_qercezl", "template_qwunjzq", form, { publicKey: "bi7m7dwB03nteB_hm" });
      form.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  }
  return (
    <form onSubmit={send} className="grid gap-4">
      <label>Name<input className="field" name="from_name" autoComplete="name" required /></label>
      <label>Email<input className="field" name="from_email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea className="field" name="message" rows={5} required /></label>
      <button className="btn btn-solid justify-center" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send message"}</button>
      <p role="status" className="text-sm text-muted">{status === "sent" && "Message sent."}{status === "error" && "Message not sent. Try again, or email me directly."}</p>
    </form>
  );
}
