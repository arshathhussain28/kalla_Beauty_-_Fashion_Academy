import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import {
  CATEGORY_LABELS,
  KALA_TRAINING_STANDARDS,
  getAllCourses,
  getCourseBySlug,
} from "@/data/courses";
import { craftSlot, hasPhotos, type ImageSlotKey } from "@/data/images";
import { siteFaqs } from "@/data/faqs";
import { getTrainerBySlug } from "@/data/trainers";
import { SITE_NAME, buildMetadata, getSiteUrl } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LeadForm } from "@/components/forms/LeadForm";
import { Button } from "@/components/ui/Button";
import { Faq } from "@/components/ui/Faq";
import { ImageSlot } from "@/components/ui/ImageSlot";
import { cn } from "@/lib/utils";
import { CurtainReveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHeading } from "@/components/ui/PageHeading";
import { ThreadRule } from "@/components/ui/ThreadRule";
import { CourseModules } from "@/components/courses/CourseModules";
import { LearningMethod } from "@/components/sections/LearningMethod";
import { courseEnquiryWhatsAppLink } from "@/lib/whatsapp";

function delay(ms: number) {
  return { "--kala-delay": `${ms}ms` } as CSSProperties;
}

export function generateStaticParams() {
  return getAllCourses().map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return {};
  return buildMetadata({
    title: course.name,
    description: course.tagline,
    path: `/courses/${course.slug}`,
  });
}

export default async function CoursePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) notFound();

  const trainer = getTrainerBySlug(course.trainerSlug);
  const categoryLabel = CATEGORY_LABELS[course.category];
  // The same three frames The Work page uses for this craft, so a course page can never show
  // another craft's photographs. The strip appears once all three exist; until then it is left
  // out (no empty boxes) and the FAQ band below takes the ground that keeps the rhythm.
  const workSlots = ([1, 2, 3] as const).map(
    (n): ImageSlotKey => `work-${course.category}-${n}`
  );
  const showWork = hasPhotos(...workSlots);
  // The hero's arch holds the craft photograph. With none registered the hero becomes
  // typographic — the course name, its facts and the enquiry across the full width — rather
  // than a block of copy beside an empty frame. The curriculum is already set out in full
  // under "What You'll Master" below, so nothing is lost.
  const showCraftPhoto = hasPhotos(craftSlot(course.category));
  const durationLabel =
    course.duration.status === "confirmed" && course.duration.value
      ? course.duration.value
      : "Contact us for current duration";
  const feeLabel =
    course.fee.status === "confirmed" && course.fee.value
      ? `₹${course.fee.value.toLocaleString("en-IN")}`
      : "Contact us for current fees";

  return (
    <main className="flex-1">
      {/* Name, description and provider only — no duration, fee or outcome, none of which are
          confirmed (see data/courses.ts). */}
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Course",
          name: course.name,
          description: course.description,
          url: `${getSiteUrl()}/courses/${course.slug}`,
          provider: {
            "@type": "EducationalOrganization",
            name: SITE_NAME,
            url: getSiteUrl(),
          },
        }}
      />
      <div className="bg-wine-deep px-6 py-16 text-cream lg:px-12 lg:py-20">
        <div
          className={cn(
            "mx-auto grid max-w-[1200px] items-center gap-12",
            showCraftPhoto && "lg:grid-cols-[1.25fr_1fr]"
          )}
        >
          <div>
            <PageHeading
              eyebrow={categoryLabel}
              title={course.name}
              tone="cream"
              titleClassName="text-h1"
            >
              <p className="mt-4 max-w-xl text-body text-cream/85">{course.tagline}</p>
            </PageHeading>

            {/* Course snapshot — duration/fee only render when explicitly confirmed;
                see data/courses.ts for why they're pending right now. */}
            <div
              className="kala-rise mt-8 grid max-w-xl grid-cols-2 gap-6 border-t border-cream/15 pt-6 sm:grid-cols-4"
              style={delay(550)}
            >
              <div>
                <p className="text-descriptor uppercase tracking-[0.3em] text-cream/60">
                  Duration
                </p>
                <p className="mt-1 text-small text-cream/90">{durationLabel}</p>
              </div>
              <div>
                <p className="text-descriptor uppercase tracking-[0.3em] text-cream/60">Level</p>
                <p className="mt-1 text-small text-cream/90">{course.level}</p>
              </div>
              <div>
                <p className="text-descriptor uppercase tracking-[0.3em] text-cream/60">Fees</p>
                <p className="mt-1 text-small text-cream/90">{feeLabel}</p>
              </div>
              <div>
                <p className="text-descriptor uppercase tracking-[0.3em] text-cream/60">
                  Certificate
                </p>
                <p className="mt-1 text-small text-cream/90">On Completion</p>
              </div>
            </div>

            <div className="kala-rise" style={delay(750)}>
              <Button
                href={courseEnquiryWhatsAppLink(course.name)}
                target="_blank"
                rel="noopener noreferrer"
                variant="inverse"
                className="mt-8"
              >
                Enquire About This Course
              </Button>
            </div>
          </div>

          {showCraftPhoto && (
            <ImageSlot
              slot={craftSlot(course.category)}
              tone="dark"
              priority
              sizes="(min-width: 1024px) 440px, 100vw"
              className="aspect-[4/5] w-full max-w-md rounded-t-[200px] lg:justify-self-end"
              imageClassName="kala-settle"
            />
          )}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1200px] gap-16 px-6 py-16 lg:grid-cols-[1.6fr_1fr] lg:px-12 lg:py-24">
        <div>
          <p className="max-w-2xl text-body text-ink-muted">{course.description}</p>

          <ThreadRule className="my-12" />

          <section>
            <h2 className="text-h2 font-display font-medium tracking-[0.01em] text-ink">
              What You&apos;ll Master
            </h2>
            <div className="mt-6">
              <CourseModules modules={course.modules} />
            </div>
          </section>

          <section className="mt-12">
            <h2 className="text-h2 font-display font-medium tracking-[0.01em] text-ink">
              Professional Skills
            </h2>
            <ul className="mt-5 grid gap-x-8 gap-y-2 sm:grid-cols-2">
              {KALA_TRAINING_STANDARDS.map((item) => (
                <li key={item} className="text-body text-ink-muted">
                  — {item}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-12">
            <h2 className="text-h2 font-display font-medium tracking-[0.01em] text-ink">
              Where This Can Take You
            </h2>
            <p className="mt-2 text-small text-ink-muted">
              Possible professional directions — not a placement guarantee.
            </p>
            <ul className="mt-5 space-y-2">
              {course.careerDirections.map((path) => (
                <li key={path} className="text-body text-ink-muted">
                  — {path}
                </li>
              ))}
            </ul>
          </section>

          {trainer && (
            <section className="mt-12">
              <h2 className="text-h2 font-display font-medium tracking-[0.01em] text-ink">
                Trainer
              </h2>
              <p className="mt-3 text-body text-ink-muted">
                {trainer.name} — {trainer.role}
              </p>
            </section>
          )}

          {course.faqs.length > 0 && (
            <section className="mt-12">
              <h2 className="text-h2 font-display font-medium tracking-[0.01em] text-ink">
                FAQ
              </h2>
              <div className="mt-5 space-y-4">
                {course.faqs.map((faq) => (
                  <div key={faq.question}>
                    <p className="font-medium text-ink">{faq.question}</p>
                    <p className="mt-1 text-body text-ink-muted">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <aside className="h-fit bg-white p-6 shadow-md">
          <h2 className="text-h3 font-sans font-medium uppercase tracking-[0.06em] text-ink">
            Enquire About This Course
          </h2>
          <LeadForm courseSlug={course.slug} className="mt-6" />
          <Button
            href={courseEnquiryWhatsAppLink(course.name)}
            target="_blank"
            rel="noopener noreferrer"
            variant="secondary"
            className="mt-4 w-full"
          >
            WhatsApp Course Advisor
          </Button>
        </aside>
      </div>

      <LearningMethod tone="white" />

      {showWork && (
        <section className="bg-cream px-6 py-20 lg:px-12 lg:py-28">
          <div className="mx-auto max-w-[1200px]">
            <SectionHeading eyebrow="Student Work" title={`${categoryLabel}, made at KALA.`} />
            <div className="mt-10 grid grid-cols-3 gap-1">
              {/* Square: it has to hold a portrait lead, a square detail and a landscape
                  process shot. */}
              {workSlots.map((slot, index) => (
                <CurtainReveal key={slot} delay={0.15 * index}>
                  <ImageSlot
                    slot={slot}
                    sizes="(min-width: 1024px) 400px, 33vw"
                    className="aspect-square w-full"
                  />
                </CurtainReveal>
              ))}
            </div>
          </div>
        </section>
      )}

      <section
        className={`px-6 py-20 lg:px-12 lg:py-28 ${showWork ? "bg-white" : "bg-cream"}`}
      >
        <div className="mx-auto grid max-w-[1200px] gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Questions"
              title="Before you enquire."
              description="The short answers. A course advisor can take you through the rest."
            />
          </div>
          <Faq items={[...course.faqs, ...siteFaqs]} className="lg:col-span-7 lg:col-start-6" />
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-6 py-12 lg:px-12">
        <Link
          href="/courses"
          className="inline-block py-1.5 text-small font-medium uppercase tracking-[0.18em] text-ink-muted hover:text-wine"
        >
          ← All Courses
        </Link>
      </div>
    </main>
  );
}
