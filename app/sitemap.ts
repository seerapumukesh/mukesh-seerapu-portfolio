import type {MetadataRoute} from 'next';
import {posts} from '../content/blog';
export default function sitemap():MetadataRoute.Sitemap{const base='https://mukesh-seerapu-portfolio.vercel.app';return [{url:base},{url:base+'/blog'},...posts.map(p=>({url:base+'/blog/'+p.slug,lastModified:p.date}))]}