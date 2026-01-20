import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import Todo from '@/models/Todo';
import { verifyAccessToken } from '@/lib/jwt';
import { cookies } from 'next/headers';

async function getUserId() {
    const cookieStore = await cookies();
    const token = cookieStore.get('accessToken')?.value;
    if (!token) return null;

    const decoded: any = verifyAccessToken(token);
    return decoded?.userId || null;
}

export async function GET(req: Request) {
    try {
        const userId = await getUserId();
        if (!userId) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        await dbConnect();
        const todos = await Todo.find({ userId }).sort({ createdAt: -1 });

        return NextResponse.json(todos);
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function POST(req: Request) {
    try {
        const userId = await getUserId();
        if (!userId) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const { title, description, image } = await req.json();

        if (!title || !description) {
            return NextResponse.json({ message: 'Title and description required' }, { status: 400 });
        }

        await dbConnect();
        const todo = await Todo.create({
            title,
            description,
            image,
            userId,
            status: 'pending',
        });

        return NextResponse.json(todo, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
