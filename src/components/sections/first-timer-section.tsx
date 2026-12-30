import { firstTimeChecklist, type ChecklistGroup } from "@/content/first-time-checklist";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSiteSettings } from "@/lib/content";
import { getWhatsAppHref } from "@/lib/cta";
import { Section } from "@/components/layout/section";
import { SectionHeading } from "@/components/layout/section-heading";
import { ButtonLink } from "@/components/ui/button";
import { ContentNeeded } from "@/components/ui/content-needed";
import { ArrowUpRightIcon } from "@/components/ui/icons";
import { ChecklistMemory } from "@/components/sections/checklist-memory";

/**
 * Real checkboxes, so visitors can tick items off while packing — no
 * JavaScript needed. In English, Aluna's original Malay group name sits above
 * the English one; in Bahasa Melayu the Malay name is the title.
 */
function ChecklistGroupBlock({
  group,
  locale,
  showMalayName,
}: {
  group: ChecklistGroup;
  locale: Locale;
  showMalayName: boolean;
}) {
  return (
    <div
      role="group"
      aria-labelledby={`${group.id}-title`}
      className="rounded-(--radius-card) border border-butter-100/20 p-5 md:p-6"
    >
      {showMalayName && (
        <p className="mb-2 label text-butter-100/60" lang="ms">
          {group.title.ms}
        </p>
      )}
      <h3 id={`${group.id}-title`} className="text-h4 italic">
        {group.title[locale]}
      </h3>
      <ul className="mt-3">
        {group.items.map((item, index) => {
          // By position, so saved ticks survive a change of language.
          const id = `${group.id}-${index + 1}`;
          return (
            <li key={id}>
              <label
                htmlFor={id}
                className="flex min-h-11 cursor-pointer items-start gap-3 py-2.5 text-butter-100/85 transition-colors hover:text-butter-100 sm:min-h-10 sm:py-2"
              >
                <input
                  id={id}
                  type="checkbox"
                  className="peer mt-[0.2em] size-[1.125rem] shrink-0 cursor-pointer appearance-none rounded-[0.3rem] border border-butter-100/45 bg-transparent transition-colors checked:border-lime-400 checked:bg-lime-400 checked:bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2016%2016%22%20fill=%22none%22%20stroke=%22%232d371c%22%20stroke-width=%222.2%22%20stroke-linecap=%22square%22%3E%3Cpath%20d=%22m3.5%208.5%203%203%206-7%22/%3E%3C/svg%3E')] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-butter-100"
                />
                <span className="peer-checked:text-butter-100/50 peer-checked:line-through">
                  {item[locale]}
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
export async function FirstTimerSection({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { firstTime } = dict;
  const settings = await getSiteSettings(locale);
  const checklistPost = settings.social?.firstTimeChecklistPost;
  const whatsappHref = getWhatsAppHref(settings, dict.whatsapp.firstTime);

  return (
    <Section id="first-time" tone="dark" aria-labelledby="first-time-title">
      <div className="container-page">
        <SectionHeading
          id="first-time-title"
          tone="dark"
          title={
            <>
              <span className="script">{firstTime.titleScript}</span> {firstTime.titleRest}
            </>
          }
          aside={
            <p>
              {firstTime.introBefore}
              {firstTime.introTerm && <span lang="ms">{firstTime.introTerm}</span>}
              {firstTime.introAfter}
            </p>
          }
        />

        <div className="mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-4 lg:gap-6">
          {firstTimeChecklist.map((group) => (
            <ChecklistGroupBlock
              key={group.id}
              group={group}
              locale={locale}
              showMalayName={firstTime.showMalayGroupNames}
            />
          ))}

          <div className="card-outer bg-butter-100 text-olive-900">
            <div className="card-inner p-5! md:p-6!">
              <p className="label text-olive-800/80">{firstTime.stillUnsure}</p>
              <h3 className="mt-2 text-h4 italic">{firstTime.askTitle}</h3>
              <div className="mt-5 flex flex-col items-start gap-5">
                {whatsappHref && (
                  <ButtonLink href={whatsappHref} locale={locale} variant="link">
                    {firstTime.askWhatsApp} <ArrowUpRightIcon />
                  </ButtonLink>
                )}
                {checklistPost ? (
                  <ButtonLink href={checklistPost} locale={locale} variant="link">
                    {firstTime.threads} <ArrowUpRightIcon />
                  </ButtonLink>
                ) : (
                  <ContentNeeded>
                    Link to the “First-Time Camping Checklist” social post
                  </ContentNeeded>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center md:mt-12">
          <ChecklistMemory scopeId="first-time" label={firstTime.clear} />
        </div>
      </div>
    </Section>
  );
}
