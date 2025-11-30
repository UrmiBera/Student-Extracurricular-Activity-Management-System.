import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useNavigate } from 'react-router-dom';
import { Users, Shield, Trophy, Calendar, BookOpen } from 'lucide-react';
import heroImage from '@/assets/hero-students.jpg';
import Header from '@/components/Header';

export default function Index() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src={heroImage}
            alt="Students in extracurricular activities"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-hero opacity-80" />
        </div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-3xl text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Your Gateway to Campus Life
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-white/90">
              Discover clubs, join sports teams, attend events, and make the most of your college experience.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => navigate('/student')}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 hover:shadow-lg transition-all text-lg px-8 py-6"
              >
                <Users className="w-5 h-5 mr-2" />
                Student Portal
              </Button>
              <Button 
                onClick={() => navigate('/admin')}
                size="lg"
                className="bg-white/10 backdrop-blur-sm border-2 border-white text-white hover:bg-white hover:text-primary hover:shadow-lg transition-all text-lg px-8 py-6"
              >
                <Shield className="w-5 h-5 mr-2" />
                Admin Portal
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Why Join Our Platform?</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage and participate in campus activities, all in one place.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="p-8 hover:shadow-hover transition-all duration-300 border border-border">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mb-6">
                <Trophy className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">Diverse Activities</h3>
              <p className="text-muted-foreground">
                From sports teams to music clubs, discover activities that match your interests and passions.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-hover transition-all duration-300 border border-border">
              <div className="w-16 h-16 bg-accent/10 rounded-lg flex items-center justify-center mb-6">
                <Calendar className="w-8 h-8 text-accent" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">Easy Registration</h3>
              <p className="text-muted-foreground">
                Sign up for activities with just a few clicks. Track your participation and manage your schedule.
              </p>
            </Card>

            <Card className="p-8 hover:shadow-hover transition-all duration-300 border border-border">
              <div className="w-16 h-16 bg-success/10 rounded-lg flex items-center justify-center mb-6">
                <BookOpen className="w-8 h-8 text-success" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-card-foreground">Stay Updated</h3>
              <p className="text-muted-foreground">
                Get instant notifications about new activities, schedule changes, and upcoming events.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* About KL University Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold mb-4 text-foreground">About KL University</h2>
              <p className="text-xl text-muted-foreground">
                Empowering Students Through Excellence in Education and Innovation
              </p>
            </div>
            
            <div className="bg-card rounded-lg p-8 shadow-sm border border-border mb-8">
              <p className="text-lg text-foreground mb-6 leading-relaxed">
                Koneru Lakshmaiah Education Foundation (KL University) is a deemed-to-be university located in Vaddeswaram, Andhra Pradesh. 
                Established with a vision to provide world-class education, KL University has grown to become one of India's premier institutions, 
                offering diverse programs across engineering, management, sciences, and humanities.
              </p>
              <p className="text-lg text-foreground leading-relaxed">
                With state-of-the-art infrastructure, experienced faculty, and a commitment to holistic development, KL University nurtures 
                innovation, research, and creativity. Our vibrant campus life includes numerous extracurricular activities, clubs, and events 
                that help students develop leadership skills, teamwork, and lifelong friendships.
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-4xl font-bold text-primary mb-2">30+</div>
                <div className="text-sm text-muted-foreground">Departments</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-4xl font-bold text-accent mb-2">20,000+</div>
                <div className="text-sm text-muted-foreground">Students</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-4xl font-bold text-success mb-2">150+</div>
                <div className="text-sm text-muted-foreground">Clubs & Activities</div>
              </div>
              <div className="text-center p-6 bg-card rounded-lg border border-border">
                <div className="text-4xl font-bold text-primary mb-2">NAAC A+</div>
                <div className="text-sm text-muted-foreground">Accreditation</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-primary">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6 text-white">
            Ready to Get Involved?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Join thousands of students making the most of their college experience through extracurricular activities.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button 
              onClick={() => navigate('/auth')}
              size="lg"
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6"
            >
              Login / Sign Up
            </Button>
            <Button 
              onClick={() => navigate('/student')}
              size="lg"
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary text-lg px-8 py-6"
            >
              Explore Activities
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
