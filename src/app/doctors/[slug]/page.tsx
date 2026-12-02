import Link from "next/link";
import { notFound } from "next/navigation";
import { doctors, getDoctor } from "@/lib/hospital";
import { AppointmentForm } from "@/components/appointment-form";
import { DoctorPortrait } from "@/components/doctor-portrait";
import { pageMeta } from "@/lib/seo";

export function generateStaticParams() {
  return doctors.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) return {};
  return pageMeta(
    doctor.name,
    `${doctor.specialty} at Ruqayya Medical Center, PGECHS Phase 1, Lahore. ${doctor.credentials}.`,
    `/doctors/${slug}`
  );
}

export default async function DoctorPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const doctor = getDoctor(slug);
  if (!doctor) notFound();

  return (
    <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 lg:grid-cols-[1fr_0.9fr]">
      <article>
        <Link href="/doctors" className="text-sm text-primary underline-offset-4 hover:underline">
          All doctors
        </Link>
        <p className="mt-4 text-xs tracking-[0.18em] text-muted-foreground uppercase">
          {doctor.specialty}
        </p>
        <h1 className="mt-2 font-heading text-4xl text-ink sm:text-5xl">
          {doctor.name}
        </h1>
        <p className="mt-2 text-lg">{doctor.honorific}</p>
        {doctor.roleNote ? (
          <p className="mt-1 text-sm font-medium text-primary">{doctor.roleNote}</p>
        ) : null}
        <div className="mt-6 overflow-hidden rounded-3xl ring-1 ring-foreground/10">
          <DoctorPortrait
            doctor={doctor}
            sizes="(max-width: 1024px) 100vw, 28rem"
            className="aspect-[4/5] max-w-sm"
            priority
          />
        </div>
        <dl className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
          <div className="rounded-2xl bg-muted p-4">
            <dt className="text-muted-foreground">Qualifications</dt>
            <dd className="mt-1 font-medium">{doctor.credentials}</dd>
          </div>
          <div className="rounded-2xl bg-muted p-4">
            <dt className="text-muted-foreground">Experience</dt>
            <dd className="mt-1 font-medium">{doctor.experience}</dd>
          </div>
        </dl>
        <div className="mt-6 space-y-4 leading-relaxed text-muted-foreground">
          {(doctor.bioParagraphs ?? [doctor.bio]).map((paragraph) => (
            <p key={paragraph.slice(0, 48)}>{paragraph}</p>
          ))}
        </div>
        {doctor.quote ? (
          <blockquote className="mt-8 border-l-2 border-gold pl-4">
            <p className="font-heading text-xl leading-snug text-ink">
              “{doctor.quote}”
            </p>
            {doctor.philosophy ? null : (
              <p className="mt-2 text-sm text-muted-foreground">Professional philosophy</p>
            )}
          </blockquote>
        ) : null}
        {doctor.practiceNote && !doctor.responsibilities ? (
          <p className="mt-4 leading-relaxed text-muted-foreground">{doctor.practiceNote}</p>
        ) : null}
        {doctor.expertise ? (
          <div className="mt-8">
            <h2 className="font-heading text-2xl text-ink">Areas of expertise</h2>
            <ul className="mt-4 space-y-4">
              {doctor.expertise.map((item) => (
                <li key={item.title}>
                  <p className="font-medium text-ink">{item.title}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {doctor.qualifications ? (
          <div className="mt-8">
            <h2 className="font-heading text-2xl text-ink">Qualifications & professional training</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {doctor.qualifications.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {doctor.publications ? (
          <div className="mt-8">
            <h2 className="font-heading text-2xl text-ink">Selected publications</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
              {doctor.publications.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </div>
        ) : null}
        {doctor.responsibilities ? (
          <div className="mt-8">
            <h2 className="font-heading text-2xl text-ink">Professional experience</h2>
            {doctor.practiceNote ? (
              <p className="mt-4 leading-relaxed text-muted-foreground">{doctor.practiceNote}</p>
            ) : null}
            <ul className="mt-4 space-y-2 text-sm">
              {doctor.responsibilities.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {doctor.philosophy ? (
          <div className="mt-8">
            <h2 className="font-heading text-2xl text-ink">Philosophy of care</h2>
            <p className="mt-4 font-heading text-xl leading-snug text-ink">{doctor.philosophy.lead}</p>
            <ul className="mt-4 space-y-3 text-sm">
              {doctor.philosophy.points.map((point) => (
                <li key={point.title}>
                  <span className="font-medium text-ink">{point.title}:</span>{" "}
                  <span className="text-muted-foreground">{point.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {doctor.clinic ? <p className="mt-4 text-sm">{doctor.clinic}</p> : null}
        {doctor.consultationLocations ? (
          <div className="mt-8">
            <h2 className="font-heading text-2xl text-ink">Consultation locations</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {doctor.consultationLocations.map((place) => (
                <li key={place.where} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                  <span>
                    {place.when ? (
                      <>
                        <span className="font-medium">{place.when}:</span> {place.where}
                      </>
                    ) : (
                      place.where
                    )}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {doctor.profileContacts ? (
          <ul className="mt-4 space-y-2 text-sm">
            {doctor.profileContacts.map((contact) => (
              <li key={contact.label}>
                <span className="font-medium text-ink">{contact.label}:</span>{" "}
                {contact.href ? (
                  <a className="text-primary underline-offset-4 hover:underline" href={contact.href}>
                    {contact.value}
                  </a>
                ) : (
                  contact.value
                )}
              </li>
            ))}
          </ul>
        ) : null}
        {!doctor.expertise && doctor.focus.length > 0 ? (
          <>
            <h2 className="mt-8 font-heading text-2xl text-ink">Clinical focus</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {doctor.focus.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-gold" />
                  {f}
                </li>
              ))}
            </ul>
          </>
        ) : null}
      </article>
      <AppointmentForm presetDoctor={doctor.name} />
    </div>
  );
}
