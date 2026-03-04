export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  students: number;
}

export interface Enrollment {
  id: number;
  user_email: string;
  course_id: number;
  enrolled_at: string;
}
