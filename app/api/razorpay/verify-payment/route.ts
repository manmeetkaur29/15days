import { NextRequest, NextResponse } from 'next/server'
import crypto from 'crypto'
import { getSupabaseServer } from '@/lib/supabase/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { paymentId, orderId, signature } = body

    // Validate required fields
    if (!paymentId || !orderId || !signature) {
      return NextResponse.json(
        { error: 'Missing payment details' },
        { status: 400 }
      )
    }

    // Verify signature
    const hmac = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!)
    hmac.update(`${orderId}|${paymentId}`)
    const generatedSignature = hmac.digest('hex')

    if (generatedSignature !== signature) {
      console.error('[v0] Signature Verification Failed')
      return NextResponse.json(
        { error: 'Payment verification failed. Invalid signature.' },
        { status: 400 }
      )
    }

    console.log('[v0] Payment Verified Successfully:', {
      paymentId,
      orderId,
      signature,
    })

    // Update registration in Supabase with payment details
    const supabase = getSupabaseServer()
    const { data, error } = await supabase
      .from('registrations')
      .update({
        payment_status: 'completed',
        razorpay_payment_id: paymentId,
        razorpay_signature: signature,
      })
      .eq('razorpay_order_id', orderId)
      .select()

    if (error) {
      console.error('[v0] Supabase Update Error:', error)
      return NextResponse.json(
        { error: 'Failed to update registration' },
        { status: 500 }
      )
    }

    console.log('[v0] Registration updated in Supabase:', data)

    // Payment is valid
    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully',
      paymentId,
      orderId,
      signature,
    })
  } catch (error) {
    console.error('[v0] Payment Verification Error:', error)
    return NextResponse.json(
      { error: 'Payment verification failed' },
      { status: 500 }
    )
  }
}
