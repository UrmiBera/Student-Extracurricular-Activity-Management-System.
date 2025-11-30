import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Activity } from '@/types/activity';

interface StudentRegistrationDialogProps {
  activity: Activity;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onRegister: (details: StudentDetails) => void;
}

export interface StudentDetails {
  fullName: string;
  email: string;
  phone: string;
  studentId: string;
  year: string;
  department: string;
  experience: string;
  motivation: string;
}

export default function StudentRegistrationDialog({
  activity,
  open,
  onOpenChange,
  onRegister,
}: StudentRegistrationDialogProps) {
  const [details, setDetails] = useState<StudentDetails>({
    fullName: '',
    email: '',
    phone: '',
    studentId: '',
    year: '',
    department: '',
    experience: '',
    motivation: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onRegister(details);
    setDetails({
      fullName: '',
      email: '',
      phone: '',
      studentId: '',
      year: '',
      department: '',
      experience: '',
      motivation: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Register for {activity.title}</DialogTitle>
          <DialogDescription>
            Please fill in your details to complete the registration
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  required
                  value={details.fullName}
                  onChange={(e) => setDetails({ ...details, fullName: e.target.value })}
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="studentId">Student ID *</Label>
                <Input
                  id="studentId"
                  required
                  value={details.studentId}
                  onChange={(e) => setDetails({ ...details, studentId: e.target.value })}
                  placeholder="STU12345"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={details.email}
                  onChange={(e) => setDetails({ ...details, email: e.target.value })}
                  placeholder="john@university.edu"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={details.phone}
                  onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                  placeholder="+1 234 567 8900"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="year">Academic Year *</Label>
                <Select value={details.year} onValueChange={(value) => setDetails({ ...details, year: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select year" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">First Year</SelectItem>
                    <SelectItem value="2">Second Year</SelectItem>
                    <SelectItem value="3">Third Year</SelectItem>
                    <SelectItem value="4">Fourth Year</SelectItem>
                    <SelectItem value="graduate">Graduate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="department">Department *</Label>
                <Input
                  id="department"
                  required
                  value={details.department}
                  onChange={(e) => setDetails({ ...details, department: e.target.value })}
                  placeholder="Computer Science"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="experience">Previous Experience (Optional)</Label>
              <Textarea
                id="experience"
                value={details.experience}
                onChange={(e) => setDetails({ ...details, experience: e.target.value })}
                placeholder="Share any relevant experience or skills..."
                rows={3}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="motivation">Why do you want to join? *</Label>
              <Textarea
                id="motivation"
                required
                value={details.motivation}
                onChange={(e) => setDetails({ ...details, motivation: e.target.value })}
                placeholder="Tell us why you're interested in this activity..."
                rows={3}
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit">Complete Registration</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
