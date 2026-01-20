import { NextResponse } from 'next/server';
import { verifyAccessToken } from '@/lib/jwt';
import { cookies } from 'next/headers';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';

export async function GET(req: Request) {
    try {
        const cookieStore = await cookies();
        const token = cookieStore.get('accessToken')?.value;

        if (!token) {
            return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
        }

        const decoded: any = verifyAccessToken(token);
        if (!decoded || !decoded.userId) {
            return NextResponse.json({ message: 'Invalid Token' }, { status: 401 });
        }

        await dbConnect();
        const user = await User.findById(decoded.userId).select('-password');

        if (!user) {
            return NextResponse.json({ message: 'User not found' }, { status: 404 });
        }

        return NextResponse.json({
            id: user._id,
            name: user.name,
            email: user.email,
            profileImage: user.profileImage
        });

    } catch (error: any) {
        return NextResponse.json({ message: error.message }, { status: 500 });
    }
}
