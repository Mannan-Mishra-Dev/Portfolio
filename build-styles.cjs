// Generate the local utility stylesheet used by the portfolio.
const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const classes = new Set([...html.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)));
// Classes also applied by the navigation script.
classes.add('opacity-100');
const rules = {
  absolute:'position:absolute',fixed:'position:fixed',relative:'position:relative',
  flex:'display:flex','inline-flex':'display:inline-flex',grid:'display:grid',hidden:'display:none',
  'flex-col':'flex-direction:column','flex-row':'flex-direction:row','flex-wrap':'flex-wrap:wrap',
  'flex-1':'flex:1 1 0%','shrink-0':'flex-shrink:0','items-center':'align-items:center',
  'items-start':'align-items:flex-start','self-start':'align-self:flex-start','self-auto':'align-self:auto',
  'justify-center':'justify-content:center','justify-between':'justify-content:space-between','justify-around':'justify-content:space-around',
  'mx-auto':'margin-left:auto;margin-right:auto','my-auto':'margin-top:auto;margin-bottom:auto',
  'min-w-0':'min-width:0','min-h-screen':'min-height:100vh','w-full':'width:100%','h-full':'height:100%',
  'h-screen':'height:100vh','inset-0':'inset:0','inset-x-0':'left:0;right:0','top-0':'top:0','bottom-0':'bottom:0',
  'border':'border-width:1px','border-b':'border-bottom-width:1px','border-t':'border-top-width:1px','border-l-4':'border-left-width:4px',
  'border-transparent':'border-color:transparent','bg-transparent':'background-color:transparent',
  'fill-current':'fill:currentColor','pointer-events-none':'pointer-events:none',
  'overflow-hidden':'overflow:hidden','overflow-x-hidden':'overflow-x:hidden','break-all':'word-break:break-all',
  truncate:'overflow:hidden;text-overflow:ellipsis;white-space:nowrap',uppercase:'text-transform:uppercase',
  'font-bold':'font-weight:700','font-semibold':'font-weight:600','font-medium':'font-weight:500',
  'leading-tight':'line-height:1.25','leading-relaxed':'line-height:1.625',
  'tracking-tight':'letter-spacing:-0.025em','tracking-wider':'letter-spacing:0.05em','tracking-widest':'letter-spacing:0.1em',
  rounded:'border-radius:0.25rem','rounded-md':'border-radius:0.375rem','rounded-lg':'border-radius:0.5rem',
  'rounded-xl':'border-radius:0.75rem','rounded-2xl':'border-radius:1rem','rounded-full':'border-radius:9999px',
  'shadow-sm':'box-shadow:0 1px 2px rgb(0 0 0 / 0.05)',
  'antialiased':'-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale',
  'transition-all':'transition:all 150ms ease','transition-colors':'transition:color 150ms ease,background-color 150ms ease,border-color 150ms ease',
  'duration-300':'transition-duration:300ms','scroll-mt-24':'scroll-margin-top:6rem',
  'backdrop-blur-md':'-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px)',
  'backdrop-blur-2xl':'-webkit-backdrop-filter:blur(40px);backdrop-filter:blur(40px)',
  'outline-2':'outline:2px solid','outline-offset-2':'outline-offset:2px',
  'brightness-110':'filter:brightness(1.1)','-translate-y-0.5':'transform:translateY(-0.125rem)',
  'scale-[0.98]':'transform:scale(0.98)'
};
const sizes = {'xs':'0.75rem/1rem','sm':'0.875rem/1.25rem','base':'1rem/1.5rem','lg':'1.125rem/1.75rem','xl':'1.25rem/1.75rem','2xl':'1.5rem/2rem','3xl':'1.875rem/2.25rem','4xl':'2.25rem/2.5rem','5xl':'3rem/1'};
const colors = {blue:{400:'#60a5fa',500:'#3b82f6'},cyan:{400:'#22d3ee',500:'#06b6d4'},emerald:{400:'#34d399',500:'#10b981'},amber:{500:'#f59e0b'},indigo:{500:'#6366f1'}};
function value(s) { return s.startsWith('[') && s.endsWith(']') ? s.slice(1,-1).replace(/_/g,' ') : null; }
function declaration(s) {
  if (rules[s]) return rules[s];
  let m;
  if ((m=s.match(/^(p|px|py|pt|pb|gap|w|h)-([\d.]+)$/))) {
    const n=Number(m[2])*0.25+'rem';
    const props={p:['padding'],px:['padding-left','padding-right'],py:['padding-top','padding-bottom'],pt:['padding-top'],pb:['padding-bottom'],gap:['gap'],w:['width'],h:['height']};
    return props[m[1]].map(p=>p+':'+n).join(';');
  }
  if ((m=s.match(/^grid-cols-(\d+)$/))) return 'grid-template-columns:repeat('+m[1]+',minmax(0,1fr))';
  if ((m=s.match(/^col-span-(\d+)$/))) return 'grid-column:span '+m[1]+' / span '+m[1];
  if ((m=s.match(/^max-w-(lg|xl|2xl|5xl|7xl)$/))) return 'max-width:'+({lg:'32rem',xl:'36rem','2xl':'42rem','5xl':'64rem','7xl':'80rem'}[m[1]]);
  if ((m=s.match(/^text-(xs|sm|base|lg|xl|2xl|3xl|4xl|5xl)$/))) { const [a,b]=sizes[m[1]].split('/'); return 'font-size:'+a+';line-height:'+b; }
  if ((m=s.match(/^opacity-(\d+)$/))) return 'opacity:'+Number(m[1])/100;
  if ((m=s.match(/^z-(\d+|\[\d+\])$/))) return 'z-index:'+(value(m[1])||m[1]);
  if (s==='-z-10') return 'z-index:-10';
  if ((m=s.match(/^(text|bg|border-l|border|fill|outline|leading|h|w)-(\[.*\])(\/\d+)?$/))) {
    let prop={text:'color',bg:'background-color','border-l':'border-left-color',border:'border-color',fill:'fill',outline:'outline-color',leading:'line-height',h:'height',w:'width'}[m[1]];
    let v=value(m[2]);
    if(m[1]==='text' && /^\d+(?:\.\d+)?(?:px|rem|em)$/.test(v)) prop='font-size';
    if(m[3] && /^var\(/.test(v)) return prop+':'+v+';'+prop+':color-mix(in srgb,'+v+' '+m[3].slice(1)+'%,transparent)';
    if ((m[1]==='h' || m[1]==='w') && /dvh$/.test(v)) return prop+':'+v.replace('dvh','vh')+';'+prop+':'+v;
    return prop+':'+v;
  }
  if ((m=s.match(/^(text|bg|border-l)-(\w+)-(\d+)(\/\d+)?$/))) {
    const c=colors[m[2]] && colors[m[2]][m[3]];
    if(c) return ({text:'color',bg:'background-color','border-l':'border-left-color'}[m[1]])+':'+c+(m[4]?';background-color:'+c+'1a':'');
  }
  return null;
}
const escapeClass = s => [...s].map(c=>/[a-zA-Z0-9_-]/.test(c)?c:'\\'+c.codePointAt(0).toString(16)+' ').join('');
const buckets=[[],[],[],[]], widths=['','640px','768px','1024px'];
for (const cls of classes) {
  let s=cls, media=0, pseudo='';
  while (/^(sm|md|lg|hover|focus-visible|active|group-hover|selection):/.test(s)) {
    const i=s.indexOf(':'), v=s.slice(0,i); s=s.slice(i+1);
    if(['sm','md','lg'].includes(v)) media={sm:1,md:2,lg:3}[v];
    else pseudo= v==='group-hover' ? 'group' : ':'+v;
  }
  const d=declaration(s); if(!d) continue;
  let selector='.'+escapeClass(cls);
  selector=pseudo==='group'?'.group:hover '+selector:selector+pseudo;
  buckets[media].push(selector+'{'+d+'}');
}
const reset='*,::before,::after{box-sizing:border-box;border-width:0;border-style:solid;border-color:currentColor}html{line-height:1.5;-webkit-text-size-adjust:100%;font-family:system-ui,sans-serif}body{margin:0}h1,h2,h3,h4,p,figure{margin:0}a{color:inherit;text-decoration:inherit}button{font:inherit;color:inherit;background:transparent;cursor:pointer}svg,canvas,iframe{display:block}svg{vertical-align:middle}';
fs.writeFileSync('utilities.css','/* Generated by build-styles.cjs */\n'+reset+'\n'+buckets.map((r,i)=>i?'@media(min-width:'+widths[i]+'){\n'+r.join('\n')+'\n}':r.join('\n')).join('\n')+'\n');
