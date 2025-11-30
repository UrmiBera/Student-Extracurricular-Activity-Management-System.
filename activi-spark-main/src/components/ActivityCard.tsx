import { Activity } from '@/types/activity';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock, MapPin, Users, Star } from 'lucide-react';
import { activityReviews } from '@/data/reviews';

interface ActivityCardProps {
  activity: Activity;
  onRegister?: (activityId: string) => void;
  isRegistered?: boolean;
  showActions?: boolean;
  onEdit?: (activity: Activity) => void;
  onDelete?: (activityId: string) => void;
}

const categoryColors = {
  sports: 'bg-accent text-accent-foreground',
  club: 'bg-primary text-primary-foreground',
  event: 'bg-success text-success-foreground',
};

export const ActivityCard = ({ 
  activity, 
  onRegister, 
  isRegistered = false, 
  showActions = true,
  onEdit,
  onDelete 
}: ActivityCardProps) => {
  const spotsLeft = activity.capacity - activity.enrolled;
  const isAlmostFull = spotsLeft <= 5;
  
  // Calculate average rating
  const reviews = activityReviews.filter(r => r.activityId === activity.id);
  const avgRating = reviews.length > 0 
    ? reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length 
    : 0;

  return (
    <Card className="overflow-hidden hover:shadow-hover transition-all duration-300 group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={activity.image} 
          alt={activity.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <Badge className={`absolute top-4 right-4 ${categoryColors[activity.category]}`}>
          {activity.category.toUpperCase()}
        </Badge>
      </div>
      
      <div className="p-6">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-xl font-bold text-card-foreground">{activity.title}</h3>
          {avgRating > 0 && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 fill-accent text-accent" />
              <span className="text-sm font-semibold">{avgRating.toFixed(1)}</span>
              <span className="text-xs text-muted-foreground">({reviews.length})</span>
            </div>
          )}
        </div>
        <p className="text-muted-foreground mb-4 line-clamp-2">{activity.description}</p>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center text-sm text-muted-foreground">
            <Calendar className="w-4 h-4 mr-2" />
            {activity.date}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Clock className="w-4 h-4 mr-2" />
            {activity.time}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <MapPin className="w-4 h-4 mr-2" />
            {activity.location}
          </div>
          <div className="flex items-center text-sm text-muted-foreground">
            <Users className="w-4 h-4 mr-2" />
            {activity.enrolled}/{activity.capacity} enrolled
            {isAlmostFull && <span className="ml-2 text-accent font-semibold">Almost Full!</span>}
          </div>
        </div>

        {activity.instructor && (
          <p className="text-sm text-muted-foreground mb-4">
            Instructor: <span className="font-semibold">{activity.instructor}</span>
          </p>
        )}

        {showActions && (
          <div className="flex gap-2">
            {onRegister && (
              <Button 
                onClick={() => onRegister(activity.id)}
                disabled={isRegistered || spotsLeft === 0}
                className="flex-1"
                variant={isRegistered ? "secondary" : "default"}
              >
                {isRegistered ? 'Registered' : spotsLeft === 0 ? 'Full' : 'Register'}
              </Button>
            )}
            {onEdit && (
              <Button onClick={() => onEdit(activity)} variant="outline">
                Edit
              </Button>
            )}
            {onDelete && (
              <Button onClick={() => onDelete(activity.id)} variant="destructive">
                Delete
              </Button>
            )}
          </div>
        )}
      </div>
    </Card>
  );
};
