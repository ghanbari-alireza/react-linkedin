export type MediaType = "image" | "video" | "text";

export interface Question {
    id: number;
    type: MediaType;
    question: string;
    image?: string;
    video?: string;
    options: string[];
    correctAnswer: number;
    explanation: string;
}


