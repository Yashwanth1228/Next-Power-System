"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Send, ShieldCheck, CheckCircle } from "lucide-react";

export const ContactForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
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
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="fullName" className="block text-[11px] font-mono font-semibold text-slate-700 uppercase tracking-wider mb-1.5">
                Full Name *
              </label>
              <input
                type="text"
                id="fullName"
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
                className="w-full h-11 px-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
                defaultValue="telecom"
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
              placeholder="Please describe your requirements..."
              className="w-full p-3.5 rounded-lg border border-slate-300 bg-white text-slate-900 text-sm focus-ring"
              required
            />
          </div>

          <div className="pt-2">
            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Send className="w-4 h-4 mr-2" />
              Submit Consultation Request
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
