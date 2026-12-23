import { readContent } from '../../lib/content';

export const dynamic = 'force-static';
export const metadata = { title: 'Notebook', description: 'GTM teardowns and dated learning notes.' };

export default function Page() {
  return <main className="page" id="p-notebook" data-cur="star" dangerouslySetInnerHTML={{ __html: readContent('notebook') }} />;
}
