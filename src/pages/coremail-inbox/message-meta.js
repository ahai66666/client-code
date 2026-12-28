export function sentAt(m){
 const stamp=m.stamp||''
 const day=stamp.match(/\d{4}[-/]\d{2}[-/]\d{2}/)?.[0].replaceAll('/','-')
 const weekday='一二三四五六日'.indexOf(stamp.match(/周([一二三四五六日])/)?.[1])
 const date=stamp.includes('昨天')?16:m.group==='今天'?17:(m.group==='上周'?6:13)+Math.max(0,weekday)
 return (day||'2026-04-'+String(date).padStart(2,'0'))+' '+(stamp.match(/\d{1,2}:\d{2}/)?.[0]||m.time?.match(/\d{1,2}:\d{2}/)?.[0]||'09:00').padStart(5,'0')
}
export function filesFor(m){
 if(m.files)return m.kind==='report'?m.files.map(f=>({...f,report:true})):m.files
 return m.hasAttachment?Array.from({length:m.attachmentCount||1},(_,i)=>({name:(!i&&m.attachment)||m.subject+'-'+(i+1)+'.pdf',size:2.4})):[]
}
