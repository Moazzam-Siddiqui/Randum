import rss from '@astrojs/rss';
export function GET(context){const posts=Object.values(import.meta.glob('./articles/*.md',{eager:true}));return rss({title:'Randum',description:'Practical technology guides',site:context.site,items:posts.map(p=>({title:p.frontmatter.title,description:p.frontmatter.description,pubDate:new Date(p.frontmatter.date),link:p.url}))});}
