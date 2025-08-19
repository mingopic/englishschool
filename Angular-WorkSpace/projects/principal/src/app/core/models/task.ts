export interface Task {
  taskId: number;
  leasonId: number;
  name: string;
  description: string;
  isQuiz: boolean;
  quizContentJson?: string; // JSON con contenido HTML para quiz
  insertedDate: Date;
  active: boolean;
}