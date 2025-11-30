import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Bell, Search, Home, Users, Shield, MessageSquare, UserPlus, MessageCircleHeart, LogIn } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';

export default function Header() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    name: '',
    email: '',
    category: '',
    message: ''
  });
  const [notifications] = useState([
    { id: 1, title: 'New Sports Activity', message: 'Basketball tournament registration is now open!', time: '2 hours ago', unread: true },
    { id: 2, title: 'Event Reminder', message: 'Music Club meeting tomorrow at 3 PM', time: '5 hours ago', unread: true },
    { id: 3, title: 'Registration Confirmed', message: 'You are registered for Tech Workshop', time: '1 day ago', unread: false },
  ]);

  const unreadCount = notifications.filter(n => n.unread).length;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/student?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleFeedbackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackData.name || !feedbackData.email || !feedbackData.category || !feedbackData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill in all fields",
        variant: "destructive"
      });
      return;
    }
    
    // Here you would typically send the feedback to your backend
    toast({
      title: "Feedback Submitted",
      description: "Thank you for your feedback! We'll review it soon.",
    });
    
    setFeedbackData({ name: '', email: '', category: '', message: '' });
    setFeedbackOpen(false);
  };

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button 
            onClick={() => navigate('/')}
            className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent hover:opacity-80 transition-opacity"
          >
            EduConnect
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/')}
              className="gap-2"
            >
              <Home className="w-4 h-4" />
              Home
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/student')}
              className="gap-2"
            >
              <Users className="w-4 h-4" />
              Student Portal
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/admin')}
              className="gap-2"
            >
              <Shield className="w-4 h-4" />
              Admin
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/buddy-finder')}
              className="gap-2"
            >
              <UserPlus className="w-4 h-4" />
              Find Buddies
            </Button>
            <Button 
              variant="ghost" 
              onClick={() => navigate('/feedback')}
              className="gap-2"
            >
              <MessageCircleHeart className="w-4 h-4" />
              View Feedback
            </Button>
            <Button 
              variant="default" 
              onClick={() => navigate('/auth')}
              className="gap-2"
            >
              <LogIn className="w-4 h-4" />
              Login
            </Button>

            {/* Feedback Dialog */}
            <Dialog open={feedbackOpen} onOpenChange={setFeedbackOpen}>
              <DialogTrigger asChild>
                <Button variant="ghost" className="gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Feedback
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-md">
                <DialogHeader>
                  <DialogTitle>Send Feedback</DialogTitle>
                  <DialogDescription>
                    Help us improve EduConnect by sharing your thoughts
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleFeedbackSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={feedbackData.name}
                      onChange={(e) => setFeedbackData({ ...feedbackData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="your.email@example.com"
                      value={feedbackData.email}
                      onChange={(e) => setFeedbackData({ ...feedbackData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="category">Category</Label>
                    <Select value={feedbackData.category} onValueChange={(value) => setFeedbackData({ ...feedbackData, category: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="bug">Bug Report</SelectItem>
                        <SelectItem value="suggestion">Suggestion</SelectItem>
                        <SelectItem value="general">General Feedback</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      placeholder="Tell us what's on your mind..."
                      value={feedbackData.message}
                      onChange={(e) => setFeedbackData({ ...feedbackData, message: e.target.value })}
                      rows={5}
                    />
                  </div>
                  <div className="flex gap-2 justify-end">
                    <Button type="button" variant="outline" onClick={() => setFeedbackOpen(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Submit Feedback</Button>
                  </div>
                </form>
              </DialogContent>
            </Dialog>

            {/* Search Dialog */}
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Search className="w-5 h-5" />
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Search Activities</DialogTitle>
                  <DialogDescription>
                    Search for clubs, sports, and events
                  </DialogDescription>
                </DialogHeader>
                <form onSubmit={handleSearch} className="flex gap-2">
                  <Input
                    placeholder="Search activities..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1"
                  />
                  <Button type="submit">Search</Button>
                </form>
              </DialogContent>
            </Dialog>

            {/* Notifications */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <Badge 
                      variant="destructive" 
                      className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                    >
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Notifications</SheetTitle>
                  <SheetDescription>
                    Stay updated with your activities
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-6 space-y-4">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 rounded-lg border ${
                        notification.unread ? 'bg-primary/5 border-primary/20' : 'bg-card border-border'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-1">
                        <h4 className="font-semibold text-sm">{notification.title}</h4>
                        {notification.unread && (
                          <Badge variant="default" className="text-xs">New</Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>
                      <span className="text-xs text-muted-foreground">{notification.time}</span>
                    </div>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </nav>

          {/* Mobile Menu */}
          <Sheet>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle>Menu</SheetTitle>
              </SheetHeader>
              <nav className="flex flex-col gap-4 mt-6">
                <Button variant="ghost" onClick={() => navigate('/')} className="justify-start gap-2">
                  <Home className="w-4 h-4" />
                  Home
                </Button>
                <Button variant="ghost" onClick={() => navigate('/student')} className="justify-start gap-2">
                  <Users className="w-4 h-4" />
                  Student Portal
                </Button>
                <Button variant="ghost" onClick={() => navigate('/admin')} className="justify-start gap-2">
                  <Shield className="w-4 h-4" />
                  Admin
                </Button>
                <Button variant="ghost" onClick={() => navigate('/buddy-finder')} className="justify-start gap-2">
                  <UserPlus className="w-4 h-4" />
                  Find Buddies
                </Button>
                <Button variant="ghost" onClick={() => navigate('/feedback')} className="justify-start gap-2">
                  <MessageCircleHeart className="w-4 h-4" />
                  View Feedback
                </Button>
                <Button variant="ghost" onClick={() => setFeedbackOpen(true)} className="justify-start gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Submit Feedback
                </Button>
                <Button variant="default" onClick={() => navigate('/auth')} className="justify-start gap-2">
                  <LogIn className="w-4 h-4" />
                  Login
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
