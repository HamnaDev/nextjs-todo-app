import mongoose, { Schema, Document, Model } from 'mongoose';

export interface ITodo extends Document {
    title: string;
    description: string;
    image?: string;
    status: 'pending' | 'completed';
    userId: mongoose.Types.ObjectId;
    createdAt: Date;
    updatedAt: Date;
}

const TodoSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        description: { type: String, required: true },
        image: { type: String },
        status: {
            type: String,
            enum: ['pending', 'completed'],
            default: 'pending'
        },
        userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    },
    { timestamps: true }
);

const Todo: Model<ITodo> = mongoose.models.Todo || mongoose.model<ITodo>('Todo', TodoSchema);

export default Todo;
