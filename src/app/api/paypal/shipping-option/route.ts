import { NextRequest, NextResponse } from 'next/server';

const SHIPPING_OPTIONS = [
  { id: 'standard', label: 'Standard Shipping', amount: '5.00', selected: true },
  { id: 'express', label: 'Express Shipping', amount: '15.00', selected: false },
];

const ITEM_TOTAL = '100.00';

function orderTotal(shippingAmount: string) {
  return (parseFloat(ITEM_TOTAL) + parseFloat(shippingAmount)).toFixed(2);
}

export async function POST(req: NextRequest) {
  try {
    const { optionId } = await req.json();
    const option = SHIPPING_OPTIONS.find((o) => o.id === optionId);

    if (!option) {
      return NextResponse.json({ error: 'INVALID_SHIPPING_OPTION' }, { status: 422 });
    }

    return NextResponse.json({
      shippingOptionId: option.id,
      newAmount: orderTotal(option.amount),
      currencyCode: 'USD',
    });
  } catch (error: any) {
    return NextResponse.json({ error: 'Failed to recalculate total.' }, { status: 500 });
  }
}
