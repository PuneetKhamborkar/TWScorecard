// Server component — provides generateStaticParams for static export
// The actual UI is in ResultsClient.js (use client)

import ResultsPage from './ResultsClient';

const CORE_SLUGS = [
  'rewrite-error-message', 'document-rest-api', 'simplify-jargon',
  'write-quickstart-guide', 'git-log-release-notes', 'write-alt-text',
  'organize-doc-navigation', 'troubleshooting-502-error',
  'explain-ai-feature', 'style-guide-violations'
];

export async function generateStaticParams() {
  return CORE_SLUGS.map(slug => ({ slug }));
}

export default function Page({ params }) {
  return <ResultsPage params={params} />;
}
