import type { Metadata } from "next";
import {
  ArrowUpRight,
  ChevronDown,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Container } from "@/components/ui/Container";
import { JsonLd } from "@/components/JsonLd";
import {
  PRIVACY_POLICY_CONTENT,
  PRIVACY_POLICY_EFFECTIVE_DATE,
  PRIVACY_POLICY_VERSION,
} from "@/lib/content/privacy";
import { SITE, appLink, buildAbsoluteUrl } from "@/lib/site";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo";

const description =
  "Tìm hiểu cách QuizKen thu thập, sử dụng, lưu trữ và bảo vệ dữ liệu khi bạn dùng nền tảng học tập QuizKen.";

export const metadata: Metadata = {
  title: "Chính sách bảo mật | QuizKen",
  description,
  alternates: { canonical: "/privacy" },
  openGraph: {
    type: "website",
    locale: SITE.locale,
    url: buildAbsoluteUrl("/privacy"),
    siteName: SITE.name,
    title: "Chính sách bảo mật | QuizKen",
    description,
    images: [
      {
        url: buildAbsoluteUrl(SITE.defaultOgImage),
        width: 1200,
        height: 630,
        alt: "Chính sách bảo mật QuizKen",
      },
    ],
  },
};

const effectiveDate = PRIVACY_POLICY_EFFECTIVE_DATE.split("-")
  .reverse()
  .join("/");

export default function PrivacyPolicyPage() {
  const breadcrumb = breadcrumbSchema([
    { name: "Trang chủ", path: "/" },
    { name: PRIVACY_POLICY_CONTENT.title, path: "/privacy" },
  ]);
  const pageSchema = webPageSchema(
    PRIVACY_POLICY_CONTENT.title,
    description,
    "/privacy",
  );
  const appPolicyUrl = appLink("/privacy");

  return (
    <div className="bg-background">
      <JsonLd data={[pageSchema, breadcrumb]} />

      <section className="py-12 sm:py-16">
        <Container>
          <header className="rounded-3xl border border-border/70 bg-card/85 p-6 shadow-none backdrop-blur-xl sm:p-10">
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <Badge className="rounded-full bg-primary/10 text-primary">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                {PRIVACY_POLICY_CONTENT.badge}
              </Badge>
            </div>
            <div className="max-w-3xl">
              <h1 className="font-heading text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
                {PRIVACY_POLICY_CONTENT.title}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                {PRIVACY_POLICY_CONTENT.subtitle}
              </p>
            </div>

            <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-border/70 pt-5 text-sm">
              <div>
                <dt className="text-muted-foreground">
                  {PRIVACY_POLICY_CONTENT.effectiveDateLabel}
                </dt>
                <dd className="mt-1 font-semibold text-foreground">
                  {effectiveDate}
                </dd>
              </div>
              <div>
                <dt className="text-muted-foreground">
                  {PRIVACY_POLICY_CONTENT.versionLabel}
                </dt>
                <dd className="mt-1 font-semibold text-foreground">
                  {PRIVACY_POLICY_VERSION}
                </dd>
              </div>
            </dl>
          </header>
        </Container>
      </section>

      <section aria-labelledby="privacy-highlights" className="pb-10 sm:pb-12">
        <Container>
          <h2
            id="privacy-highlights"
            className="mb-4 font-heading text-xl font-bold text-foreground sm:text-2xl"
          >
            {PRIVACY_POLICY_CONTENT.highlightsTitle}
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PRIVACY_POLICY_CONTENT.highlights.map((highlight, index) => (
              <article
                key={highlight.title}
                className="rounded-2xl border border-border/70 bg-card/85 p-5"
              >
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {index + 1}
                </span>
                <h3 className="font-semibold text-foreground">
                  {highlight.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {highlight.description}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <aside className="hidden lg:col-span-3 lg:block lg:sticky lg:top-24 lg:self-start">
              <nav
                aria-label={PRIVACY_POLICY_CONTENT.tocTitle}
                className="rounded-2xl border border-border/70 bg-card/85 p-5"
              >
                <h2 className="mb-4 font-heading font-bold text-foreground">
                  {PRIVACY_POLICY_CONTENT.tocTitle}
                </h2>
                <ol className="space-y-1">
                  {PRIVACY_POLICY_CONTENT.sections.map((section) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="block rounded-lg px-2 py-1.5 text-sm leading-relaxed text-muted-foreground transition-colors hover:bg-foreground/[0.04] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <span className="mr-1.5 text-primary">
                          {section.number}.
                        </span>
                        {section.title}
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </aside>

            <div className="lg:hidden">
              <details className="group rounded-2xl border border-border/70 bg-card/85">
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 font-semibold text-foreground [&::-webkit-details-marker]:hidden">
                  {PRIVACY_POLICY_CONTENT.tocTitle}
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <nav
                  aria-label={PRIVACY_POLICY_CONTENT.tocTitle}
                  className="border-t border-border/70 p-3"
                >
                  <ol className="grid gap-1 sm:grid-cols-2">
                    {PRIVACY_POLICY_CONTENT.sections.map((section) => (
                      <li key={section.id}>
                        <a
                          href={`#${section.id}`}
                          className="block rounded-lg px-2 py-2 text-sm text-muted-foreground hover:bg-foreground/[0.04] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                        >
                          <span className="mr-1.5 text-primary">
                            {section.number}.
                          </span>
                          {section.title}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>
            </div>

            <article className="space-y-5 lg:col-span-9">
              {PRIVACY_POLICY_CONTENT.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  aria-labelledby={`${section.id}-title`}
                  className="scroll-mt-24 rounded-2xl border border-border/70 bg-card/85 p-5 sm:p-7"
                >
                  <h2
                    id={`${section.id}-title`}
                    className="font-heading text-xl font-bold tracking-tight text-foreground sm:text-2xl"
                  >
                    <span className="mr-2 text-primary">
                      {section.number}.
                    </span>
                    {section.title}
                  </h2>
                  <div className="mt-4 space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}

                    {section.id === "sub-processors" && (
                      <div className="overflow-x-auto rounded-xl border border-border/70">
                        <table className="w-full min-w-[720px] border-collapse text-left text-sm">
                          <caption className="caption-top px-4 py-3 text-left text-sm text-muted-foreground">
                            {PRIVACY_POLICY_CONTENT.subProcessorsCaption}
                          </caption>
                          <thead className="bg-foreground/[0.04] text-foreground">
                            <tr>
                              <th scope="col" className="px-4 py-3 font-semibold">
                                Nhà cung cấp
                              </th>
                              <th scope="col" className="px-4 py-3 font-semibold">
                                Khu vực
                              </th>
                              <th scope="col" className="px-4 py-3 font-semibold">
                                Mục đích & dữ liệu
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-border/70">
                            {PRIVACY_POLICY_CONTENT.subProcessors.map(
                              (provider) => (
                                <tr key={provider.name} className="align-top">
                                  <th
                                    scope="row"
                                    className="px-4 py-3 font-semibold text-foreground"
                                  >
                                    {provider.name}
                                  </th>
                                  <td className="px-4 py-3">{provider.region}</td>
                                  <td className="px-4 py-3">
                                    <p className="font-medium text-foreground">
                                      {provider.purpose}
                                    </p>
                                    <p className="mt-1">{provider.data}</p>
                                  </td>
                                </tr>
                              ),
                            )}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {section.bullets.length > 0 && (
                      <ul className="space-y-2 pl-5 marker:text-primary">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="list-disc">
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    )}

                    {section.id === "updates-and-contact" && (
                      <div className="mt-6 flex flex-col gap-3 rounded-xl border border-primary/20 bg-primary/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                          <h3 className="font-semibold text-foreground">
                            {PRIVACY_POLICY_CONTENT.contactCta}
                          </h3>
                          <a
                            href={`mailto:${SITE.email}`}
                            className="mt-1 inline-flex items-center gap-2 font-medium text-primary underline underline-offset-4"
                          >
                            <Mail className="h-4 w-4" aria-hidden="true" />
                            {SITE.email}
                          </a>
                        </div>
                        <a
                          href={appPolicyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                        >
                          Đọc chính sách trên ứng dụng
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      </div>
                    )}
                  </div>
                </section>
              ))}
            </article>
          </div>
        </Container>
      </section>
    </div>
  );
}
