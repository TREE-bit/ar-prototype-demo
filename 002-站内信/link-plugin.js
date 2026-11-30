function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on('data', (chunk) => chunks.push(chunk))
    req.on('end', () => {
      const raw = Buffer.concat(chunks).toString('utf8')
      if (!raw) {
        resolve({})
        return
      }
      try {
        resolve(JSON.parse(raw))
      } catch (error) {
        reject(error)
      }
    })
    req.on('error', reject)
  })
}

function send(res, code, data) {
  res.statusCode = code
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.end(JSON.stringify(data))
}

export function inboxLink() {
  const items = []
  let seq = 0
  return {
    name: 'inbox-link',
    configureServer(server) {
      server.middlewares.use('/__link', async (req, res) => {
        res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5203')
        res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
        res.setHeader('Cache-Control', 'no-store')
        if (req.method === 'OPTIONS') {
          res.statusCode = 204
          res.end()
          return
        }
        const path = String(req.url || '').split('?')[0]
        try {
          if (path === '/push' && req.method === 'POST') {
            const body = await readBody(req)
            const title = String(body.title || '').trim()
            const text = String(body.body || '').trim()
            if (!title || !text) {
              send(res, 400, { ok: false })
              return
            }
            seq += 1
            items.push({
              seq,
              title,
              body: text,
              category: body.category || '运营',
              button: String(body.button || '').trim(),
              taskId: body.taskId || '',
              kind: body.kind === 'retry' ? 'retry' : 'send',
            })
            if (items.length > 40) items.splice(0, items.length - 40)
            send(res, 200, { ok: true, seq })
            return
          }
          if (path === '/pull' && req.method === 'GET') {
            const after = Number(new URL(req.url, 'http://127.0.0.1').searchParams.get('after') || 0)
            send(res, 200, { items: items.filter((item) => item.seq > after) })
            return
          }
          if (path === '/clear' && req.method === 'POST') {
            items.length = 0
            seq = 0
            send(res, 200, { ok: true })
            return
          }
          send(res, 404, { ok: false })
        } catch {
          send(res, 400, { ok: false })
        }
      })
    },
  }
}
