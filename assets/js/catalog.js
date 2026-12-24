/* Lõi mục lục: chuẩn hóa biểu ghi, gom các lần xuất bản, tìm kiếm, bộ lọc, ISBD và MARC.
   Không đụng tới giao diện, nên chạy được cả trong trình duyệt lẫn Node (tests/). */
(function(g){'use strict';
const VN=/[àáảãạăằắẳẵặâầấẩẫậèéẻẽẹêềếểễệìíỉĩịòóỏõọôồốổỗộơờớởỡợùúủũụưừứửữựỳýỷỹỵđ]/i;
/* bỏ dấu, giữ nguyên số ký tự để tô đậm phần khớp đúng chỗ */
const fold=s=>[...String(s)].map(c=>c==='đ'||c==='Đ'?'d':(c.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()||c)[0]).join('');
const toks=s=>' '+String(s).normalize('NFC').toLowerCase().replace(/[^\p{L}\p{N}.]+/gu,' ').replace(/\.(?=\s|$)/g,'').trim()+' ';
const sp=s=>String(s||'').replace(/\s+/g,' ').trim();
const hash=s=>[...s].reduce((x,c)=>(x*31+c.charCodeAt(0))>>>0,7);

const DDC=['Tổng quát, tin học','Triết học, tâm lý học','Tôn giáo','Khoa học xã hội','Ngôn ngữ','Khoa học tự nhiên, toán học','Công nghệ, khoa học ứng dụng','Nghệ thuật, mỹ thuật','Văn học','Địa lý, lịch sử'];
const TYPE=[[/số|toàn văn/i,'Tài liệu số'],[/luận/i,'Luận văn'],[/báo|tạp chí/i,'Bài báo'],[/cd/i,'CD-ROM'],[/phim|video/i,'Video']];
const PLACE={'H':'Hà Nội','TP Hồ Chí Minh':'TP. Hồ Chí Minh'};
const DEG=/^\s*((GS|PGS|TS|TSKH|ThS|KS|CN|MTr|GVHD)\b\.?\s*)+/;
const people=a=>sp(a).split(/\s*[;,]\s*(?:and\s+)?|\s+and\s+/).filter(Boolean).map(x=>({raw:x,adv:/GVHD/.test(x),n:sp(x.replace(/^GVHD\.?\s*/,'').replace(DEG,'').replace(/\(.*?\)/g,'').replace(/\.{2,}$/,''))})).filter(x=>x.n&&!/^\(/.test(x.n));

function title(s){s=sp(s).replace(/\.$/,'').replace(/\b(\d{4})\s*-\s*(\d{4})\b/g,'$1–$2');let sub='';let i=s.indexOf(' : ');if(i<0)i=s.indexOf(' = ');if(i>0){sub=s.slice(i+3);s=s.slice(0,i)}
 const m=s.match(/^(.*?)\s*\.\s*((?:tập|phần|volume|quyển)\s*\w+)\s*(?:,\s*(.*))?$/i);
 if(m){if(m[3])sub=sub?m[3]+': '+sub:m[3];s=m[1]+', '+m[2][0].toLowerCase()+m[2].slice(1)}
 return [sp(s),sp(sub)]}
function imprint(s){s=sp(s);const y=(s.match(/(?:^|[\s,])((?:1[89]|20)\d\d)\s*$/)||[])[1];let r=sp(y?s.slice(0,s.lastIndexOf(y)).replace(/,\s*$/,''):s),pl='',pb=r;
 const m=r.match(/^(.*?)\s*:\s*(.*)$/);if(m){pl=m[1].replace(/\.$/,'');pl=PLACE[pl]||pl;pb=m[2]}else if(/^(Hải Phòng|Estonia|Spain)$/.test(r)){pl=r;pb=''}
 return {y:+y||0,pl,pb:sp(pb).replace(/^NXB\.?\s*/,'')}}
/* nhóm nhà xuất bản: gom các cách ghi khác nhau của cùng một nơi */
const pubName=p=>{const f=fold(p);return !p?'':/khoa hoc.*ky thuat/.test(f)?'Khoa học và Kỹ thuật':/^the gioi$/.test(f)?'Thế giới':/^giao duc/.test(f)?'Giáo dục Việt Nam':/dai hoc giao thong van tai/.test(f)?'Trường ĐH Giao thông vận tải TP.HCM':p};

/* dòng dữ liệu: [id, nhan đề, tác giả, ký hiệu phân loại, xuất bản, dạng, "ĐKCB ĐKCB", lượt xem, lượt tải, [còn, tổng]?] */
function record(r){const [t,sub]=title(r[1]),im=imprint(r[4]),ty=(TYPE.find(x=>x[0].test(r[5]))||[0,'Sách in'])[1];
 const dk=sp(r[6]).split(' ').filter(Boolean),dm=sp(r[3]).match(/(\d{3}(?:\.\d+)?)/),ppl=people(r[2]);
 const frn=dk.some(x=>/^KS\dN/.test(x))||(!VN.test(r[1])&&!dk.length);
 return {id:r[0],t,sub,a:sp(r[2]),ppl,cn:sp(r[3]),ddc:dm?dm[1]:'',...im,pbn:pubName(im.pb),ty,dk,kho:[...new Set(dk.map(x=>(x.match(/^(KS\d[A-Z]|K\dLV|LV|KL)/)||['Khác'])[0]))],lang:frn?'en':'vi',v:r[7]||0,dl:r[8]||0,c:r[9]||null}}

const keyOf=r=>{const p=r.ppl.find(x=>!x.adv);return fold(r.t).replace(/[^a-z0-9]+/g,' ').trim()+'|'+(p?fold(p.n).replace(/[^a-z0-9]/g,''):fold(r.pbn+r.pl))};
const line=r=>{const n=+r.ddc,f=fold(r.t+' '+r.sub);return /hang hai|tau thuy|tau bien|seafarer|maritime|ship|duong bien/.test(f)||(n>=623.8&&n<624)||(n>=343&&n<344)?'H':/logistic|chuoi cung ung/.test(f)||(n>=380&&n<=380.99)?'L':(n>=4&&n<7)||(n>=621&&n<622)||(n>=629&&n<630)?'Đ':(n>=510&&n<550)||(n>=620&&n<626)||(n>=690&&n<700)?'K':'V'};
const period=y=>!y?'':y>=2020?'Từ 2020':y>=2010?'2010–2019':y>=2000?'2000–2009':'Trước 2000';
const uniq=a=>[...new Set(a.filter(Boolean))];

/* gom biểu ghi thành tác phẩm; mỗi tác phẩm có danh sách lần xuất bản, mới nhất đứng đầu */
function works(rows){const m=new Map();
 for(const row of rows){const r=record(row),k=keyOf(r);let w=m.get(k);if(!w)m.set(k,w={key:k,ed:[]});
  const same=w.ed.find(e=>e.ty===r.ty&&e.y===r.y&&e.pbn===r.pbn);
  if(same){same.ids.push(r.id);same.dk=uniq([...same.dk,...r.dk]);same.kho=uniq([...same.kho,...r.kho]);same.v+=r.v;if(r.c)same.c=same.c?[same.c[0]+r.c[0],same.c[1]+r.c[1]]:r.c}
  else w.ed.push({...r,ids:[r.id]})}
 return [...m.values()].map(w=>{w.ed.sort((a,b)=>b.y-a.y||b.id-a.id);
  const h=w.ed.find(e=>e.ty!=='Tài liệu số')||w.ed[0],o={...h,key:w.key,ed:w.ed};
  o.v=w.ed.reduce((s,e)=>s+e.v,0);o.newest=Math.max(...w.ed.flatMap(e=>e.ids));o.y=w.ed[0].y;o.l=line(h);o.dig=w.ed.some(e=>e.ty==='Tài liệu số');
  o.sub=(w.ed.find(e=>e.sub)||h).sub;
  o.fv={ty:uniq(w.ed.map(e=>e.ty)),ddc:uniq(w.ed.map(e=>e.ddc&&e.ddc[0])),au:uniq(w.ed.flatMap(e=>e.ppl.filter(p=>!p.adv).map(p=>p.n))),nxb:uniq(w.ed.map(e=>e.pbn)),kho:uniq(w.ed.flatMap(e=>e.kho)),lang:[o.lang],nam:uniq(w.ed.map(e=>period(e.y))),l:[o.l]};
  return o})}

const FIELDS={all:0,t:0,a:0,p:0,s:0,n:0,y:0};
function engine(W){
 const H=W.map(w=>{const x={t:w.ed.map(e=>e.t+' '+e.sub).join(' | '),a:w.ed.map(e=>e.ppl.map(p=>p.n).join(', ')).join(' | '),p:w.ed.map(e=>e.pb+' '+e.pbn).join(' | '),s:DDC[+w.ddc[0]]||'',n:w.ed.map(e=>e.cn+' '+e.dk.join(' ')).join(' | '),y:w.ed.map(e=>e.y||'').join(' ')};
  x.all=[x.t,x.a,x.p,x.s,x.n,x.y,w.fv.ty.join(' ')].join(' | ');const o={x};o.T=toks(w.t);o.TF=fold(o.T);
  for(const k in FIELDS){o[k]=toks(x[k]);o[k+'F']=fold(o[k])}return o});
 /* chế độ: chua (đủ mọi từ), cx (đúng cụm), bd (bắt đầu bằng), kt (kết thúc bằng) */
 const test=(i,q,f,md,ac)=>{const s=H[i][ac?f:f+'F'],p=ac?toks(q):fold(toks(q)),c=p.trim();if(!c)return false;
  if(md==='cx')return s.includes(p);
  if(md==='bd'||md==='kt')return W[i].ed.some(e=>{const v=toks(f==='a'?(e.ppl[0]||{}).n||'':f==='p'?e.pb:f==='n'?e.cn:e.t),z=ac?v:fold(v);return md==='bd'?z.startsWith(' '+c):z.endsWith(c+' ')});
  return c.split(' ').every(w=>s.includes(' '+w))};
 const match=(q,f='all',md='chua')=>{f=f in FIELDS?f:'all';const all=W.map((_,i)=>i);if(!toks(q).trim())return all;
  /* gõ có dấu thì ưu tiên khớp đúng dấu ("cầu" không lẫn "câu"); không có kết quả mới bỏ dấu */
  if(VN.test(q)){const r=all.filter(i=>test(i,q,f,md,true));if(r.length)return r}
  return all.filter(i=>test(i,q,f,md,false))};
 const score=(i,q)=>{const h=H[i],p=fold(toks(q)),c=p.trim(),ws=c.split(' ');let s=0;
  if(h.TF===p)s=100;else if(h.TF.startsWith(' '+c))s=70;else if(h.TF.includes(p))s=55;else if(h.tF.includes(p))s=40;else if(ws.every(w=>h.TF.includes(' '+w)))s=30;else if(h.aF.includes(p))s=28;else if(ws.every(w=>h.tF.includes(' '+w)))s=20;
  /* nhan đề càng ít từ thừa càng sát điều người tìm gõ */
  s+=12*ws.length/h.T.trim().split(' ').length;
  return s+Math.min(6,Math.log10(1+W[i].v)*2)+Math.min(6,W[i].ed.length)+(W[i].y>=2015?2:0)};
 const search=(q,{f='all',md='chua',ids}={})=>{let r=ids||match(q,f,md),near=false;
  if(!r.length&&!ids&&md==='chua'){const ws=fold(toks(q)).trim().split(' ');if(ws.length>1){const n=W.map((_,i)=>[i,ws.filter(w=>H[i][(f in FIELDS?f:'all')+'F'].includes(' '+w)).length]).filter(x=>x[1]*2>=ws.length&&x[1]>0).sort((a,b)=>b[1]-a[1]);r=n.slice(0,40).map(x=>x[0]);near=r.length>0}}
  else if(toks(q||'').trim()){const sc=new Map(r.map(i=>[i,score(i,q)]));r=[...r].sort((a,b)=>sc.get(b)-sc.get(a)||W[b].y-W[a].y)}
  return {ids:r,near}};
 /* điều kiện nâng cao: [{op:0 và|1 hoặc|2 không có, f, md, v}] */
 const advanced=cs=>{let ids=null;for(const c of cs.filter(c=>toks(c.v).trim())){const s=new Set(match(c.v,c.f,c.md));ids=ids===null?W.map((_,i)=>i).filter(i=>c.op===2?!s.has(i):s.has(i)):c.op===1?uniqI([...ids,...s]):ids.filter(i=>c.op===2?!s.has(i):s.has(i))}return ids||W.map((_,i)=>i)};
 const uniqI=a=>[...new Set(a)];
 const pass=(i,sel,skip)=>Object.keys(sel).every(k=>k===skip||!sel[k].length||sel[k].some(v=>(W[i].fv[k]||[]).includes(v)));
 const filter=(ids,sel)=>ids.filter(i=>pass(i,sel));
 /* số đếm của mỗi nhóm tính theo các nhóm lọc khác, nên chọn thêm trong cùng nhóm không ra 0 */
 const facet=(ids,sel,k)=>{const m=new Map();ids.forEach(i=>{if(pass(i,sel,k))(W[i].fv[k]||[]).forEach(v=>m.set(v,(m.get(v)||0)+1))});(sel[k]||[]).forEach(v=>m.has(v)||m.set(v,0));return [...m].sort((a,b)=>b[1]-a[1]||String(a[0]).localeCompare(b[0],'vi'))};
 const sort=(ids,s)=>s==='moi'?[...ids].sort((a,b)=>W[b].y-W[a].y||W[b].newest-W[a].newest):s==='xem'?[...ids].sort((a,b)=>W[b].v-W[a].v):s==='ten'?[...ids].sort((a,b)=>W[a].t.localeCompare(W[b].t,'vi')):ids;
 return {W,H,match,search,advanced,filter,facet,sort}}

const isbd=e=>[e.t+(e.sub?' : '+e.sub:'')+(e.a?' / '+e.a:''),[e.pl,e.pb].filter(Boolean).join(' : ')+(e.y?', '+e.y:'')].filter(Boolean).join('. – ')+'.'+(e.cn?'\nKý hiệu phân loại: '+e.cn:'')+(e.dk.length?'\nĐKCB: '+e.dk.join(', '):'');
const marc=e=>{const p=e.ppl.filter(x=>!x.adv);return [['001','  ',String(e.id)],['041','0 ','$a '+(e.lang==='vi'?'vie':'eng')],e.cn&&['082','04','$a '+e.cn.replace(/^(.*?\d{3}(?:\.\d+)?)\s+/,'$1 $b ')],p[0]&&['100','1 ','$a '+p[0].n],['245',p[0]?'10':'00','$a '+e.t+(e.sub?' : $b '+e.sub:'')+(e.a?' / $c '+e.a:'')],(e.pb||e.pl||e.y)&&['260','  ',[e.pl&&'$a '+e.pl,e.pb&&'$b '+e.pb,e.y&&'$c '+e.y].filter(Boolean).join(' ')],...p.slice(1).map(x=>['700','1 ','$a '+x.n]),...e.dk.map(d=>['852','  ','$j '+d])].filter(Boolean)};
const ris=e=>[['TY',e.ty==='Luận văn'?'THES':e.ty==='Bài báo'?'JOUR':'BOOK'],...e.ppl.filter(x=>!x.adv).map(p=>['AU',p.n]),['TI',e.t+(e.sub?': '+e.sub:'')],e.pb&&['PB',e.pb],e.pl&&['CY',e.pl],e.y&&['PY',e.y],e.cn&&['CN',e.cn],['ER','']].filter(Boolean).map(([k,v])=>k+'  - '+v).join('\r\n');

g.OPAC={fold,toks,hash,DDC,record,works,engine,isbd,marc,ris,people,title,imprint};
if(typeof module!=='undefined')module.exports=g.OPAC;
})(typeof window!=='undefined'?window:globalThis);
