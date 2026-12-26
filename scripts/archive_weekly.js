/* Immutable full research snapshots, separate from daily market refreshes. */
"use strict";
const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto');
const {loadJS}=require('../validate-cli.js');
const {validateAssets}=require('../validate.js');
function indexReports(root=path.resolve(__dirname,'..')){
  const dir=path.join(root,'reports');
  const reports=fs.readdirSync(dir).filter(file=>/^\d{4}-W\d{2}\.md$/.test(file)).sort().reverse();
  const snapshots=timelineSnapshots(root);
  const text='/* 由 scripts/archive_weekly.js 从周报及研究快照生成。 */\n' +
    'window.RESEARCH_REPORTS = '+JSON.stringify(reports,null,2)+';\n' +
    'window.RESEARCH_TIMELINE = [\n'+snapshots.map(entry=>'  '+JSON.stringify(entry)).join(',\n')+'\n];\n';
  fs.writeFileSync(path.join(dir,'catalog.js'),text);
  return reports;
}

// 旧快照没有归档单独的质量字段，只采信同周周报表格里逐产品的明确标记。
// 不从当期数据推断其他周，也不把讨论段落中的拆股事件自动当作失真。
function splitWarnings(root, week, assets) {
  const report=path.join(root,'reports',week+'.md');
  if(!fs.existsSync(report)) return [];
  const marked=new Set();
  for(const line of fs.readFileSync(report,'utf8').split(/\r?\n/)) {
    if(!line.startsWith('|')) continue;
    const [,code,,,,percentile]=line.split('|').map(cell=>cell.trim());
    if(/^\d+(?:\.\d+)?%?\s*[（(]拆[分股]失真[）)]$/.test(percentile)) marked.add(code);
  }
  return assets.map(a=>a.c).filter(code=>marked.has(code));
}

function timelineSnapshots(root) {
  const dir=path.join(root,'snapshots','research');
  const weeks=new Map();
  for(const file of fs.readdirSync(dir).sort()) {
    const match=/^(\d{4}-W\d{2})(?:-r([1-9]\d*))?\.json$/.exec(file);
    if(!match) continue;
    const [,week,revision='0']=match;
    if(weeks.has(week)&&weeks.get(week).revision>=Number(revision)) continue;
    weeks.set(week,{file,revision:Number(revision)});
  }
  return [...weeks].sort(([a],[b])=>a.localeCompare(b)).map(([week,{file}])=>{
    const snapshot=JSON.parse(fs.readFileSync(path.join(dir,file),'utf8'));
    if(snapshot.researchAsOf?.slice(0,4)!==week.slice(0,4)||snapshot.week!==week.slice(5)||
        !/^\d{4}-\d{2}-\d{2}$/.test(snapshot.researchAsOf)||!Array.isArray(snapshot.assets)) {
      throw Error('Invalid timeline research snapshot: '+file);
    }
    const warnings=splitWarnings(root,week,snapshot.assets);
    return {week,asOf:snapshot.researchAsOf,file,...(warnings.length ? {splitWarnings:warnings} : {}),
      assets:Object.fromEntries(snapshot.assets.map(asset=>{
      const {cyc,val}=asset.signal;
      if(![cyc,val].every(v=>Number.isFinite(v)&&v>=0&&v<=100)) throw Error('Invalid score: '+file+' '+asset.c);
      return [asset.c,[cyc,val]];
    }))};
  });
}
function archive(root=path.resolve(__dirname,'..'),revision=''){
  if(revision&&!/^r[1-9]\d*$/.test(revision))throw Error('Invalid explicit revision label');
  const A=loadJS(path.join(root,'data.js'),'ASSETS'),r=validateAssets(A);
  if(!r.ok||A.assets.length!==41)throw Error('Cannot archive invalid/incomplete research snapshot');
  if(!/^\d{4}-\d{2}-\d{2}$/.test(A.meta.updated)||!/^W\d{2}$/.test(A.meta.week))throw Error('Missing research date/week');
  const payload={schemaVersion:1,capturedAt:new Date().toISOString(),researchAsOf:A.meta.updated,week:A.meta.week,
    note:'Full 41-asset research snapshot captured from data.js; not proof of independently verified prices or a historical backfill.',
    assets:A.assets,meta:A.meta,portfolio:A.portfolio};
  const text=JSON.stringify(payload,null,2)+'\n',hash=crypto.createHash('sha256').update(text).digest('hex');
  const dir=path.join(root,'snapshots','research');fs.mkdirSync(dir,{recursive:true});
  const file=path.join(dir,A.meta.updated.slice(0,4)+'-'+A.meta.week+(revision?'-'+revision:'')+'.json');
  if(fs.existsSync(file)){
    const saved=JSON.parse(fs.readFileSync(file,'utf8'));
    const research=x=>{const y=structuredClone(x);delete y.capturedAt;for(const k of Object.keys(y.meta))if(k.startsWith('market'))delete y.meta[k];for(const a of y.assets)for(const k of Object.keys(a.signal))if(k.startsWith('price'))delete a.signal[k];return JSON.stringify(y);};
    if(research(saved)!==research(payload))throw Error('Snapshot already exists with different research; preserve it and create a reviewed revision');
    const savedHash=crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex');
    return {file,hash:savedHash,assets:A.assets.length,unchanged:true};
  }
  fs.writeFileSync(file,text,{flag:'wx'});return {file,hash,assets:A.assets.length,unchanged:false};
}
module.exports={archive,indexReports};
if(require.main===module){
  try {
    if(process.argv.includes('--index-only')) {
      indexReports();
    } else {
      const i=process.argv.indexOf('--revision');
      const snapshot=archive(undefined,i<0?'':process.argv[i+1]);
      indexReports();
      console.log(JSON.stringify(snapshot));
    }
  } catch(e) { console.error(e.message);process.exitCode=1; }
}
