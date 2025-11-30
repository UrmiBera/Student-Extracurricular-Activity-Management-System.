import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Star, ThumbsUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import Header from '@/components/Header';

interface Feedback {
  id: string;
  name: string;
  email: string;
  category: string;
  message: string;
  date: string;
  likes: number;
  rating?: number;
}

// Mock feedback data - in real app, this would come from a database
const mockFeedbacks: Feedback[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    email: 'rahul.s@example.com',
    category: 'Suggestion',
    message: 'It would be great to have a mobile app version of EduConnect. The website is fantastic, but having a dedicated app would make it even more accessible.',
    date: '2025-11-28',
    likes: 24,
    rating: 5
  },
  {
    id: '2',
    name: 'Priya Patel',
    email: 'priya.p@example.com',
    category: 'General Feedback',
    message: 'Love the Activity Buddy Finder feature! I found two amazing friends who share my interest in photography. This platform has truly enhanced my college experience.',
    date: '2025-11-27',
    likes: 18,
    rating: 5
  },
  {
    id: '3',
    name: 'Arjun Reddy',
    email: 'arjun.r@example.com',
    category: 'Bug Report',
    message: 'Sometimes the notification count doesn\'t update immediately after viewing notifications. Minor issue but thought I should report it.',
    date: '2025-11-26',
    likes: 7,
    rating: 4
  },
  {
    id: '4',
    name: 'Meera Iyer',
    email: 'meera.i@example.com',
    category: 'Suggestion',
    message: 'Can we add a calendar view to see all our registered activities at a glance? That would help with scheduling.',
    date: '2025-11-25',
    likes: 31,
    rating: 4
  },
  {
    id: '5',
    name: 'Vikram Singh',
    email: 'vikram.s@example.com',
    category: 'General Feedback',
    message: 'The review system for activities is brilliant! It helps me decide which activities to join based on others\' experiences.',
    date: '2025-11-24',
    likes: 15,
    rating: 5
  }
];

export default function FeedbackView() {
  const [feedbacks, setFeedbacks] = useState(mockFeedbacks);
  const [likedFeedbacks, setLikedFeedbacks] = useState<Set<string>>(new Set());

  const handleLike = (feedbackId: string) => {
    if (likedFeedbacks.has(feedbackId)) {
      setLikedFeedbacks(prev => {
        const newSet = new Set(prev);
        newSet.delete(feedbackId);
        return newSet;
      });
      setFeedbacks(prev => prev.map(f => 
        f.id === feedbackId ? { ...f, likes: f.likes - 1 } : f
      ));
    } else {
      setLikedFeedbacks(prev => new Set(prev).add(feedbackId));
      setFeedbacks(prev => prev.map(f => 
        f.id === feedbackId ? { ...f, likes: f.likes + 1 } : f
      ));
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'Bug Report': return 'bg-destructive text-destructive-foreground';
      case 'Suggestion': return 'bg-primary text-primary-foreground';
      case 'General Feedback': return 'bg-success text-success-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 text-foreground">Community Feedback</h1>
          <p className="text-muted-foreground">See what others are saying about EduConnect</p>
        </div>

        <div className="grid gap-6">
          {feedbacks.map((feedback) => (
            <Card key={feedback.id} className="hover:shadow-hover transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {feedback.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-lg">{feedback.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{feedback.date}</p>
                    </div>
                  </div>
                  <Badge className={getCategoryColor(feedback.category)}>
                    {feedback.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-foreground mb-4">{feedback.message}</p>
                <div className="flex items-center gap-4">
                  {feedback.rating && (
                    <div className="flex items-center gap-1">
                      {Array.from({ length: feedback.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                      ))}
                    </div>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleLike(feedback.id)}
                    className={likedFeedbacks.has(feedback.id) ? 'text-primary' : ''}
                  >
                    <ThumbsUp className={`w-4 h-4 mr-2 ${likedFeedbacks.has(feedback.id) ? 'fill-primary' : ''}`} />
                    {feedback.likes}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}