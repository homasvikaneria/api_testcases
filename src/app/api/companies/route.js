// test-case/src/app/api/companies/route.js
import clientPromise from '../../lib/mongodb';
import { NextResponse } from 'next/server';

export async function GET(request) {
  try {
    const client = await clientPromise;

    // Use the correct DB and collection
    const db = client.db('test'); // explicitly select the "test" database
    const coll = db.collection('companies'); // explicitly select the "companies" collection

    // Fetch all companies without filters, limit, or skip
    const items = await coll.find({}).toArray();
    
    return NextResponse.json({ count: items.length, items }, { status: 200 });
  } catch (err) {
    console.error('GET /api/companies error:', err);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
