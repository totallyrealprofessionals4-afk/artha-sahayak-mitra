import { Button } from "@/components/ui/button";
import portrait from "@/assets/krishay-kajaria.webp.asset.json";
import { communityEmail, type AboutCopy } from "@/lib/about-content";

export function FounderSection({ copy }: { copy: AboutCopy }) {
  return (
    <section
      id="meet-the-founder"
      aria-labelledby="founder-heading"
      tabIndex={-1}
      className="mt-8 scroll-mt-28 border-t border-border pt-8"
    >
      <h2 id="founder-heading" className="mb-6 text-2xl font-bold">
        {copy.founderTitle}
      </h2>
      <div className="grid items-start gap-9 md:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="min-w-0">
          <img
            src={portrait.url}
            alt="Krishay Kajaria, founder of Artha Sahayak"
            width={314}
            height={526}
            loading="lazy"
            decoding="async"
            className="aspect-[3/4] w-full max-w-[200px] rounded-md object-cover object-top md:max-w-none"
          />
          <p className="mt-5 text-lg font-semibold leading-relaxed">
            {copy.name} — <span className="font-normal">{copy.role}</span>
          </p>
          <p className="mt-3 flex items-start gap-2 text-base text-muted-foreground">
            {copy.location}
          </p>
        </aside>
        <div className="min-w-0 max-w-2xl space-y-7">
          {copy.blocks.map((block, index) => (
            <div key={index}>
              <h3 className="mb-3 text-lg font-bold">{block.heading}</h3>
              <div className="space-y-4">
                {block.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}
          <div>
            <h3 className="mb-4 text-lg font-bold">{copy.helpTitle}</h3>
            <ul className="list-disc space-y-2 pl-5">
              {copy.help.map((point, index) => {
                return <li key={index}>{point}</li>;
              })}
            </ul>
          </div>
        </div>
      </div>
      <div className="mt-10 border-t border-border pt-7 md:ml-[256px]">
        <p className="">{copy.signoff}</p>
        <p className="mt-2 text-lg font-semibold">{copy.signature}</p>
        <Button
          asChild
          className="mt-6 h-auto max-w-full whitespace-normal px-5 py-3 text-base leading-relaxed"
        >
          <a href={`mailto:${communityEmail}`}>{copy.invite}</a>
        </Button>
      </div>
    </section>
  );
}
