import { serve } from '@hono/node-server'
import { Hono } from 'hono'
import { getSignedCookie, setSignedCookie } from 'hono/cookie'
import { authHandler } from './auth'
import { sessions, settings } from './store'

const SECRET = process.env.COOKIE_SECRET!
const app = new Hono()

// The auth library speaks fetch: (Request) => Response.
app.mount('/auth', authHandler)

app.post('/login', async (c) => {
  const body = await c.req.json()
  const id = await sessions.create(body.email)
  await setSignedCookie(c, 'sid', id, SECRET, { httpOnly: true, secure: true, sameSite: 'Lax' })
  return c.json({ ok: true })
})

app.get('/settings', async (c) => {
  const sid = await getSignedCookie(c, SECRET, 'sid')
  if (!sid) return c.json({ code: 'UNAUTHENTICATED' }, 401)
  // Users who never saved anything have no row: find() returns undefined.
  return c.json(await settings.find(sid))
})

serve({ fetch: app.fetch, port: 3000 })
