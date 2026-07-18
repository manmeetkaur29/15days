import { NextRequest, NextResponse } from 'next/server'
import Razorpay from 'razorpay'
import { getSupabaseServer } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { fullName, mobile, email } = body

    // Validate required fields
    if (!fullName || !mobile || !email) {
      return NextResponse.json(
        { error: 'Name, email, and mobile number are required' },
        { status: 400 }
      )
    }

    // Initialize Razorpay instance with server-side keys
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    })

    // Create order
    const order = await razorpay.orders.create({
      amount: 59900, // Amount in paise (₹599 = 59900 paise)
      currency: 'INR',
      receipt: `order_${Date.now()}`,
      notes: {
        name: fullName,
        mobile: mobile,
      },
    })

    console.log('[v0] Razorpay Order Created:', order.id)

    // Save registration to Supabase
    const supabase = getSupabaseServer()
    const { data, error } = await supabase
      .from('registrations')
      .insert([
        {
          name: fullName,
          email: email,
          phone: mobile,
          amount: 599,
          payment_status: 'pending',
          razorpay_order_id: order.id,
        },
      ])
      .select()

    if (error) {
  console.error('[v0] Supabase Insert Error:', error)

  return NextResponse.json(
    {
      error: error.message,
      details: error
    },
    { status: 500 }
  )
}

    console.log('[v0] Registration saved to Supabase:', data)

    return NextResponse.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    })
  } catch (error) {
    console.error('[v0] Order Creation Error:', error)
    return NextResponse.json(
      { error: 'Failed to create order. Please try again.' },
      { status: 500 }
    )
  }
}
