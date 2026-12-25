import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  type CarouselApi,
} from "@/components/ui/carousel";
import { teamData, type TeamDepartment, type TeamHead } from "@/data/team";

type TeamSectionProps = {
  title: string;
  subtitle: string;
};

function PersonPhoto({ photo, name }: { photo: string; name: string }) {
  return (
    <img
      src={photo}
      alt={name}
      width={224}
      height={224}
      loading="lazy"
      decoding="async"
      className="aspect-square w-full rounded-md object-cover object-center"
    />
  );
}

function HeadProfile({ person }: { person: TeamHead }) {
  return (
    <div className="w-24 md:w-28">
      <PersonPhoto photo={person.photo} name={person.name} />
      <p className="mt-3 font-bold leading-snug">{person.name}</p>
      <p className="mt-1 text-sm leading-snug text-muted-foreground">{person.title}</p>
    </div>
  );
}

function DepartmentMembers({ department }: { department: TeamDepartment }) {
  const [api, setApi] = useState<CarouselApi>();
  const [scrollable, setScrollable] = useState(false);

  useEffect(() => {
    if (!api) return;

    const updateScrollable = () => {
      setScrollable(api.canScrollPrev() || api.canScrollNext());
    };

    updateScrollable();
    api.on("reInit", updateScrollable);
    api.on("select", updateScrollable);

    return () => {
      api.off("reInit", updateScrollable);
      api.off("select", updateScrollable);
    };
  }, [api]);

  return (
    <Carousel
      setApi={setApi}
      opts={{ align: "start", containScroll: "trimSnaps" }}
      aria-label={`${department.name} members`}
      className="min-w-0"
    >
      <CarouselContent>
        {department.members.map((member) => (
          <CarouselItem
            key={member.name}
            className="basis-[68%] min-[420px]:basis-[46%] sm:basis-[36%] md:basis-[42%] lg:basis-[30%] xl:basis-[23%]"
          >
            <article className="h-full">
              <PersonPhoto photo={member.photo} name={member.name} />
              <p className="mt-3 font-bold leading-snug">{member.name}</p>
              <p className="mt-1 text-sm leading-snug text-muted-foreground">{member.school}</p>
            </article>
          </CarouselItem>
        ))}
      </CarouselContent>
      {scrollable && (
        <div className="mt-4 flex justify-end gap-2">
          <CarouselPrevious
            aria-label={`Previous ${department.name} members`}
            className="static size-9 translate-none"
          />
          <CarouselNext
            aria-label={`Next ${department.name} members`}
            className="static size-9 translate-none"
          />
        </div>
      )}
    </Carousel>
  );
}

export function TeamSection({ title, subtitle }: TeamSectionProps) {
  return (
    <section
      id="meet-the-team"
      aria-labelledby="team-heading"
      className="mt-10 border-t border-border pt-8"
    >
      <h2 id="team-heading" className="text-2xl font-bold">
        {title}
      </h2>
      <p className="mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>

      <div lang="en" data-no-translate className="mt-8">
        {teamData.coo.map((person) => (
          <HeadProfile key={person.name} person={person} />
        ))}
      </div>

      <div lang="en" data-no-translate className="mt-10 space-y-10">
        {teamData.departments.map((department, index) => {
          const headingId = `team-department-${index}`;
          return (
            <section
              key={department.name}
              aria-labelledby={headingId}
              className="border-t border-border pt-8"
            >
              <h3 id={headingId} className="mb-5 text-xl font-bold">
                {department.name}
              </h3>
              <div className="grid gap-7 md:grid-cols-[240px_minmax(0,1fr)] md:gap-8">
                <div className="flex flex-wrap items-start gap-4">
                  {department.heads.map((person) => (
                    <HeadProfile key={person.name} person={person} />
                  ))}
                </div>
                <DepartmentMembers department={department} />
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
