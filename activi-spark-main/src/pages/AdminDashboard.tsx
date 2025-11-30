import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ActivityCard } from '@/components/ActivityCard';
import { activities as initialActivities } from '@/data/activities';
import { Activity } from '@/types/activity';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Plus, BarChart3, Users, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import Header from '@/components/Header';

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const handleEdit = (activity: Activity) => {
    toast.info(`Edit functionality for ${activity.title} coming soon!`);
  };

  const handleDelete = (activityId: string) => {
    const activity = activities.find(a => a.id === activityId);
    setActivities(prev => prev.filter(a => a.id !== activityId));
    toast.success(`Deleted ${activity?.title}`);
  };

  const handleAddNew = () => {
    toast.info('Add new activity form coming soon!');
  };

  const totalEnrollments = activities.reduce((sum, a) => sum + a.enrolled, 0);
  const totalCapacity = activities.reduce((sum, a) => sum + a.capacity, 0);
  const averageOccupancy = ((totalEnrollments / totalCapacity) * 100).toFixed(1);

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
              <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
            </div>
            <Button 
              onClick={handleAddNew}
              className="bg-accent hover:bg-accent/90 text-accent-foreground"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
          </div>
        </div>
      </header>

      {/* Stats */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{activities.length}</p>
                <p className="text-sm text-muted-foreground">Total Activities</p>
              </div>
            </div>
          </div>
          
          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-success/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{totalEnrollments}</p>
                <p className="text-sm text-muted-foreground">Total Enrollments</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-accent" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{averageOccupancy}%</p>
                <p className="text-sm text-muted-foreground">Avg. Occupancy</p>
              </div>
            </div>
          </div>

          <div className="bg-card p-6 rounded-lg shadow-card border border-border">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{totalCapacity}</p>
                <p className="text-sm text-muted-foreground">Total Capacity</p>
              </div>
            </div>
          </div>
        </div>

        {/* Activities List */}
        <div className="mb-6">
          <h2 className="text-2xl font-bold mb-4 text-foreground">Manage Activities</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map(activity => (
            <ActivityCard
              key={activity.id}
              activity={activity}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>

        {activities.length === 0 && (
          <div className="text-center py-12 bg-card rounded-lg shadow-card">
            <Calendar className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
            <h3 className="text-xl font-semibold mb-2">No activities yet</h3>
            <p className="text-muted-foreground mb-4">Create your first activity to get started!</p>
            <Button onClick={handleAddNew} className="bg-accent hover:bg-accent/90">
              <Plus className="w-4 h-4 mr-2" />
              Add Activity
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
