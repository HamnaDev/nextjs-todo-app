import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export interface Todo {
    _id: string;
    title: string;
    description: string;
    image?: string;
    status: 'pending' | 'completed';
    createdAt: string;
}

interface TodoState {
    items: Todo[];
    loading: boolean;
    error: string | null;
}

const initialState: TodoState = {
    items: [],
    loading: false,
    error: null,
};

export const fetchTodos = createAsyncThunk('todos/fetch', async (_, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/todos');
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return data;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

export const addTodo = createAsyncThunk('todos/add', async (todo: { title: string; description: string; image?: string }, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/todos', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(todo),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return data;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

export const updateTodo = createAsyncThunk('todos/update', async ({ id, data }: { id: string; data: Partial<Todo> }, { rejectWithValue }) => {
    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data),
        });
        const res = await response.json();
        if (!response.ok) throw new Error(res.message);
        return res;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

export const deleteTodo = createAsyncThunk('todos/delete', async (id: string, { rejectWithValue }) => {
    try {
        const response = await fetch(`/api/todos/${id}`, { method: 'DELETE' });
        if (!response.ok) throw new Error('Failed to delete');
        return id;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

export const toggleTodoStatus = createAsyncThunk('todos/toggle', async ({ id, status }: { id: string; status: 'pending' | 'completed' }, { rejectWithValue }) => {
    try {
        const response = await fetch(`/api/todos/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status }),
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.message);
        return data;
    } catch (error: any) {
        return rejectWithValue(error.message);
    }
});

const todoSlice = createSlice({
    name: 'todos',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            // Fetch
            .addCase(fetchTodos.pending, (state) => { state.loading = true; })
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload as string;
            })
            // Add
            .addCase(addTodo.fulfilled, (state, action) => {
                state.items.unshift(action.payload);
            })
            // Delete
            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.items = state.items.filter(item => item._id !== action.payload);
            })
            // Update & Toggle
            .addCase(updateTodo.fulfilled, (state, action) => {
                const index = state.items.findIndex(item => item._id === action.payload._id);
                if (index !== -1) state.items[index] = action.payload;
            })
            .addCase(toggleTodoStatus.fulfilled, (state, action) => {
                const index = state.items.findIndex(item => item._id === action.payload._id);
                if (index !== -1) state.items[index] = action.payload;
            });
    },
});

export default todoSlice.reducer;
