import { NextResponse } from 'next/server';
import dbConnect from '@/lib/mongodb';
import User from '@/models/User';
import { hashPassword } from '@/lib/auth';
import { generateAccessToken, generateRefreshToken } from '@/lib/jwt';

export async function POST(req: Request) {
    try {
        const { name, email, password, profileImage } = await req.json();

        if (!name || !email || !password) {
            return NextResponse.json({ message: 'Missing required fields' }, { status: 400 });
        }

        await dbConnect();

        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return NextResponse.json({ message: 'User already exists' }, { status: 400 });
        }

        const hashedPassword = await hashPassword(password);

        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            profileImage,
        });

        const payload = { userId: user._id, email: user.email, name: user.name };
        const accessToken = generateAccessToken(payload);
        const refreshToken = generateRefreshToken(payload);

        const response = NextResponse.json(
            {
                message: 'User created successfully',
                user: { id: user._id, name: user.name, email: user.email, profileImage: user.profileImage }
            },
            { status: 201 }
        );

        response.cookies.set('accessToken', accessToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 15 * 60, // 15 mins
        });

        response.cookies.set('refreshToken', refreshToken, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            path: '/',
            maxAge: 7 * 24 * 60 * 60, // 7 days
        });

        return response;

    } catch (error: any) {
        return NextResponse.json({ message: error.message || 'Internal Server Error' }, { status: 500 });
    }
}
