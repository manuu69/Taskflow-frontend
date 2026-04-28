export interface Task{
    id?: number;
    title: string;
  status: string;
  description: string;
  project?: {
        id: number;
        name: string;
        code: string;
    };
}