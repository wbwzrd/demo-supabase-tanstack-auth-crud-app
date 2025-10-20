import { NextRequest, NextResponse } from 'next/server'
import { createServiceSupabase } from '@/lib/supabase'
import crypto from 'crypto'

type Role = 'admin' | 'dev' | 'support' | 'user'

export async function POST(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization') || ''
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : ''
    if (!token) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 })
    }

    // Validate caller is admin using anon client (RLS enforced)
    const supabaseAnon = createServiceSupabase() // use service to decode token for user id
    const { data: { user }, error: userErr } = await supabaseAnon.auth.getUser(token)
    if (userErr || !user) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 })
    }

    const { data: roleRow, error: roleErr } = await supabaseAnon
      .from('user_roles')
      .select('role')
      .eq('user_id', user.id)
      .single()

    if (roleErr || (roleRow?.role !== 'admin' && roleRow?.role !== 'dev')) {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 })
    }

    const body = await req.json()
    const { email, role } = body as { email?: string, role?: Role }

    if (!email || !role) {
      return NextResponse.json({ message: 'email and role required' }, { status: 400 })
    }

    if (!['admin','dev','support','user'].includes(role)) {
      return NextResponse.json({ message: 'Invalid role' }, { status: 400 })
    }

    const service = createServiceSupabase()

    // Generate strong random password
    const generatedPassword = crypto.randomBytes(16).toString('base64url')

    // Create user with email_confirm set to true
    const { data: created, error: createErr } = await service.auth.admin.createUser({
      email,
      password: generatedPassword,
      email_confirm: true
    })
    if (createErr || !created.user) {
      return NextResponse.json({ message: createErr?.message || 'Failed to create user' }, { status: 500 })
    }

    // Assign role (upsert handles default 'user' inserted by trigger)
    const { error: upsertErr } = await service
      .from('user_roles')
      .upsert({ user_id: created.user.id, email, role }, { onConflict: 'user_id' })

    if (upsertErr) {
      return NextResponse.json({ message: upsertErr.message }, { status: 500 })
    }

    return NextResponse.json({ id: created.user.id, password: generatedPassword }, { status: 201 })
  } catch (err: any) {
    return NextResponse.json({ message: err.message || 'Internal error' }, { status: 500 })
  }
}


