import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, MessageCircle, UserPlus } from 'lucide-react';
import Header from '@/components/Header';
import { activities } from '@/data/activities';
import { useToast } from '@/hooks/use-toast';

interface Buddy {
  id: string;
  name: string;
  year: string;
  department: string;
  interests: string[];
  bio: string;
  matchScore: number;
}

// Mock buddy data
const mockBuddies: Buddy[] = [
  {
    id: '1',
    name: 'Aditya Kapoor',
    year: '2nd Year',
    department: 'Computer Science',
    interests: ['Basketball Club', 'Coding Club', 'Robotics Workshop'],
    bio: 'Tech enthusiast and sports lover. Always up for a game or a hackathon!',
    matchScore: 95
  },
  {
    id: '2',
    name: 'Sneha Reddy',
    year: '3rd Year',
    department: 'Design',
    interests: ['Art Workshop', 'Photography Club', 'Cultural Festival'],
    bio: 'Creative soul passionate about visual arts and cultural events.',
    matchScore: 88
  },
  {
    id: '3',
    name: 'Rohan Patel',
    year: '1st Year',
    department: 'Business',
    interests: ['Debate Society', 'Entrepreneurship Cell', 'Music Band'],
    bio: 'Aspiring entrepreneur who loves public speaking and music.',
    matchScore: 82
  },
  {
    id: '4',
    name: 'Kavya Sharma',
    year: '2nd Year',
    department: 'Sports Science',
    interests: ['Soccer Practice', 'Yoga & Meditation', 'Badminton League'],
    bio: 'Fitness enthusiast dedicated to health and wellness.',
    matchScore: 79
  },
  {
    id: '5',
    name: 'Aryan Gupta',
    year: '3rd Year',
    department: 'Environmental Science',
    interests: ['Environmental Club', 'Photography Club', 'Cultural Festival'],
    bio: 'Nature lover and sustainability advocate.',
    matchScore: 75
  }
];

export default function ActivityBuddyFinder() {
  const [buddies] = useState(mockBuddies);
  const [connectedBuddies, setConnectedBuddies] = useState<Set<string>>(new Set());
  const { toast } = useToast();

  const handleConnect = (buddyId: string, buddyName: string) => {
    setConnectedBuddies(prev => new Set(prev).add(buddyId));
    toast({
      title: "Connection Request Sent!",
      description: `Your request to connect with ${buddyName} has been sent.`,
    });
  };

  const handleMessage = (buddyName: string) => {
    toast({
      title: "Chat Coming Soon!",
      description: `Messaging feature with ${buddyName} will be available soon.`,
    });
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <Users className="w-8 h-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Activity Buddy Finder</h1>
          </div>
          <p className="text-muted-foreground">Connect with students who share your interests and find activity partners!</p>
        </div>

        <div className="grid gap-6">
          {buddies.map((buddy) => (
            <Card key={buddy.id} className="hover:shadow-hover transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Avatar className="w-16 h-16">
                      <AvatarFallback className="bg-primary text-primary-foreground text-lg">
                        {buddy.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-xl">{buddy.name}</CardTitle>
                      <CardDescription>
                        {buddy.year} • {buddy.department}
                      </CardDescription>
                    </div>
                  </div>
                  <Badge className="bg-success text-success-foreground">
                    {buddy.matchScore}% Match
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-foreground">{buddy.bio}</p>
                
                <div>
                  <p className="text-sm font-semibold mb-2 text-foreground">Shared Interests:</p>
                  <div className="flex flex-wrap gap-2">
                    {buddy.interests.map((interest, idx) => (
                      <Badge key={idx} variant="outline" className="border-primary text-primary">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="flex gap-2 pt-2">
                  <Button
                    onClick={() => handleConnect(buddy.id, buddy.name)}
                    disabled={connectedBuddies.has(buddy.id)}
                    className="flex-1"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    {connectedBuddies.has(buddy.id) ? 'Connected' : 'Connect'}
                  </Button>
                  <Button
                    variant="outline"
                    onClick={() => handleMessage(buddy.name)}
                    className="flex-1"
                  >
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Message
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