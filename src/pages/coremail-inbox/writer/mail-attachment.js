// Store the message at insertion time. Opening it never queries the sender's mailbox.
function encode(text) {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const byte of bytes) binary += String.fromCharCode(byte)
  return btoa(binary)
}

function subjectHeader(value) {
  const parts = []
  let part = ''
  for (const char of value) {
    if (encode(part + char).length > 60) {
      parts.push(part)
      part = ''
    }
    part += char
  }
  return [...parts, part].map(x => '=?UTF-8?B?' + encode(x) + '?=').join('\r\n ')
}

export function mailFile(data) {
  const name = data.subject.replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').slice(0, 100) + '.eml'
  const address = /^[^\s<>@]+@[^\s<>@]+$/.test(data.email) ? data.email : 'sender@example.invalid'
  const body = '发件人：' + data.sender + '\n时间：' + data.date + '\n\n' + data.body
  const raw = [
    'From: ' + subjectHeader(data.sender) + ' <' + address + '>',
    'Subject: ' + subjectHeader(data.subject),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64', '',
    encode(body.replace(/\r?\n/g, '\r\n')).match(/.{1,76}/g).join('\r\n'), '',
  ].join('\r\n')
  const file = new File([raw], name, {type: 'message/rfc822'})
  return {name, file, mailCopy: data, size: Math.max(0.001, +(file.size / 1048576).toFixed(3))}
}

export function readMailCopy(node) {
  try {
    const data = JSON.parse(node.dataset.mailCopy)
    if (['subject','sender','email','date','body'].every(k => typeof data[k] === 'string')) return data
  } catch {}
}

export function previewMailCopy(doc, data) {
  if (!data) return
  const dialog = doc.createElement('dialog')
  dialog.className = 'mail-copy-preview'
  dialog.setAttribute('aria-label', '邮件附件预览')
  dialog.innerHTML = '<small>邮件附件 · EML</small><h3></h3><div></div><article></article><footer><button type="button">关闭</button><button type="button">下载附件</button></footer>'
  dialog.querySelector('h3').textContent = data.subject
  dialog.querySelector('div').textContent = [data.sender, data.email, data.date].filter(Boolean).join(' · ')
  dialog.querySelector('article').textContent = data.body
  const [close, save] = dialog.querySelectorAll('button')
  close.onclick = () => dialog.close()
  save.onclick = () => {
    const {file,name} = mailFile(data)
    const a = doc.createElement('a')
    a.download = name
    a.href = URL.createObjectURL(file)
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 10000)
  }
  dialog.onclose = () => dialog.remove()
  doc.body.append(dialog)
  dialog.showModal()
}
