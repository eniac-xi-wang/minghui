// SPDX-License-Identifier: MIT
// 将仓库的 Markdown 编排成同目录离线阅读页。需要 Node.js 和 marked。
const fs=require('node:fs'),path=require('node:path'),{marked}=require('marked');
const base=path.resolve(__dirname,'..');
function* docs(dir) {
  for (const e of fs.readdirSync(dir,{withFileTypes:true})){
    if(e.name.startsWith('.')||e.name==='node_modules')continue;
    const p=path.join(dir,e.name);
    if(e.isDirectory())yield* docs(p);
    if(e.isFile()&&e.name.endsWith('.md')&&p!==path.join(base,'README.md'))yield p;
  }
}
for (const p of docs(base)){
  const dir=path.dirname(p);
  const root=(path.relative(dir,base).split(path.sep).join('/')||'.')+'/';
  const src=fs.readFileSync(p,'utf8');
  const title=src.split('\n')[0].replace(/^# /,'').replaceAll('&','&amp;').replaceAll('<','&lt;');
  // 只在审阅过的本地项目资料上运行，保留原有 Markdown 的链接和图表。
  let body=marked.parse(src,{gfm:true}).replace(/href="([^"]*)\.md(#[^"]*)?"/g,(all,u,hash)=>{
    if(u.startsWith('http'))return all;
    if(path.resolve(dir,decodeURIComponent(u)+'.md')===path.join(base,'README.md'))return 'href="'+root+'index.html"';
    return 'href="'+u+'.html'+(hash||'')+'"';
  }).replaceAll('<table>','<div class="wide"><table>').replaceAll('</table>','</table></div>');
  body=body.replaceAll('<img ','<img loading="lazy" ');
  const home='<a href="'+root+'index.html"><img src="'+root+'assets/mark.svg" alt="返回明晦首页"></a>';
  const menu='<div class="textnav">'+home+'<a href="'+root+'index.html#library">创作资料　↗</a><a href="'+path.basename(p)+'" download>MD ↓</a></div>';
  const out='<!doctype html>\n<html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'　·　明晦</title><link rel="icon" href="'+root+'assets/moon.svg"><link rel="stylesheet" href="'+root+'assets/site.css"></head><body><main class="textbody">'+menu+body+'<p><a href="'+root+'index.html">← 返回《明晦》</a>　·　<a href="'+root+'LICENSE.html">许可范围</a></p></main></body></html>\n';
  fs.writeFileSync(p.slice(0,-3)+'.html',out);
}
