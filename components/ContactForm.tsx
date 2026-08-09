"use client";

import { useForm, ValidationError } from "@formspree/react";
import { Loader2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input, Textarea } from "@/components/ui/Input";

const FORMSPREE_FORM_ID = "xleqaaea";

export function ContactForm() {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);

  if (state.succeeded) {
    return <p className="text-sm text-primary">Thanks for your message. I&apos;ll get back to you soon.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Name
        </label>
        <Input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          placeholder="Name"
        />
      </div>

      <div>
        <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Email
        </label>
        <Input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="email@example.com"
        />
        <ValidationError prefix="Email" field="email" errors={state.errors} />
      </div>

      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-muted">
          Message
        </label>
        <Textarea
          id="message"
          name="message"
          rows={5}
          placeholder="What are you building?"
        />
        <ValidationError prefix="Message" field="message" errors={state.errors} />
      </div>

      <Button type="submit" size="lg" className="w-full sm:w-auto" disabled={state.submitting}>
        {state.submitting ? <Loader2 size={16} className="animate-spin" /> : <Send size={16} />}
        {state.submitting ? "Sending..." : "Send message"}
      </Button>

      <div aria-live="polite" className="min-h-[1.5rem]">
        {state.errors && Object.keys(state.errors).length ? (
          <p className="text-sm text-secondary">Please fix the errors above.</p>
        ) : null}
      </div>
    </form>
  );
}
