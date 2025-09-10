import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Users } from 'lucide-react';

export default function ManageUsersPage() {
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl md:text-3xl font-bold font-heading tracking-tight">Manage Users</h2>
        <p className="mt-2 text-muted-foreground">
          Add, edit, and manage all users within your institution.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="h-6 w-6" />
            User Directory
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">A table of all users (instructors, staff, students) in the institution will be displayed here.</p>
        </CardContent>
      </Card>
    </div>
  );
}
