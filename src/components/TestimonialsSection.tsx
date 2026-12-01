import { useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data/portfolioData';
import { paginateTestimonials } from '../utils/portfolio';

export function TestimonialsSection() {
  const [pageIndex, setPageIndex] = useState(0);
  const { items, totalPages, safePageIndex } = paginateTestimonials(
    TESTIMONIALS,
    pageIndex,
    2
  );

  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1140px] px-6 md:px-10">
        {/* Editorial header matching the portfolio's rhythm */}
        <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between md:mb-12">
          <div>
            <p className="font-serif-italic text-[17px] text-[#555555]">
              Client &amp; Team Notes
            </p>
            <h2
              id="testimonials-heading"
              className="mt-1.5 text-[28px] font-medium tracking-[-0.03em] text-[#111111] sm:text-[34px]"
            >
              Feedback from Real Collaborations
            </h2>
          </div>

          {totalPages > 1 && (
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <button
                type="button"
                onClick={() => setPageIndex((prev) => prev - 1)}
                aria-label="Previous client testimonials"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] transition-colors hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="min-w-[48px] text-center text-[12px] font-medium text-[#666666] tabular-nums">
                0{safePageIndex + 1} / 0{totalPages}
              </span>
              <button
                type="button"
                onClick={() => setPageIndex((prev) => prev + 1)}
                aria-label="Next client testimonials"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111] transition-colors hover:border-neutral-400 hover:bg-neutral-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#111111] cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* Evenly aligned 2-column testimonial cards */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
          {items.map((item) => (
            <article
              key={item.id}
              className="flex h-full flex-col justify-between rounded-[22px] border border-neutral-200/90 bg-[#FAFAFA] p-7 transition-colors duration-200 hover:border-neutral-300 sm:p-8"
            >
              <div>
                <div className="mb-5 flex items-center justify-between gap-4 border-b border-neutral-200/80 pb-4">
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium tracking-[0.01em] text-[#111111]">
                      {item.project}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#737373]">
                      {item.location} · {item.date}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 bg-white text-[#111111]"
                  >
                    <Quote className="h-3.5 w-3.5" />
                  </span>
                </div>

                <blockquote className="text-[15px] leading-[1.72] text-[#262626]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-7 flex items-center gap-3.5 pt-2">
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: item.avatarBg }}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-black/5 text-[12px] font-semibold tracking-wide text-[#111111]"
                >
                  {item.initials}
                </span>
                <div className="min-w-0">
                  <p className="text-[14px] font-semibold leading-tight text-[#111111]">
                    {item.author}
                  </p>
                  <p className="mt-1 text-[12px] leading-snug text-[#666666]">
                    {item.role},{' '}
                    <span className="font-medium text-[#333333]">
                      {item.company}
                    </span>
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
