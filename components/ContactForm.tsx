"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    console.log("Contact message", Object.fromEntries(new FormData(event.currentTarget).entries()));
    setSubmitted(true);
    event.currentTarget.reset();
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-md border border-[#E6DDD0] bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold text-[#2E2E2E]">
          Họ và tên
          <input name="name" required className="min-h-11 rounded-md border border-[#D8CBB9] px-3 text-sm font-normal outline-none focus:border-[#8B5A2B]" />
        </label>
        <label className="grid gap-2 text-sm font-semibold text-[#2E2E2E]">
          Email
          <input name="email" type="email" required className="min-h-11 rounded-md border border-[#D8CBB9] px-3 text-sm font-normal outline-none focus:border-[#8B5A2B]" />
        </label>
      </div>
      <label className="mt-4 grid gap-2 text-sm font-semibold text-[#2E2E2E]">
        Nội dung
        <textarea name="message" rows={6} required className="rounded-md border border-[#D8CBB9] px-3 py-3 text-sm font-normal outline-none focus:border-[#8B5A2B]" />
      </label>
      <button type="submit" className="mt-5 min-h-11 rounded-md bg-[#8B5A2B] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4A2C1A]">
        Gửi liên hệ
      </button>
      {submitted ? <p className="mt-4 text-sm font-semibold text-[#6B7A40]">Nội dung đã được ghi nhận.</p> : null}
    </form>
  );
}
