import { prisma } from '@/lib/prisma';
import { NextResponse } from 'next/server';

export async function GET() {
  try {
    const items = await prisma.item.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });

    const itemsWithStatus = items.map((item) => ({
      ...item,
      stockStatus:
        item.quantity === 0
          ? 'Out of Stock'
          : item.quantity < 10
          ? 'Low Stock'
          : 'In Stock',
    }));

    return NextResponse.json(itemsWithStatus);
  } catch (error) {
    console.error('Error fetching items:', error);
    return NextResponse.json(
      { error: 'Failed to fetch items' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { name, sku, quantity } = body;

    if (!name || !sku) {
      return NextResponse.json(
        { error: 'Name and SKU are required' },
        { status: 400 }
      );
    }

    const qty = parseInt(quantity);
    if (isNaN(qty) || qty < 0) {
      return NextResponse.json(
        { error: 'Quantity must be a non-negative number' },
        { status: 400 }
      );
    }

    const existingItem = await prisma.item.findUnique({
      where: { sku },
    });

    if (existingItem) {
      return NextResponse.json(
        { error: 'An item with this SKU already exists.' },
        { status: 400 }
      );
    }

    const newItem = await prisma.item.create({
      data: {
        name,
        sku,
        quantity: qty,
      },
    });

    const itemWithStatus = {
      ...newItem,
      stockStatus:
        newItem.quantity === 0
          ? 'Out of Stock'
          : newItem.quantity < 10
          ? 'Low Stock'
          : 'In Stock',
    };

    return NextResponse.json(itemWithStatus, { status: 201 });
  } catch (error) {
    console.error('Error creating item:', error);
    return NextResponse.json(
      { error: 'Failed to add item.' },
      { status: 500 }
    );
  }
}
