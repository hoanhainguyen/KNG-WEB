"use client";

import { Send } from "lucide-react";
import { useState } from "react";

const fields = [
  { name: "fullName", label: "Họ và tên", type: "text", required: true },
  { name: "phone", label: "Số điện thoại", type: "tel", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "school", label: "Trường đang học", type: "text", required: false },
  { name: "province", label: "Tỉnh/thành", type: "text", required: false },
  { name: "program", label: "Ngành quan tâm", type: "text", required: false },
];

export function AdmissionForm({ compact = false }: { compact?: boolean }) {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const lead = Object.fromEntries(formData.entries());
    setError("");
    setSubmitted(false);

    try {
      const response = await fetch("/api/admission-leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
      });
      const result = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(result.message || "Không gửi được thông tin tư vấn.");
      }

      setSubmitted(true);
      event.currentTarget.reset();
    } catch (submitError) {
      setError(
        submitError instanceof Error
          ? submitError.message
          : "Không gửi được thông tin tư vấn.",
      );
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-md border border-[#E6DDD0] bg-white p-6 shadow-sm">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.slice(0, compact ? 3 : fields.length).map((field) => (
          <label key={field.name} className="grid gap-2 text-sm font-semibold text-[#2E2E2E]">
            {field.label}
            <input
              name={field.name}
              type={field.type}
              required={field.required}
              className="min-h-11 rounded-md border border-[#D8CBB9] px-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
            />
          </label>
        ))}
      </div>
      {!compact ? (
        <label className="mt-4 grid gap-2 text-sm font-semibold text-[#2E2E2E]">
          Nội dung cần tư vấn
          <textarea
            name="message"
            rows={5}
            className="rounded-md border border-[#D8CBB9] px-3 py-3 text-sm font-normal outline-none transition focus:border-[#8B5A2B] focus:ring-2 focus:ring-[#8B5A2B]/15"
          />
        </label>
      ) : null}
      <button
        type="submit"
        className="mt-5 inline-flex min-h-11 items-center justify-center rounded-md bg-[#8B5A2B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4A2C1A]"
      >
        Gửi đăng ký <Send className="ml-2 h-4 w-4" />
      </button>
      {submitted ? (
        <p className="mt-4 rounded-md bg-[#6B7A40]/12 px-4 py-3 text-sm font-semibold text-[#3E4A20]">
          Thông tin đã được ghi nhận. Dữ liệu sẽ lưu vào Supabase nếu đã cấu hình, nếu chưa sẽ lưu local JSON.
        </p>
      ) : null}
      {error ? (
        <p className="mt-4 rounded-md bg-red-50 px-4 py-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      ) : null}
    </form>
  );
}
