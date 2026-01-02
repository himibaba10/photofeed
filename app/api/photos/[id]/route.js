import { getPhotoById } from '@/lib/image-data';
import { NextResponse } from 'next/server';

export async function GET(_request, { params: { id } }) {
  const photo = getPhotoById(id);
  return NextResponse.json(photo);
}
