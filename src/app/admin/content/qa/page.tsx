"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DeprecatedQAPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace("/admin/content/faq");
  }, [router]);

  return (
    <div className="p-8 text-center text-xs font-mono text-slate-500">
      Redirecting to Questions & Answers CMS...
    </div>
  );
}
