"use client";

import { useActionState, useState } from "react";
import { login } from "../actions";
import { Field, FormMessage, SubmitButton, inputCls } from "@/components/admin/ui";

export default function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(login, undefined);
  // Controlled so the email stays filled in after a failed attempt (form actions reset uncontrolled inputs).
  const [email, setEmail] = useState("");
  return (
    <form action={action} className="mt-8 space-y-5">
      <input type="hidden" name="next" value={next} />
      <Field label="Email">
        <input
          name="email"
          type="email"
          required
          autoComplete="username"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={inputCls}
          placeholder="admin@example.com"
        />
      </Field>
      <Field label="Password">
        <input name="password" type="password" required autoComplete="current-password" className={inputCls} />
      </Field>
      <FormMessage state={state} />
      <SubmitButton className="w-full py-3">Sign in</SubmitButton>
    </form>
  );
}
