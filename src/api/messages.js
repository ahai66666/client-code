import { data } from './mock/mail.js'
export async function loadMail(){
 const mail=structuredClone(data)
 // Search, replies and forwarded messages share the plain-text equivalent.
 for(const detail of Object.values(mail.details)){
  if(!detail.content)continue
  const {lead,metrics=[],heading,items,note,signature}=detail.content
  detail.body=[lead,...metrics.map(pair=>pair.join('　')),heading,...items,note,signature].join('\n')
 }
 return mail
}
export {reportArchive} from './mock/report-archive.js'
