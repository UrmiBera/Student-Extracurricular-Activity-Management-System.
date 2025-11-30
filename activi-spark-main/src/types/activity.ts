export type ActivityCategory = 'sports' | 'club' | 'event';

export interface Activity {
  id: string;
  title: string;
  description: string;
  category: ActivityCategory;
  image: string;
  date: string;
  time: string;
  location: string;
  capacity: number;
  enrolled: number;
  instructor?: string;
}

export interface Registration {
  id: string;
  studentName: string;
  studentEmail: string;
  activityId: string;
  activityTitle: string;
  registeredAt: string;
}
