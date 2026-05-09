
import { getUserById, updateUser, deleteUser } from '../../../lib/store';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return new Response('Missing id', { status: 400 });
  }
  const user = getUserById(id);
  if (!user) {
    return new Response('User not found', { status: 404 });
  }
  return new Response(JSON.stringify(user), { status: 200 });
}

export async function PUT(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return new Response('Missing id', { status: 400 });
  }
  const user = getUserById(id);
  if (!user) {
    return new Response('User not found', { status: 404 });
  }
  const body = await request.json();
  updateUser(id, body);
  return new Response(JSON.stringify(user), { status: 200 });
}

export async function DELETE(request: Request) {
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  if (!id) {
    return new Response('Missing id', { status: 400 });
  }
  deleteUser(id);
  return new Response(null, { status: 204 });
}
