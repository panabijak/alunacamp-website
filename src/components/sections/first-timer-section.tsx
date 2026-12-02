import { firstTimeChecklist, type ChecklistGroup } from "@/content/first-time-checklist";
import { siteConfig } from "@/config/site";
import { getWhatsAppHref } from "@/lib/cta";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

/** Real checkboxes, so visitors can tick items off while packing — no JavaScript needed. */
function ChecklistGroupBlock({ group }: { group: ChecklistGroup }) {
  return (
    <div
      role="group"
      aria-labelledby={`${group.id}-title`}
      className="border-t border-cream-50/20 pt-5"
    >
      <p className="label text-cream-50/60" lang="ms">
        {group.titleMalay}
      </p>
      <h3 id={`${group.id}-title`} className="mt-2.5 text-h4">
        {group.title}
      </h3>
      <ul className="mt-3">
        {group.items.map((item) => {
          const id = `${group.id}-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <li key={item}>
              <label
                htmlFor={id}
                className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 text-cream-50/85 transition-colors hover:text-cream-50 sm:min-h-10 sm:py-2"
              >
                <input
                  id={id}
                  type="checkbox"
                  className="peer mt-[0.2em] size-[1.125rem] shrink-0 cursor-pointer appearance-none border border-cream-50/45 bg-transparent transition-colors checked:border-ember-400 checked:bg-ember-400 checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22%231e1d1a%22%20stroke-width=%222.2%22%20stroke-linecap=%22square%22%3E%3Cpath%20d=%22m3.5%208.5%203%203%206-7%22/%3E%3C/svg%3E')] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cream-50"
                />
                <span className="peer-checked:text-cream-50/50 peer-checked:line-through">
                  {item}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

/**
 * The page's one dark band: Aluna's first-time camping checklist in full, the
 * groups on a four-column grid with the ways to ask in its last cell.
 */
export function FirstTimerSection() {
  const checklistPost = siteConfig.social.firstTimeChecklistPost;
  const whatsappHref = getWhatsAppHref(
    "Hi Aluna! It's my first time camping. Could you help me plan my trip?",
  );

  return (
    <Section id="first-time" tone="forest" aria-labelledby="first-time-title">
      <div className="container-page">
        <SectionHeading
          index="05"
          label="First trip"
          id="first-time-title"
          title="First-time camping checklist"
          tone="dark"
          aside={
            <p>
              Aluna&apos;s own <span lang="ms">Panduan Newbie</span>. Tick things off as you pack.
              Booking a camp package? Skip the tent, mattress and pillow: they&apos;re provided.
            </p>
          }
        />

        <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-y-16">
          {firstTimeChecklist.map((group) => (
            <ChecklistGroupBlock key={group.id} group={group} />
          ))}

          <div className="border-t border-cream-50/20 pt-5">
            <p className="label text-cream-50/60">Still unsure?</p>
            <h3 className="mt-2.5 text-h4">Ask before you pack</h3>
            <div className="mt-5 flex flex-col items-start gap-5">
              {whatsappHref && (
                <ButtonLink href={whatsappHref} variant="link-light">
                  Ask us on WhatsApp <ArrowUpRightIcon />
                </ButtonLink>
              )}
              {checklistPost ? (
                <ButtonLink href={checklistPost} variant="link-light">
                  See it on Threads <ArrowUpRightIcon />
                </ButtonLink>
              ) : (
                <ContentNeeded tone="dark">
                  Link to the “First-Time Camping Checklist” social post
                </ContentNeeded>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
