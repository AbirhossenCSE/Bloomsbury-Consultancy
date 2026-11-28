import { defineMiddleware } from 'astro:middleware';
const legacy = new Set(['about-us','services','faqs','contact','privacy-notice','website-terms']);
export const onRequest = defineMiddleware(async (context, next) => {
 const path = context.url.pathname;
 let target;
 if (path === '/contact-us' || path === '/contact-us/' || path === '/contact-us.html') target = '/contact';
 else if (path === '/index.html' || path === '/index.htm') target = '/';
 else {
  const match = path.match(/^\/(about-us|services|faqs|contact|privacy-notice|website-terms)(?:\.html|\/index\.html|\/)$/);
  if (match && legacy.has(match[1])) target = '/' + match[1];
 }
 if (context.url.hostname.endsWith('.wix-site-host.com')) return new Response(null, {status:301,headers:{Location:'https://www.bloomsburyconsultancy.com'+(target || path)+context.url.search}});
 if (target) return new Response(null, {status:301,headers:{Location:target+context.url.search}});
 return next();
});
