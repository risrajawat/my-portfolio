"use client";
import { useState, type FormEvent } from "react";

const ACCESS_KEY = "a320392c-b553-4d09-96f7-ce88cbfdca8c";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    data.append("access_key", ACCESS_KEY);
    data.append("subject", "New message from your portfolio");
    setStatus("sending");

    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const result = await res.json();
      if (!result.success) throw new Error(result.message);
      form.reset();
      setStatus("sent");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }

  return (
    <form onSubmit={send} className="grid gap-4">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} />
      <label>Name<input className="field" name="name" autoComplete="name" required /></label>
      <label>Email<input className="field" name="email" type="email" autoComplete="email" required /></label>
      <label>Message<textarea className="field" name="message" rows={5} required /></label>
      <button className="btn btn-solid justify-center" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p role="status" className="text-sm text-muted">
        {status === "sent" && "Message sent."}
        {status === "error" && "Message not sent. Try again, or email me directly."}
      </p>
    </form>
  );
}