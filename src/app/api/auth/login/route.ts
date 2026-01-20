import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { comparePassword } from '@/lib/auth';
import { generateAccessToken, generateRefreshToken } from '@/lib/jwt';

export async function POST(req: Request) {
    try {
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json({ message: 'Missing credentials' }, { status: 400 });
        }

        await dbConnect();

        const user = await User.findOne({ email });
        if (!user || !user.password) {
            return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        }

        const isValid = await comparePassword(password, user.password);
        if (!isValid) {
            return NextResponse.json({ message: 'Invalid credentials' }, { status: 401 });
        }

        const payload = { userId: user._id, email: user.email, name: user.name };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        const response = NextResponse.json(
            {
                message: 'Login successful',
                user: { id: user._id, name: user.name, email: user.email, profileImage: user.profileImage }
            },
            { status: 200 }
        );

        response.cookies.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 15 * 60,
        });

        response.cookies.set('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 7 * 24 * 60 * 60,
        });

        return response;

    } catch (error: any) {
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
