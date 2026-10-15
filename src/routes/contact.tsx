import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CONTACT_EMAIL = "info@internationalartshowcase.com";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — International Art Showcase" },
      { name: "description", content: "Get in touch with the International Art Showcase team." },
      { property: "og:title", content: "Contact — International Art Showcase" },
      { property: "og:description", content: "Get in touch with the International Art Showcase team." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [name, setName] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject || "Inquiry")}&body=${encodeURIComponent(`${message}\n\n— ${name}`)}`;
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="eyebrow">Contact</p>
      <h1 className="mt-2 text-6xl">Get in touch</h1>
      <p className="mt-6 text-muted-foreground">Questions about an exhibition or your submission? Write to us at <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      <form className="mt-10 space-y-4" onSubmit={(e) => { e.preventDefault(); window.location.href = href; }}>
        <Input placeholder="Your name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={100} />
        <Input placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={150} />
        <Textarea placeholder="Message" rows={6} value={message} onChange={(e) => setMessage(e.target.value)} required maxLength={3000} />
        <Button type="submit">Send message</Button>
      </form>
    </main>
  );
}
