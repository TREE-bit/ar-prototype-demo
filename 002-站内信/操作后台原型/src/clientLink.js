import { message } from 'ant-design-vue'

const CLIENT = 'http://127.0.0.1:5202'
let linkSeq = 0

export function notifyClient(payload) {
  const title = String(payload?.title || '').trim()
  const body = String(payload?.body || '').trim()
  if (!title || !body) return
  if (window.parent && window.parent !== window) {
    linkSeq += 1
    window.parent.postMessage({
      source: 'inbox-admin',
      seq: Date.now() + linkSeq,
      title,
      body,
      category: payload.category || '运营',
      button: payload.button || '',
      taskId: payload.taskId || '',
      kind: payload.kind === 'retry' ? 'retry' : 'send',
    }, '*')
    return
  }
  fetch(`${CLIENT}/__link/push`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      title,
      body,
      category: payload.category || '运营',
      button: payload.button || '',
      taskId: payload.taskId || '',
      kind: payload.kind === 'retry' ? 'retry' : 'send',
    }),
  }).then((res) => {
    if (!res.ok) message.warning('客户端原型没有接住这条消息')
  }).catch(() => {
    message.warning('客户端原型未打开，这条消息没有推过去')
  })
}
