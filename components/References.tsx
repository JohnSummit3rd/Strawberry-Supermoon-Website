import React from "react";

export type Reference = {
  author: string;
  year: string;
  title: string;
  site: string;
  sponsor?: string | null;
  url: string;
};

type Props = {
  references: Reference[];
};

export default function References({ references }: Props) {
  return (
    <section
      id="references"
      className="mt-40 border-t border-[#2C2F33] pt-20 max-w-screen-2xl mx-auto pb-20"
    >
      {/* Title */}
      <h2 className="text-4xl text-slate-50 tracking-tight mb-10">
        References
      </h2>

      {/* Accent line (matches your section headers) */}
      <div className="w-40 h-0.5 border-b-4 border-[#E9C349] mb-12" />

      {/* List */}
      <div className="space-y-10">
        {references.map((ref, i) => (
          <div
            key={i}
            className="bg-[#242628] p-6 border-l-4 border-[#FFB870] hover:border-[#E9C349] transition-all duration-300"
          >
            {/* Citation text */}
            <p className="text-slate-300 text-sm leading-relaxed">
              <span className="text-slate-50 font-medium">
                {ref.author}
              </span>{" "}
              ({ref.year}){" "}
              <span className="italic text-slate-200">{ref.title}</span>,{" "}
              {ref.site}
              {ref.sponsor ? `, ${ref.sponsor}` : ""}, accessed 17 April 2026.
            </p>

            {/* URL */}
            <a
              href={ref.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 text-xs mt-3 inline-block hover:text-[#E9C349] transition-colors underline"
            >
              {ref.url}
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}