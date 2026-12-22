'use strict';
const $=id=>document.getElementById(id);
const names={base:'Axum 原版',io64:'Axum · 64',gin:'Gin',default:'默认批量'};
const cfg={qps:['吞吐量',1,0,'次/秒'],p99_us:['P99',1000,1,'ms'],p50_us:['P50',1000,1,'ms'],rss_mib:['RSS',1,1,'MiB'],over_100ms_ratio:['超过 100 ms',.01,2,'%'],retry:['客户端重传占比',.01,2,'%']};
const fmt=(v,d=0)=>Number(v).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const med=xs=>{let a=xs.slice().sort((a,b)=>a-b),n=a.length;return (a[Math.floor((n-1)/2)]+a[Math.floor(n/2)])/2};
const mid=(rows,k)=>med(rows.map(r=>r[k]));
const vals=(rr,key)=>rr.map(r=>r[key]/cfg[key][1]);
const listing=(phase,name,n=5000)=>D.lab.filter(r=>r.phase===phase&&r.server===name&&r.n===n);
const cmp=['base','io64','gin'];
const get=(s,k,phase='repeat')=>med(vals(listing(phase,s),k));
const diff=(a,b)=>Math.abs((a/b-1)*100).toFixed(1)+'%';
function table(id,head,lines,hot=-1){
  $(id).innerHTML='<thead><tr>'+head.map(v=>'<th scope="col">'+v+'</th>').join('')+'</tr></thead><tbody>'+lines.map((r,i)=>'<tr class="'+(hot===i?'hl':'')+'">'+r.map(v=>'<td>'+v+'</td>').join('')+'</tr>').join('')+'</tbody>';
}
function buttons(id,choices,chosen,cb){
 const root=$(id);
 for(const [value,label] of choices){
  const b=document.createElement('button');b.type='button';b.textContent=label;
  b.setAttribute('aria-pressed',String(value===chosen));b.onclick=()=>{
   for(const other of root.children)other.setAttribute('aria-pressed',String(other===b));
   cb(value);
  };root.appendChild(b);
 } cb(chosen);
}
function curve(){
 const a=D.first.filter(r=>r.mode==='json');
 const x=i=>56+i*140,y=v=>253-210*v/160000;
 const marks=[];
 for(let i=0;i<=16;i+=4){
   let h=y(i*10000); marks.push('<path stroke="#d9e5e3" d="M44 '+h+'H506"/><text x="29" y="'+(h+5)+'" text-anchor="end">'+i+'</text>');
 }
 marks.push('<rect x="299" y="34" width="74" height="219" fill="#f8eada" opacity=".7" rx="5"/>');
 a.forEach((r,i)=>marks.push('<text x="'+x(i)+'" y="278" text-anchor="middle">'+fmt(r.connections)+'</text>'));
 marks.push('<text x="508" y="302" text-anchor="end" font-size="13">活跃连接数</text>');
 for(const [s,color] of [['Axum','#b63d1e'],['Gin','#136393']]){
   const key=s+'_qps';let series=a.map((r,i)=>[x(i),y(r[key])]);
   let shape=(u,v)=>s==='Gin'?'<rect x="'+(u-5)+'" y="'+(v-5)+'" width="10" height="10" rx="1"/>':'<circle cx="'+u+'" cy="'+v+'" r="5.8"/>';
   marks.push('<g stroke="'+color+'" fill="white" stroke-width="3.3"><polyline fill="none" points="'+series.map(p=>p.join(',')).join(' ')+'" '+(s==='Gin'?'stroke-dasharray="7 4"':'')+'/>'+series.map(([u,v])=>shape(u,v)).join('')+shape(s==='Gin'?148:52,13)+'</g>');
   marks.push('<g font-weight="650" fill="'+color+'"><text x="'+(s==='Gin'?162:66)+'" y="18">'+s+'</text>');
   series.forEach(([u,v],i)=>{let dir=([true,true,false,true][i]===(s==='Axum'))?-14:24;
     marks.push('<text x="'+u+'" y="'+(v+dir)+'" text-anchor="middle">'+fmt(a[i][key]/10000,2)+'</text>')});
   marks.push('</g>');
 }
 $('curve').innerHTML='<g font-size="15.5" fill="#526970">'+marks.join('')+'</g>';
}
curve();
buttons('endpoints',[['json','POST /json'],['text','GET /text']],'json',mode=>{
 let rows=D.first.filter(x=>x.mode===mode);
 $('history-note').textContent=mode==='json'?'解析 10 个整数、求和并返回 JSON':'返回 12 字节纯文本';
 table('first',['连接数','吞吐量（次/秒）','RSS（MiB）','P99（ms）'],rows.map(r=>[
 fmt(r.connections),...['qps','rss_mib','p99_us'].map(k=>['Axum','Gin'].map((s,i)=>'<span class="'+(i?'gin':'base')+'">'+fmt(r[s+'_'+k]/cfg[k][1],cfg[k][2])+'</span>').join(' / '))]),2)
});
function bar(name,values,limit,d=0,points=false,title=''){
 let m=med(values);let marks=points?values.map((v,i)=>'<em style="left:'+100*v/limit+'%" title="第 '+(i+1)+' 轮 · '+fmt(v,d)+'"></em>').join(''):'';
 return '<div class="barline '+name+'"><b>'+(title||names[name])+'</b><div class="track"><i style="width:'+100*m/limit+'%"></i>'+marks+'</div><strong>'+fmt(m,d)+'</strong></div>';
}
function plot(id,k,points=true){
 let lim=Math.max(...cmp.flatMap(name=>vals(listing('repeat',name),k)))*1.04;
 $(id).innerHTML='<div class="scale">'+cmp.map(n=>bar(n,vals(listing('repeat',n),k),lim,cfg[k][2],points)).join('')+'</div><figcaption>'+cfg[k][0]+'（'+cfg[k][3]+'）。横条为中位数，圆点为各轮结果，重合的点表示数值相近。</figcaption>';
}
buttons('metric',['qps','p99_us','rss_mib','over_100ms_ratio'].map(k=>[k,cfg[k][0]]),'qps',k=>plot('dist',k));
const cell=s=>'<b class="'+s+'">'+names[s]+'</b>';
const columns=['qps','p50_us','p99_us','rss_mib'];
const header=['服务端','请求/秒','P50 (ms)','P99 (ms)','RSS (MiB)'];
table('repeat',header,cmp.map(s=>[cell(s),...columns.map(k=>fmt(get(s,k),cfg[k][2]))]));
$('summary').innerHTML='与原版 Axum 相比，优化后<b>吞吐提高 '+diff(get('io64','qps'),get('base','qps'))+'</b>，<b>P99 降低 '+diff(get('io64','p99_us'),get('base','p99_us'))+'</b>。调优版的吞吐量比 Gin 低 '+diff(get('io64','qps'),get('gin','qps'))+'，两者在六轮中各赢了三轮。';
$('interpret').innerHTML='<p>每轮单独比较，调优版都比原版 Axum 吞吐量高。但内存没有同步下降，RSS 中位数从 '+fmt(get('base','rss_mib'),1)+' 增至 '+fmt(get('io64','rss_mib'),1)+' MiB。Gin 的长尾仍更轻，超过 100 ms 的请求占比为 '+fmt(get('gin','over_100ms_ratio'),2)+'%，调优版为 '+fmt(get('io64','over_100ms_ratio'),2)+'%。</p>';
table('raw',['轮次',...cmp.map(cell)],Array.from({length:6},(_,i)=>[i+1,...cmp.map(s=>fmt(listing('repeat',s)[i].qps))]));
$('control').textContent='上表单位为请求/秒。再用首轮客户端复核 3 轮，每轮 3 秒，原版 Axum、调优版和 Gin 的吞吐中位数依次为 '+cmp.map(s=>fmt(get(s,'qps','control'))).join('、')+' 次/秒。';
table('queue',['连接数','配置','队列溢出次数','全局队列采样最大值','P99 (ms)'],[1000,5000].flatMap(n=>['default','io64'].map(s=>{
 const rows=listing('diagnosis',s,n);
 return [fmt(n),s==='default'?'默认 1,024':'批量 64',fmt(mid(rows,'overflow'),1),fmt(mid(rows,'global_max'),1),fmt(mid(rows,'p99_us')/1000,1)]
})));
$('queue-note').textContent='每次观测约 3.6 秒。1,000 条连接测 2 轮，5,000 条测 4 轮，表中是每项的跨轮中位数。即使在 1,000 条连接时，默认版本也发生过不少溢出。计数能验证队列行为改变，单看它无法解释吞吐排名。';
$('tcp-note').textContent='在六轮复测里，原版 Axum 的客户端写操作 P99 只有 '+fmt(mid(listing('repeat','base'),'write_p99_us'),1)+' 微秒，写完到读完响应却要 '+fmt(mid(listing('repeat','base'),'after_write_p99_us')/1000,1)+' 毫秒（P99）。长尾主要出现在写入之后等回包的阶段，此时服务端、内核和客户端调度都可能造成延迟。';
plot('tcpgraph','retry');
table('uds',['服务端','TCP 吞吐','本机套接字吞吐','TCP P99','本机套接字 P99'],cmp.map(s=>[cell(s),fmt(get(s,'qps')),fmt(get(s,'qps','uds')),fmt(get(s,'p99_us'),1)+' ms',fmt(get(s,'p99_us','uds'),1)+' ms']));
$('verdict').innerHTML=D.verdict;
$('memory-plot').innerHTML=[['10 万个挂起任务',26.46875,268.4140625],['1,000 条 TCP 连接',2.828125,8.125],['5,000 条 HTTP 连接',135.2422,183.7109],['10,000 条 HTTP 连接',248.2109,329.1641]].map(([name,r,g])=>'<div class="mem"><div class="shead"><b>'+name+'</b><span>Go / Rust = '+fmt(g/r,2)+' 倍</span></div>'+bar('base',[r],g,2,false,'Rust · MiB')+bar('gin',[g],g,2,false,'Go · MiB')+'</div>').join('');
$('protocol').innerHTML='<p>首轮 HTTP 测试共 56 次，每组 4 轮。每轮 3 秒，万连接组 6 秒。一次预热前的临时端口不足未进入计时，释放端口后补测。基础任务和 64 字节回显共 36 次。</p><p>本次实验先做 9 次单轮筛选，另用开启 tokio_unstable 计数的构建进行 12 次诊断。正式复测共 18 次，每种配置 6 轮。随后用原客户端跑 9 次、Unix 域套接字跑 9 次。不同阶段独立统计，不合并计算中位数。</p><p>POST 输入为 id、name 和十个整数，响应含 id、name、数量与总和。使用默认 JSON 解析栈。HTTP 响应经完整校验。各列独立计算，百分比按未舍入数字计算。原始 CSV 的延迟单位为微秒。</p>';
$('sources').innerHTML=D.refs.map(r=>'<p><a rel="noopener" target="_blank" href="'+r.url+'">'+r.title+' ↗</a><br><span class="extra">'+r.note+'</span></p>').join('');
$('copy').onclick=async()=>{let b=$('copy');try{await navigator.clipboard.writeText($('recipe').textContent);b.textContent='已复制'}catch{let r=document.createRange();r.selectNodeContents($('recipe'));let s=window.getSelection();s.removeAllRanges();s.addRange(r);b.textContent='已选中，请复制'} setTimeout(()=>b.textContent='复制代码',2200)};
const rail=[...document.querySelectorAll('.rail a')];
function highlight(){
 let a=rail.filter(e=>document.querySelector(e.hash).getBoundingClientRect().top<155).pop()||rail[0];
 rail.forEach(e=>e.classList.toggle('active',e===a));
}
addEventListener('scroll',highlight,{passive:true});highlight();
