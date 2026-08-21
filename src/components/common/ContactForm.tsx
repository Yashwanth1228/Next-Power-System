"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Send, ShieldCheck, CheckCircle, AlertCircle } from "lucide-react";

export const ContactForm: React.FC = () => {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [division, setDivision] = useState("telecom");
  const [message, setMessage] = useState("");
  const [websiteHp, setWebsiteHp] = useState(""); // Anti-Spam Honeypot

  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/contact/enquire", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          division,
          message,
          website_hp: websiteHp,
        }),
      });

      const result = await res.json();

      if (res.ok && result.success) {
        setSubmitted(true);
        setFullName("");
        setEmail("");
        setPhone("");
        setMessage("");
      } else {
        setErrorMessage(result.message || "We couldn't submit your enquiry right now. Please try again.");
      }
    } catch {
      setErrorMessage("Network error. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="p-6 sm:p-8 bg-white border-slate-200 text-slate-900 shadow-xl">
      <CardHeader className="p-0 mb-6">
        <Badge variant="orange" className="w-fit mb-2">Technical Enquiry</Badge>
        <CardTitle className="text-2xl font-bold text-slate-900">
          Send Us a Requirement Message
        </CardTitle>
        <CardDescription className="text-slate-600">
          Fill out the consultation form below. Our team will review your requirement.
        </CardDescription>
      </CardHeader>

      {submitted ? (
        <div className="p-6 bg-orange-50 border border-orange-200 rounded-xl text-center space-y-3">
          <CheckCircle className="w-10 h-10 text-orange-600 mx-auto" />
          <h3 className="text-lg font-bold text-slate-900">Enquiry Received</h3>
          <p className="text-sm text-slate-600">
            Thank you for reaching out. A representative from Next Power System will get back to you shortly.
          </p>
          <Button onClick={() => setSubmitted(false)} variant="secondary" size="sm">
            Send Another Message
          </Button>
        </div>
      ) : (
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Hidden Anti-Spam Honeypot Field */}
          <input
            type="text"
            name="website_hp"
            value={websiteHp}
            onChange={(e) => setWebsiteHp(e.target.value)}
            style={{ display: "none" }}
            tabIndex={-1}
            autoComplete="off"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-[11px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-[11px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Email Address *
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="phone" className="block text-[11px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Phone Number
              </label>
              <input
                type="tel"
                id="phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
              />
            </div>
            <div>
              <label htmlFor="division" className="block text-[11px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Division of Interest *
              </label>
              <select
                id="division"
                value={division}
                onChange={(e) => setDivision(e.target.value)}
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
              >
                <option value="telecom">Telecom PIU Services</option>
                <option value="ev">EV Scooter Conversion</option>
                <option value="ups">UPS Manufacturing & Sales</option>
                <option value="garments">Tailored Garments</option>
                <option value="general">General Enterprise Inquiry</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="message" className="block text-[11px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
              Requirement Details / Message *
            </label>
            <textarea
              id="message"
              rows={4}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Please describe your requirements..."
              className="w-full p-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
              required
            />
          </div>

          {errorMessage && (
            <div className="p-3 bg-rose-50 border border-rose-200 text-rose-700 text-xs font-semibold rounded-lg flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          <div className="pt-2">
            <Button type="submit" disabled={loading} variant="primary" size="lg" className="w-full">
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Submitting Request...</span>
                </div>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Submit Consultation Request
                </>
              )}
            </Button>
          </div>

          <div className="flex items-center justify-center gap-1.5 text-xs text-slate-500 pt-2 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-orange-600" />
            <span>Your contact details are kept strictly confidential.</span>
          </div>
        </form>
      )}
    </Card>
  );
};
