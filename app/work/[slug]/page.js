import { readContent } from '../../../lib/content';

export const dynamic = 'force-static';
export const dynamicParams = false;

const PROJECTS = {
  'icp-finder': ['Case Study ICP Finder', "A live tool that reads competitors' public customer stories and shows who buys, and why."],
  flowcrm: ['FlowCRM', 'A workflow that scores leads in Clay and creates HubSpot follow-up tasks for the best ones.'],
  outbound: ['Rocketlane Outbound', 'A complete outbound system: ICP, buying signals, contacts and a personal email sequence.'],
  lab0: ['Lab0', 'An ICP and scored prospect list for a YC startup that sells AI agents for ERP projects.'],
};

export const generateStaticParams = () => Object.keys(PROJECTS).map((slug) => ({ slug }));

export async function generateMetadata({ params }) {
  const [title, description] = PROJECTS[(await params).slug];
  return { title, description };
}

export default async function Page({ params }) {
  const { slug } = await params;
  return <main className="page" id={`p-${slug}`} data-cur="star" dangerouslySetInnerHTML={{ __html: readContent(slug) }} />;
}
