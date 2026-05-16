"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const services = [
  { id: "routine", label: "routine hygiene", duration: "60 MINUTES", popular: false },
  { id: "whitening", label: "laser whitening", duration: "90 MINUTES", popular: true },
  { id: "restoration", label: "structural restoration", duration: "120 MINUTES", popular: false },
  { id: "cosmetic", label: "cosmetic analysis", duration: "CONSULTATION", popular: false },
  { id: "veneers", label: "aesthetic veneers", duration: "90 MINUTES", popular: false },
  { id: "implants", label: "3d implantology", duration: "120 MINUTES", popular: false },
];

const doctors = [
  {
    id: "bhatia",
    name: "dr. ananya bhatia",
    title: "CHIEF AESTHETICS OFFICER",
    exp: "12Y EXP",
    tags: ["IMPLANTS", "COSMETICS"],
    img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=200&q=80",
  },
  {
    id: "vance",
    name: "dr. marcus vance",
    title: "ORTHODONTIC SPECIALIST",
    exp: "8Y EXP",
    tags: ["ALIGNERS", "BIOMECHANICS"],
    img: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=200&q=80",
  },
  {
    id: "mehta",
    name: "dr. priya mehta",
    title: "IMPLANTOLOGY DIRECTOR",
    exp: "10Y EXP",
    tags: ["3D IMAGING", "SURGERY"],
    img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=200&q=80",
  },
];

const timeSlots = ["09:00 AM", "10:30 AM", "11:00 AM", "01:30 PM", "03:00 PM", "04:30 PM"];

function generateCalendar(year: number, month: number) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const adjustedFirst = (firstDay + 6) % 7; // Monday start
  return { firstDay: adjustedFirst, daysInMonth };
}

const MONTHS = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December",
];
const DAYS = ["M","T","W","T","F","S","S"];

export default function BookPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<string | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [calYear, setCalYear] = useState(2024);
  const [calMonth, setCalMonth] = useState(9); // October
  const [selectedDay, setSelectedDay] = useState<number | null>(2);
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [submitted, setSubmitted] = useState(false);

  const { firstDay, daysInMonth } = generateCalendar(calYear, calMonth);

  const prevMonth = () => {
    if (calMonth === 0) { setCalMonth(11); setCalYear(y => y - 1); }
    else setCalMonth(m => m - 1);
    setSelectedDay(null);
  };
  const nextMonth = () => {
    if (calMonth === 11) { setCalMonth(0); setCalYear(y => y + 1); }
    else setCalMonth(m => m + 1);
    setSelectedDay(null);
  };

  const handleConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email) return;
    setSubmitted(true);
  };

  const StepIndicator = () => (
    <div className="flex flex-col gap-4">
      <p className="text-[10px] tracking-[0.2em] text-[#8a8a8a] mb-2">SCHEDULER</p>
      {[
        { num: 1, label: "service" },
        { num: 2, label: "clinician" },
        { num: 3, label: "schedule" },
      ].map((s) => (
        <div key={s.num} className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all duration-200 ${
              step > s.num
                ? "bg-black text-white"
                : step === s.num
                ? "bg-black text-white"
                : "border border-[#ccc] text-[#aaa]"
            }`}
          >
            {step > s.num ? "✓" : s.num}
          </div>
          <span
            className={`text-sm transition-colors duration-200 ${
              step === s.num ? "text-black font-medium" : "text-[#aaa]"
            }`}
          >
            {s.label}
          </span>
        </div>
      ))}
    </div>
  );

  if (submitted) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen flex items-center justify-center px-8 py-32">
          <div className="text-center max-w-md">
            <div className="w-16 h-16 rounded-full bg-[#c8b8e8] flex items-center justify-center mx-auto mb-6 text-2xl">
              ✓
            </div>
            <h1 className="text-3xl font-light mb-4">appointment confirmed</h1>
            <p className="text-[#555] text-sm leading-relaxed mb-2">
              Thank you, {form.name}. We've received your booking.
            </p>
            <p className="text-[#555] text-sm leading-relaxed mb-8">
              A confirmation has been sent to <strong>{form.email}</strong>.
            </p>
            <div className="bg-[#f5f5f5] rounded-2xl p-6 text-left text-sm space-y-3 mb-8">
              <div className="flex justify-between">
                <span className="text-[#8a8a8a]">service</span>
                <span className="capitalize">{selectedService?.replace(/-/g, " ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a8a8a]">specialist</span>
                <span>{doctors.find(d => d.id === selectedDoctor)?.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a8a8a]">date</span>
                <span>{selectedDay} {MONTHS[calMonth]} {calYear}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#8a8a8a]">time</span>
                <span>{selectedSlot}</span>
              </div>
            </div>
            <Link
              href="/"
              className="px-8 py-3 bg-black text-white text-sm rounded-full hover:bg-[#1a1a1a] transition-colors"
            >
              back to home
            </Link>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16 px-8 md:px-16">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr] gap-12 min-h-[600px]">
            {/* Left: step indicator */}
            <div className="pt-4">
              <StepIndicator />
            </div>

            {/* Right: step content */}
            <div>
              {/* Step 1 */}
              {step === 1 && (
                <div>
                  <h1 className="text-[clamp(1.8rem,3vw,2.5rem)] font-light mb-10">
                    select your care path
                  </h1>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                    {services.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setSelectedService(s.id)}
                        className={`text-left p-6 rounded-2xl border transition-all duration-200 ${
                          selectedService === s.id
                            ? "bg-black text-white border-black"
                            : "bg-white border-[#e5e5e5] hover:border-[#aaa]"
                        }`}
                      >
                        <p
                          className={`text-[10px] tracking-[0.15em] mb-2 ${
                            selectedService === s.id ? "text-white/60" : "text-[#8a8a8a]"
                          }`}
                        >
                          {s.duration}
                        </p>
                        <p className="text-base font-light">{s.label}</p>
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={() => selectedService && setStep(2)}
                    disabled={!selectedService}
                    className="mt-8 px-8 py-3.5 bg-black text-white text-sm rounded-full disabled:opacity-40 hover:bg-[#1a1a1a] transition-all duration-200"
                  >
                    continue to clinician
                  </button>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div>
                  <h1 className="text-[clamp(1.8rem,3vw,2.5rem)] font-light mb-10">
                    choose your specialist
                  </h1>
                  <div className="flex flex-col gap-4 max-w-2xl">
                    {doctors.map((doc) => (
                      <button
                        key={doc.id}
                        onClick={() => setSelectedDoctor(doc.id)}
                        className={`text-left p-5 rounded-2xl border flex items-center gap-5 transition-all duration-200 ${
                          selectedDoctor === doc.id
                            ? "bg-black text-white border-black"
                            : "bg-white border-[#e5e5e5] hover:border-[#aaa]"
                        }`}
                      >
                        <img
                          src={doc.img}
                          alt={doc.name}
                          className="w-14 h-14 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <p className="text-base font-light">{doc.name}</p>
                          <p
                            className={`text-[10px] tracking-[0.1em] mt-0.5 ${
                              selectedDoctor === doc.id ? "text-white/60" : "text-[#8a8a8a]"
                            }`}
                          >
                            {doc.title} — {doc.exp}
                          </p>
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {doc.tags.map((tag) => (
                              <span
                                key={tag}
                                className={`text-[9px] tracking-[0.1em] px-2.5 py-0.5 rounded-full border ${
                                  selectedDoctor === doc.id
                                    ? "border-white/30 text-white/70"
                                    : "border-[#ddd] text-[#888]"
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="mt-8 flex gap-4">
                    <button
                      onClick={() => setStep(1)}
                      className="px-6 py-3.5 border border-[#ccc] text-sm rounded-full hover:border-black transition-colors"
                    >
                      back
                    </button>
                    <button
                      onClick={() => selectedDoctor && setStep(3)}
                      disabled={!selectedDoctor}
                      className="px-8 py-3.5 bg-black text-white text-sm rounded-full disabled:opacity-40 hover:bg-[#1a1a1a] transition-all duration-200"
                    >
                      continue to schedule
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <div>
                  <h1 className="text-[clamp(1.8rem,3vw,2.5rem)] font-light mb-10">
                    appointment slot
                  </h1>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-3xl">
                    {/* Calendar */}
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <p className="text-sm font-light">
                          {MONTHS[calMonth]} {calYear}
                        </p>
                        <div className="flex gap-2">
                          <button
                            onClick={prevMonth}
                            className="w-7 h-7 flex items-center justify-center rounded-full border border-[#e5e5e5] hover:border-black text-sm transition-colors"
                          >
                            ‹
                          </button>
                          <button
                            onClick={nextMonth}
                            className="w-7 h-7 flex items-center justify-center rounded-full border border-[#e5e5e5] hover:border-black text-sm transition-colors"
                          >
                            ›
                          </button>
                        </div>
                      </div>

                      {/* Day labels */}
                      <div className="grid grid-cols-7 mb-2">
                        {DAYS.map((d, i) => (
                          <div
                            key={`${d}-${i}`}
                            className="text-center text-[11px] text-[#aaa] py-1"
                          >
                            {d}
                          </div>
                        ))}
                      </div>

                      {/* Calendar grid */}
                      <div className="grid grid-cols-7 gap-0.5">
                        {Array.from({ length: firstDay }).map((_, i) => (
                          <div key={`empty-${i}`} />
                        ))}
                        {Array.from({ length: daysInMonth }, (_, i) => i + 1).map((day) => (
                          <button
                            key={day}
                            onClick={() => setSelectedDay(day)}
                            className={`aspect-square flex items-center justify-center rounded-full text-xs transition-all duration-150 ${
                              selectedDay === day
                                ? "bg-black text-white"
                                : "hover:bg-[#f0f0f0] text-[#333]"
                            }`}
                          >
                            {day}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Time slots + form */}
                    <div>
                      <p className="text-[10px] tracking-[0.15em] text-[#8a8a8a] mb-4">
                        AVAILABLE SLOTS
                      </p>
                      <div className="grid grid-cols-2 gap-2 mb-8">
                        {timeSlots.map((slot) => (
                          <button
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`py-2.5 rounded-full text-xs border transition-all duration-150 ${
                              selectedSlot === slot
                                ? "bg-[#c8b8e8] border-[#c8b8e8] text-black"
                                : "border-[#e5e5e5] hover:border-[#aaa] text-[#333]"
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>

                      <form onSubmit={handleConfirm} className="space-y-3">
                        <input
                          type="text"
                          placeholder="Full Name"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          required
                          className="w-full border-b border-[#e5e5e5] focus:border-black outline-none py-3 text-sm bg-transparent placeholder:text-[#aaa] transition-colors"
                        />
                        <input
                          type="email"
                          placeholder="Email Address"
                          value={form.email}
                          onChange={(e) => setForm({ ...form, email: e.target.value })}
                          required
                          className="w-full border-b border-[#e5e5e5] focus:border-black outline-none py-3 text-sm bg-transparent placeholder:text-[#aaa] transition-colors"
                        />
                        <input
                          type="tel"
                          placeholder="Phone Number"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full border-b border-[#e5e5e5] focus:border-black outline-none py-3 text-sm bg-transparent placeholder:text-[#aaa] transition-colors"
                        />
                        <button
                          type="submit"
                          disabled={!selectedDay || !selectedSlot}
                          className="w-full mt-4 py-4 bg-black text-white text-sm rounded-full disabled:opacity-40 hover:bg-[#1a1a1a] transition-all duration-200"
                        >
                          confirm reservation
                        </button>
                      </form>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      onClick={() => setStep(2)}
                      className="px-6 py-3.5 border border-[#ccc] text-sm rounded-full hover:border-black transition-colors"
                    >
                      back
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
