/* Đổi tệp ISO 2709 (.mrc, mã UTF-8) thành data/catalog.js.
   Dùng: node tools/nhap-marc.mjs xuat.mrc [data/catalog.js] */
import {readFileSync,writeFileSync,realpathSync} from 'node:fs';
import {fileURLToPath} from 'node:url';

const FT=0x1e,RT=0x1d,dec=new TextDecoder('utf-8',{fatal:true});
export function* docMarc(buf){let p=0;
  while(p<buf.length){while(p<buf.length&&(buf[p]===10||buf[p]===13||buf[p]===0))p++;if(p>=buf.length)return;
    const len=+buf.subarray(p,p+5).toString('latin1'),base=+buf.subarray(p+12,p+17).toString('latin1');
    if(!(len>24)||!(base>24)||p+len>buf.length||buf[p+len-1]!==RT)throw new Error(`Biểu ghi hỏng ở byte ${p}`);
    const r=buf.subarray(p,p+len),f=[];
    for(let d=24;r[d]!==FT&&d<base;d+=12){const e=r.subarray(d,d+12).toString('latin1'),tag=e.slice(0,3),s=base+ +e.slice(7,12);
      let v;try{v=dec.decode(r.subarray(s,s+ +e.slice(3,7)-1))}catch{throw new Error(`Trường ${tag} ở byte ${p} không phải UTF-8. Xuất lại với bảng mã UTF-8.`)}
      v=v.normalize('NFC');
      f.push(tag<'010'?{tag,v}:{tag,sub:v.slice(2).split('\x1f').slice(1).map(x=>[x[0],x.slice(1).trim()])})}
    yield {leader:r.subarray(0,24).toString('latin1'),f};p+=len}}

const cut=s=>(s||'').replace(/\s*[\/:;,=]\s*$/,'').trim();
export function doiDong({leader,f},stt){
  const all=(t,c)=>f.filter(x=>x.tag===t&&x.sub).flatMap(x=>x.sub.filter(s=>c.includes(s[0])).map(s=>s[1])).filter(Boolean),one=(t,c)=>all(t,c)[0]||'';
  const ctl=(f.find(x=>x.tag==='001')||{}).v||'',id=/^\d+$/.test(ctl.trim())?+ctl:stt;
  let t=cut(one('245','a'));const b=cut(one('245','b')),n=cut(one('245','n')),pn=cut(one('245','p'));
  t=t.replace(/\.$/,'');if(n)t+=' . '+n+(pn?' , '+pn:'');if(b)t+=' : '+b;
  const a=one('245','c')||[...all('100','a'),...all('110','a'),...all('700','a')].map(cut).join('; ');
  const pl=cut(one('260','a')||one('264','a')),pb=cut(one('260','b')||one('264','b')),y=((one('260','c')||one('264','c')).match(/(1[89]|20)\d\d/)||[''])[0];
  const cn=[one('082','a')||one('090','a'),one('082','b')||one('090','b')].filter(Boolean).join(' ');
  const dk=[...new Set([...all('852','jp'),...all('876','p')].flatMap(x=>x.split(/[\s,;]+/)))].filter(Boolean);
  const ty=all('502','a').length?'Luận án, luận văn':leader[7]==='a'||leader[7]==='b'||leader[7]==='s'?'Báo tạp chí':all('856','u').length&&!dk.length?'Tài liệu số':'Sách truyền thống';
  return [id,t,a,cn,(pl?pl+' : ':'')+pb+(y?' , '+y:''),ty,dk.join(' '),0,0]}

export function xuatTep(rows){const ids=new Set();for(const r of rows){if(ids.has(r[0]))throw new Error(`Trùng số biểu ghi ${r[0]}`);ids.add(r[0])}
  const ngay=new Date().toLocaleDateString('vi-VN');
  /* thoát U+2028/2029 và "<" để tệp luôn là JavaScript hợp lệ */
  const js=r=>JSON.stringify(r).replace(/[\u2028\u2029<]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
  return `/* Tạo bởi tools/nhap-marc.mjs ngày ${ngay} */\nwindow.UTH_CATALOG={mau:false,ngay:${JSON.stringify(ngay)},tong:${rows.length},b:[\n${rows.map(js).join(',\n')}\n]};\n`}

if(process.argv[1]&&realpathSync(process.argv[1])===realpathSync(fileURLToPath(import.meta.url))){
  const [,,vao,ra='data/catalog.js']=process.argv;if(!vao){console.error('Dùng: node tools/nhap-marc.mjs <tệp .mrc> [tệp ra]');process.exit(1)}
  const rows=[];let bo=0,i=0;for(const r of docMarc(readFileSync(vao))){const d=doiDong(r,++i);d[1]?rows.push(d):bo++}
  writeFileSync(ra,xuatTep(rows));console.log(`Đã ghi ${rows.length} biểu ghi vào ${ra}${bo?`, bỏ ${bo} biểu ghi không có nhan đề`:''}`)}
