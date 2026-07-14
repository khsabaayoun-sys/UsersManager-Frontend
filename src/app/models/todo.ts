export interface ToDo {
    id: number;
    userId: number;
    categoryId?: number | null;
    title: string;
    description: string;
    isCompleted: boolean;
    createdAt?: string;
    dueDate?: string;
    priority?: string;
}