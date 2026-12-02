import Link from "next/link";
import type { Doctor } from "@/lib/hospital";
import { DoctorPortrait } from "@/components/doctor-portrait";
import { cn } from "@/lib/utils";

export function DoctorCard({
  doctor,
  featured = false,
  titleAs: Title = "h3",
}: {
  doctor: Doctor;
  featured?: boolean;
  titleAs?: "h2" | "h3";
}) {
  return (
    <Link
      href={`/doctors/${doctor.slug}`}
      className={cn(
        "group rounded-3xl bg-card ring-1 ring-foreground/10 transition duration-300 hover:-translate-y-0.5 hover:ring-primary/40",
        featured || doctor.showFullCard
          ? "grid gap-5 overflow-hidden p-5 sm:grid-cols-[14rem_minmax(0,1fr)] sm:items-start sm:p-6 lg:col-span-2"
          : "p-5"
      )}
    >
      <DoctorPortrait
        doctor={doctor}
        sizes={
          featured
            ? "(max-width: 640px) 100vw, 224px"
            : "(max-width: 768px) 100vw, 33vw"
        }
        className={cn(
          "rounded-2xl",
          featured || doctor.showFullCard ? "aspect-[4/5] w-full self-start" : "mb-4 aspect-[4/5]"
        )}
        priority={featured}
      />
      <div className="flex min-w-0 flex-col justify-start">
        {doctor.showFullCard ? null : (
          <p className="text-xs tracking-[0.16em] text-muted-foreground uppercase">
            {doctor.specialty}
          </p>
        )}
        <Title
          className={cn(
            "font-heading text-ink",
            doctor.showFullCard ? "text-3xl sm:text-4xl" : "mt-2",
            !doctor.showFullCard && (featured ? "text-3xl sm:text-4xl" : "text-2xl")
          )}
        >
          {doctor.name}
        </Title>
        {doctor.showFullCard ? (
          <p className="mt-2 text-base text-foreground/90">{doctor.honorific}</p>
        ) : (
          <p className="mt-1 text-sm text-muted-foreground">{doctor.credentials}</p>
        )}
        {doctor.roleNote ? (
          <p className="mt-1 text-sm font-medium text-primary">{doctor.roleNote}</p>
        ) : null}
        {doctor.showFullCard && doctor.bioParagraphs ? (
          <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/80">
            {doctor.bioParagraphs.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            {doctor.consultationLocations ? (
              <div>
                <p className="font-medium text-ink">Consultation Locations:</p>
                <ul className="mt-1 space-y-1">
                  {doctor.consultationLocations.map((place) => (
                    <li key={place.where}>
                      • {place.when ? `${place.when}: ${place.where}` : place.where}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        ) : (
          <p
            className={cn(
              "mt-3 text-sm leading-relaxed text-foreground/80",
              featured ? "" : "line-clamp-4"
            )}
          >
            {doctor.bio}
          </p>
        )}
        <p className="mt-4 text-sm font-medium text-primary transition group-hover:underline">
          Profile & booking
        </p>
      </div>
    </Link>
  );
}
