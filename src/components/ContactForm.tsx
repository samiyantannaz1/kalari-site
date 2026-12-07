
"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Dict } from "@/lib/i18n";

export default function ContactForm({ d }: { d: Dict["contact"] }) {
  const [f, setF] = useState({
    name: "",
    email: "",
    type: d.types[0],
    msg: "",
  });

  const [showNotice, setShowNotice] = useState(false);

  const field =
    "w-full border border-line bg-panel px-4 py-3 text-sm text-white placeholder:text-mut/70 outline-none transition-colors duration-300 focus:border-[#6f95ff]";

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setShowNotice(true);
  };

  return (
    <form onSubmit={submit} className="grid gap-4">
      <input
        required
        name="name"
        autoComplete="name"
        placeholder={d.name}
        className={field}
        value={f.name}
        onChange={(e) => {
          setF({ ...f, name: e.target.value });
          setShowNotice(false);
        }}
      />

      <input
        required
        name="email"
        type="email"
        autoComplete="email"
        placeholder={d.email}
        className={field}
        value={f.email}
        onChange={(e) => {
          setF({ ...f, email: e.target.value });
          setShowNotice(false);
        }}
      />

      <select
        name="projectType"
        className={`${field} ${f.type ? "" : "text-mut"}`}
        value={f.type}
        onChange={(e) => {
          setF({ ...f, type: e.target.value });
          setShowNotice(false);
        }}
      >
        {d.types.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>

      <textarea
        required
        name="message"
        rows={6}
        placeholder={d.message}
        className={`${field} resize-y`}
        value={f.msg}
        onChange={(e) => {
          setF({ ...f, msg: e.target.value });
          setShowNotice(false);
        }}
      />

      <button
        type="submit"
        className="btn btn-fill justify-self-start"
      >
        {d.send}
      </button>

      {showNotice && (
        <p
          role="status"
          className="border border-[#6f95ff]/30 bg-[#6f95ff]/10 px-4 py-3 text-sm text-[#a9c0ff]"
        >
          این فرم در نسخه نمایشی است و هنوز به سرویس ارسال پیام متصل نشده است.
        </p>
      )}
    </form>
  );
}
