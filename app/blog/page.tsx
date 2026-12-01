import type {Metadata} from 'next';
import BlogIndex from '../../components/blog/BlogIndex';
import JournalShell from '../../components/blog/JournalShell';
export const metadata:Metadata={title:'Engineering Journal | Mukesh Seerapu',description:'Technical articles on data engineering, cloud architecture, production reliability and AI.',alternates:{canonical:'https://mukesh-seerapu-portfolio.vercel.app/blog'}};
export default function BlogPage(){return <JournalShell><main className="journal-standalone"><BlogIndex/></main></JournalShell>}