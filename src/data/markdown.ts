import { site } from './home';

/** The Arabic page as Markdown, for agents that ask for it. English is served from llms-full.txt. */
export function arabicMarkdown(): string {
  const s = site('ar');
  const link = (name: string, url?: string) => (url ? `[${name}](${url})` : name);
  const out: string[] = [
    '# ثابت عامر',
    s.t('hero.tagline'),
    s.t('hero.bio'),
    s.ui.facts,
    `## ${s.ui.services}`,
    ...s.services.map((x) => `### ${x.title}\n\n${x.detail}\n\n${x.list.map((l) => `- ${l}`).join('\n')}`),
    `## ${s.t('portfolio.title')}`,
    ...s.projects.map((p) =>
      [`### ${p.title} (${p.year})`, `${p.role}، ${p.client}`, p.text, p.details].filter(Boolean).join('\n\n')
    ),
    `## ${s.t('experience.title')}`,
    s.jobs
      .map((j) => `- ${j.period}: ${j.title}، ${link(j.company, j.url)}${j.summary ? `. ${j.summary}` : ''}`)
      .join('\n'),
    `## ${s.t('nav.credentials')}`,
    [
      ...s.certs.map((c) => `- ${link(c.name, c.url)}، ${c.by}، ${c.year}`),
      ...s.schools.map((e) => `- ${[link(e.name, e.url), e.field, e.by].filter(Boolean).join('، ')}`),
    ].join('\n'),
    `## ${s.t('nav.contact')}`,
    [
      '- hello@thabetamer.com',
      `- [${s.ui.book}](${s.CALENDAR_URL})`,
      ...s.links.map(([name, url]) => `- [${name}](${url})`),
    ].join('\n'),
  ];
  return out.join('\n\n') + '\n';
}
