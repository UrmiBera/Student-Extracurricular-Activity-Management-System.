import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ActivityCard } from '@/components/ActivityCard';
import { activities as initialActivities } from '@/data/activities';
import { Activity } from '@/types/activity';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft, Trophy, Calendar, Users, Search } from 'lucide-react';
import { toast } from 'sonner';
import Header from '@/components/Header';
import StudentRegistrationDialog, { StudentDetails } from '@/components/StudentRegistrationDialog';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [registeredActivities, setRegisteredActivities] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedActivity, setSelectedActivity] = useState<Activity | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    const searchFromUrl = searchParams.get('search');
    if (searchFromUrl) {
      setSearchQuery(searchFromUrl);
    }
  }, [searchParams]);

  const handleRegisterClick = (activity: Activity) => {
    setSelectedActivity(activity);
    setDialogOpen(true);
  };

  const handleRegister = (details: StudentDetails) => {
    if (selectedActivity) {
      setRegisteredActivities(prev => [...prev, selectedActivity.id]);
      toast.success(`Successfully registered for ${selectedActivity.title}!`, {
        description: `Welcome ${details.fullName}! Check your email for confirmation.`,
      });
      setDialogOpen(false);
      setSelectedActivity(null);
    }
  };

  const filteredActivities = initialActivities.filter(activity => {
    const matchesSearch = searchQuery.trim() === '' || 
      activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      activity.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesSearch;
  });

  const registeredItems = filteredActivities.filter(a => registeredActivities.includes(a.id));
  const sportsActivities = filteredActivities.filter(a => a.category === 'sports');
  const clubActivities = filteredActivities.filter(a => a.category === 'club');
  const eventActivities = filteredActivities.filter(a => a.category === 'event');

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Header */}
      <header className="bg-gradient-primary text-primary-foreground py-6">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => navigate('/')} 
                variant="ghost" 
                size="icon"
                className="text-primary-foreground hover:bg-primary-foreground/20"
              >
                <ArrowLeft className="h-5 w-5" />
              </Button>
              <h1 className="text-2xl md:text-3xl font-bold">Student Dashboard</h1>
            </div>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="container mx-auto px-4 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative max-w-2xl">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search activities by name, category, or description..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{registeredActivities.length}</p>
                <p className="text-sm text-muted-foreground">Registered Activities</p>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{initialActivities.length}</p>
                <p className="text-sm text-muted-foreground">Available Activities</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">
                  {initialActivities.reduce((sum, a) => sum + a.enrolled, 0)}
                </p>
                <p className="text-sm text-muted-foreground">Total Participants</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="all" className="space-y-6">
          <TabsList className="grid w-full grid-cols-5 lg:w-auto">
            <TabsTrigger value="all">All Activities</TabsTrigger>
            <TabsTrigger value="registered">My Activities</TabsTrigger>
            <TabsTrigger value="sports">Sports</TabsTrigger>
            <TabsTrigger value="clubs">Clubs</TabsTrigger>
            <TabsTrigger value="events">Events</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredActivities.map(activity => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onRegister={() => handleRegisterClick(activity)}
                  isRegistered={registeredActivities.includes(activity.id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="registered" className="space-y-6">
            {registeredItems.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {registeredItems.map(activity => (
                  <ActivityCard
                    key={activity.id}
                    activity={activity}
                    isRegistered={true}
                    showActions={false}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-card rounded-lg shadow-card">
                <Trophy className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-semibold mb-2">No registered activities yet</h3>
                <p className="text-muted-foreground">Browse and register for activities to get started!</p>
              </div>
            )}
          </TabsContent>

          <TabsContent value="sports" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sportsActivities.map(activity => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onRegister={() => handleRegisterClick(activity)}
                  isRegistered={registeredActivities.includes(activity.id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="clubs" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {clubActivities.map(activity => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onRegister={() => handleRegisterClick(activity)}
                  isRegistered={registeredActivities.includes(activity.id)}
                />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="events" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {eventActivities.map(activity => (
                <ActivityCard
                  key={activity.id}
                  activity={activity}
                  onRegister={() => handleRegisterClick(activity)}
                  isRegistered={registeredActivities.includes(activity.id)}
                />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {selectedActivity && (
        <StudentRegistrationDialog
          activity={selectedActivity}
          open={dialogOpen}
          onOpenChange={setDialogOpen}
          onRegister={handleRegister}
        />
      )}
    </div>
  );
}
