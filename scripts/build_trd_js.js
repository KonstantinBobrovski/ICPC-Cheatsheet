#!/usr/bin/env node
// build_trd_js.js
// Combine topic_*.md into a two-column HTML and render a PDF via Puppeteer.

const fs = require('fs');
const path = require('path');
const { marked } = require('marked');
const hljs = require('highlight.js');
const puppeteer = require('puppeteer');

const ROOT = path.resolve(__dirname);
const MD_DIR = path.resolve(ROOT, '..', 'md');
const DIST_DIR = path.resolve(ROOT, 'dist');
// Customizeable identifiers printed on every page (can be overridden via env vars)
const UNIVERSITY = process.env.TDR_UNIVERSITY || 'Plovdiv University';
const TEAM = process.env.TDR_TEAM || 'Bratva.exe';

function collectFiles(){
  const pref = ['00_TOC.md','topic_useful_math.md','topic_output_precision.md'];
  // Read all markdown files in the MD_DIR, but ensure preferred files (like 00_TOC.md)
  // are included even though they don't match the topic_*.md pattern.
  const all = fs.readdirSync(MD_DIR).filter(f => /\.md$/.test(f));
  const ordered = [];
  // Push preferred files in the given order if they exist
  for(const p of pref) if(all.includes(p)) ordered.push(p);
  // Then add topic_*.md files (sorted) that aren't already included
  const topics = all.filter(f => /^topic_.*\.md$/.test(f)).sort();
  for(const t of topics) if(!ordered.includes(t)) ordered.push(t);
  // Map to absolute paths
  return ordered.map(n => path.join(MD_DIR,n));
}

function mdToHtml(mdPaths){
  marked.setOptions({
    highlight: function(code, lang){
      try{ return hljs.highlight(code, {language: lang||'plaintext'}).value; }catch(e){ return hljs.highlightAuto(code).value; }
    }
  });

  const tocChunks = [];
  const contentChunks = [];

  // page styles: TOC rendered full-width and forces a page break; content uses two-column flow
  const head = `<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>TDR — Contest Cheatsheet</title>
<style>
body{font-family: -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif; color:#111; font-size:11.5pt; margin:0; padding:0;}
/* Make the TOC page compact so it doesn't consume excessive vertical space */
.toc{max-width:1200px; margin:6mm auto 0; padding:4mm 8mm; page-break-after:always;}
.toc h1{font-size:16pt; margin:0 0 3mm 0}
.toc p{font-size:11pt; margin-bottom:2mm}
.toc ul{margin:0 0 0 1rem; padding:0}
.toc li{margin:1mm 0}
.container{column-count:2; column-gap:1.5rem; max-width:1200px; margin:0 auto; padding:0 8mm;}
h1,h2,h3{break-inside:avoid; margin-bottom:0.3rem}
h1{font-size:12pt}
h2{font-size:11pt}
h3{font-size:10.5pt}
pre{background:#f6f8fa; padding:0.4rem; border-radius:3px; overflow:auto; font-size:8.75pt; margin:0.3rem 0}
code{font-family: monospace; font-size:9pt}
p{margin:0.2rem 0}
ul,ol{margin:0.2rem 0 0.2rem 1rem; padding:0}
li{margin:0.1rem 0}
.topic-title{font-size:11pt; font-weight:600; margin:0.3rem 0 0.1rem 0;}
.meta{font-size:8pt; color:#666; margin:0.1rem 0}
.section{break-inside:avoid-column; margin-bottom:0.4rem}
</style>
</head><body>`;

  for(const p of mdPaths){
    const base = path.basename(p);
    const fname = path.basename(p, '.md');
    const name = fname.replace(/^topic_/, '').replace(/_/g,' ');
    const md = fs.readFileSync(p,'utf8');
    const html = marked(md);
    if(base === '00_TOC.md'){
      tocChunks.push(`<div class="toc">${html}</div>`);
    } else {
      // add an id based on filename so we can map sections -> PDF pages later
      const id = `topic_${fname.replace(/[^a-zA-Z0-9\-]/g,'_')}`;
      contentChunks.push(`<div class="section" id="${id}"><div class="topic-title"><strong>${name.toUpperCase()}</strong></div>${html}</div>`);
    }
  }

  const body = [head, ...tocChunks, `<div class="container">`, ...contentChunks, `</div>`, `</body></html>`];
  return body.join('\n');
}

async function build(output='TDR_two_column_js.pdf', noRun=false){
  const files = collectFiles();
  if(files.length===0){ console.error('No topic_*.md files found'); process.exit(1); }
  const html = mdToHtml(files);
  if(!fs.existsSync(DIST_DIR)) fs.mkdirSync(DIST_DIR, { recursive: true });
  const outHtml = path.join(DIST_DIR,'combined_js.html');
  fs.writeFileSync(outHtml, html, 'utf8');
  console.log('Wrote', outHtml);
  if(noRun){
    console.log('Run locally: open', outHtml, 'or use --no-run=false to render PDF');
    return;
  }

  console.log('Launching headless Chromium (this may download Chromium on first run via puppeteer)');
  const browser = await puppeteer.launch({args:['--no-sandbox','--disable-setuid-sandbox']});
  const page = await browser.newPage();
  await page.setContent(html, { waitUntil: 'networkidle0' });
  // give highlight styles minimal CSS injection
  await page.addStyleTag({content: 'pre{white-space:pre-wrap}'});

  // Compute approximate page numbers for each section by measuring DOM positions.
  // Uses same page size (A4) and margins as used for PDF output below.
  let pagesMap = [];
  try{
    const topMarginMm = 18; const bottomMarginMm = 12; const pageHeightMm = 297;
    const pxPerMm = 96/25.4; // assume 96 DPI for layout -> px per mm
    const contentHeightPx = (pageHeightMm - topMarginMm - bottomMarginMm) * pxPerMm;
    pagesMap = await page.evaluate((contentHeightPx)=>{
      const secs = Array.from(document.querySelectorAll('.section'));
      return secs.map(s => ({ id: s.id, top: s.getBoundingClientRect().top + window.scrollY }))
        .map(x => ({ id: x.id, page: Math.floor(x.top / contentHeightPx) + 1 }));
    }, contentHeightPx);
  }catch(e){ console.warn('Page mapping failed', e); }

  // persist mapping for inspection
  try{ fs.writeFileSync(path.join(DIST_DIR,'pages_map.json'), JSON.stringify(pagesMap,null,2),'utf8'); }catch(e){/*ignore*/}

  // Prepare optional logo (env TDR_LOGO or file `logo.png`) and create header/footer template
  const logoPathEnv = process.env.TDR_LOGO || '';
  let logoDataUri = '';
  try{
    let logoPath = '';
    if(logoPathEnv){
      logoPath = path.isAbsolute(logoPathEnv) ? logoPathEnv : path.join(ROOT, logoPathEnv);
    } else {
      const p1 = path.join(MD_DIR, 'logo.png');
      const p2 = path.join(MD_DIR, 'logo.jpg');
      if(fs.existsSync(p1)) logoPath = p1; else if(fs.existsSync(p2)) logoPath = p2;
    }
    if(logoPath && fs.existsSync(logoPath)){
      const ext = path.extname(logoPath).toLowerCase();
      const mime = ext === '.jpg' || ext === '.jpeg' ? 'image/jpeg' : 'image/png';
      const data = fs.readFileSync(logoPath);
      logoDataUri = `data:${mime};base64,${data.toString('base64')}`;
    }
  }catch(e){ /* ignore logo errors */ }

  // make logo larger for visibility
  const logoHtml = logoDataUri ? `<img src="${logoDataUri}" style="height:32px; vertical-align:middle; margin-right:10px;">` : '';

  // Header/footer template: align header content with page body by centering a fixed-width container
  // and applying the same horizontal padding used by the body layout.
  const headerTemplate = `
    <div style="width:100%; font-size:10px; color:#444; font-family: Arial, sans-serif;">
      <div style="max-width:1200px; margin:0 auto; padding:0 8mm; display:flex; align-items:center; justify-content:space-between;">
        <div style="display:flex; align-items:center;">
          ${logoHtml}<div style="line-height:1; font-size:11px;">${UNIVERSITY}<br/><span style="font-size:10px; color:#666;">${TEAM}</span></div>
        </div>
        <div style="font-size:10px; color:#444;">Page <span class="pageNumber"></span> / <span class="totalPages"></span></div>
      </div>
    </div>`;

  await page.pdf({
    path: path.join(DIST_DIR, output),
    format: 'A4',
    printBackground: true,
    margin: {top:'14mm', right:'8mm', bottom:'10mm', left:'8mm'},
    displayHeaderFooter: true,
    headerTemplate: headerTemplate,
    footerTemplate: '<div></div>',
    preferCSSPageSize: true
  });
  await browser.close();
  console.log('PDF written to', output);

  // Update TOC markdown with page numbers for entries that include filenames
  try{
    const tocPath = path.join(MD_DIR,'00_TOC.md');
    if(fs.existsSync(tocPath) && pagesMap && pagesMap.length){
      let toc = fs.readFileSync(tocPath,'utf8');
      for(const m of pagesMap){
        const fname = m.id.replace(/^topic_/,'') + '.md';
        // find line containing the filename in parentheses and append page number if not present
        const re = new RegExp("(.*\\("+fname.replace(/[-\\\/\^$*+?.()|[\]{}]/g,'\\$&')+"\\).*)","i");
        if(re.test(toc)){
          toc = toc.replace(re, (full, g1)=>{
            // avoid duplicate page markers
            if(/p\\d+/.test(full)) return full;
            return full + ` — p${m.page}`;
          });
        }
      }
      fs.writeFileSync(tocPath, toc, 'utf8');
      console.log('Updated 00_TOC.md with page numbers');
    }
  }catch(e){ console.warn('Failed to update TOC', e); }
}

// CLI
const argv = process.argv.slice(2);
const noRun = argv.includes('--no-run');
const outIdx = argv.findIndex(a=> a==='-o' || a==='--output');
let outName = 'TDR_two_column_js.pdf';
if(outIdx!==-1 && argv[outIdx+1]) outName = argv[outIdx+1];

build(outName, noRun).catch(err=>{ console.error(err); process.exit(1); });
