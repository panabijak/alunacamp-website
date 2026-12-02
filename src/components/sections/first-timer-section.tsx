import { firstTimeChecklist, type ChecklistGroup } from "@/content/first-time-checklist";
import { siteConfig } from "@/config/site";
import { getWhatsAppHref } from "@/lib/cta";
import { Section } from "@/components/layout/section";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";

const VISIBLE_GROUPS = 4;

/** Real checkboxes, so visitors can tick items off while packing — no JavaScript needed. */
function ChecklistCard({ group, number }: { group: ChecklistGroup; number: number }) {
  return (
    <div
      role="group"
      aria-labelledby={`${group.id}-title`}
      className="reveal rounded-2xl bg-cream-50/[0.06] p-6 ring-1 ring-cream-50/10"
    >
      <p className="eyebrow text-ember-400">
        <span aria-hidden="true">{String(number).padStart(2, "0")} · </span>
        <span lang="ms">{group.titleMalay}</span>
      </p>
      <h3 id={`${group.id}-title`} className="mt-2 font-serif text-2xl">
        {group.title}
      </h3>
      <ul className="mt-5 space-y-1">
        {group.items.map((item) => {
          const id = `${group.id}-${item.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
          return (
            <li key={item}>
              <label
                htmlFor={id}
                className="group flex cursor-pointer items-start gap-3 rounded-md py-1.5 text-cream-50/85 transition-colors hover:text-cream-50"
              >
                <input
                  id={id}
                  type="checkbox"
                  className="peer mt-0.5 size-[1.125rem] shrink-0 cursor-pointer appearance-none rounded-[5px] border border-cream-50/40 bg-transparent transition-colors checked:border-ember-500 checked:bg-ember-500 checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22%231e1d1a%22%20stroke-width=%222.2%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cpath%20d=%22m3.5%208.5%203%203%206-7%22/%3E%3C/svg%3E')] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ember-400"
                />
                <span className="peer-checked:text-cream-50/45 peer-checked:line-through">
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

export function FirstTimerSection() {
  const checklistPost = siteConfig.social.firstTimeChecklistPost;
  const whatsappHref = getWhatsAppHref(
    "Hi Aluna! It's my first time camping — could you help me plan my trip?",
  );
  const visible = firstTimeChecklist.slice(0, VISIBLE_GROUPS);
  const more = firstTimeChecklist.slice(VISIBLE_GROUPS);

  return (
    <Section id="first-time" tone="forest" aria-labelledby="first-time-title">
      <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="reveal lg:sticky lg:top-[calc(var(--header-height)+2rem)]">
            <p className="mb-4 eyebrow text-ember-400">
              <span lang="ms">Panduan newbie</span> · First-timer&apos;s guide
            </p>
            <h2 id="first-time-title" className="text-h2">
              Planning your <em className="font-light">first</em> camping trip?
            </h2>
            <p className="mt-5 text-lead text-cream-50/75">
              Don&apos;t worry, everyone starts somewhere. Here&apos;s Aluna&apos;s first-time
              camping checklist, so nothing important gets left at home. Tick things off as you
              pack.
            </p>
            <p className="mt-4 rounded-xl bg-cream-50/[0.06] px-4 py-3 text-cream-50/85 ring-1 ring-cream-50/10">
              Booking Basic Camp or Luxe Camp? Your tent, air mattress and air pillow are provided,
              so you can skip those.
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              {checklistPost ? (
                <ButtonLink href={checklistPost} variant="ember">
                  See the checklist on Threads <ArrowUpRightIcon />
                </ButtonLink>
              ) : (
                <ContentNeeded tone="dark">
                  Link to the “First-Time Camping Checklist” social post
                </ContentNeeded>
              )}
              {whatsappHref && (
                <ButtonLink href={whatsappHref} variant="outline-light">
                  Ask us on WhatsApp <ArrowUpRightIcon />
                </ButtonLink>
              )}
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {visible.map((group, i) => (
              <ChecklistCard key={group.id} group={group} number={i + 1} />
            ))}
          </div>

          {more.length > 0 && (
            <details className="group mt-4">
              <summary className="flex cursor-pointer list-none items-center justify-center gap-2 rounded-full border border-cream-50/25 px-6 py-3.5 font-medium transition-colors hover:bg-cream-50/5 [&::-webkit-details-marker]:hidden">
                <span className="group-open:hidden">
                  Show the full checklist ({more.length} more)
                </span>
                <span className="hidden group-open:inline">Show less</span>
              </summary>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                {more.map((group, i) => (
                  <ChecklistCard key={group.id} group={group} number={VISIBLE_GROUPS + i + 1} />
                ))}
              </div>
            </details>
          )}
        </div>
      </div>
    </Section>
  );
}
