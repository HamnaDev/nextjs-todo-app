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

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUserId();
        if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        const body = await req.json();

        await dbConnect();
        const todo = await Todo.findOneAndUpdate(
            { _id: id, userId },
            { ...body },
            { new: true }
        );

        if (!todo) return NextResponse.json({ message: 'Todo not found' }, { status: 404 });

        return NextResponse.json(todo);
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUserId();
        if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { id } = await params;

        await dbConnect();
        const todo = await Todo.findOneAndDelete({ _id: id, userId });

        if (!todo) return NextResponse.json({ message: 'Todo not found' }, { status: 404 });

        return NextResponse.json({ message: 'Todo deleted' });
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}

export async function PATCH(req: Request, { params }: { params: Promise<{ id: string }> }) {
    try {
        const userId = await getUserId();
        if (!userId) return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });

        const { id } = await params;
        const { status } = await req.json(); // expect { status: 'completed' | 'pending' }

        await dbConnect();
        const todo = await Todo.findOneAndUpdate(
            { _id: id, userId },
            { status },
            { new: true }
        );

        if (!todo) return NextResponse.json({ message: 'Todo not found' }, { status: 404 });

        return NextResponse.json(todo);
    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
