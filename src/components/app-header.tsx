
'use client';

import { useSidebar } from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Bell, PanelLeft, LogOut, User, Settings, LifeBuoy, Video, MessageSquare, DollarSign, Megaphone, MessagesSquare, CheckCircle, Calendar, History, Award, Bot } from 'lucide-react';
import { useRouter } from 'next/navigation';
import React, { useEffect, useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ThemeToggle } from './theme-toggle';
import { LiveClassActions } from './live-class-actions';
import { ProfileContent } from './profile-content';
import { SettingsContent } from './settings-content';
import { SupportContent } from './support-content';
import Link from 'next/link';


export function AppHeader() {
  const { toggleSidebar, isMobile } = useSidebar();
  const router = useRouter();
  const [currentRole, setCurrentRole] = useState<string | null>(null);

  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isSettingsOpen, setSettingsOpen] = useState(false);
  const [isSupportOpen, setSupportOpen] = useState(false);

  useEffect(() => {
    const role = localStorage.getItem('userRole');
    setCurrentRole(role);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/');
  }

  const isInstructor = currentRole === 'Instructor';
  const isIndependentInstructor = currentRole === 'Independent Instructor';
  const isStudent = currentRole === 'Student';
  const isParent = currentRole === 'Parent';
  const isStaff = currentRole === 'Staff';
  
  const communicationPath = isInstructor 
    ? '/instructor/communication' 
    : isIndependentInstructor 
    ? '/independent-instructor/communication' 
    : isStudent 
    ? '/student/communication' 
    : isParent 
    ? '/parent/messages' 
    : '/staff/dashboard?view=tickets';

  const getMessageDropdownItems = () => {
      if (isParent) {
          return (
            <>
              <DropdownMenuItem onClick={() => router.push(communicationPath)}>
                  <div className="flex items-start gap-3">
                      <Avatar className="h-8 w-8 border">
                          <AvatarImage src="https://picsum.photos/seed/user1/100/100" />
                          <AvatarFallback>JD</AvatarFallback>
                      </Avatar>
                      <div>
                      <p className="font-medium text-sm">Jane Doe</p>
                      <p className="text-xs text-muted-foreground truncate">Alex's assignment is due Friday.</p>
                      </div>
                  </div>
              </DropdownMenuItem>
            </>
          )
      } else if (isStaff) {
          return (
               <DropdownMenuItem onClick={() => router.push(communicationPath)}>
                <MessagesSquare className="mr-2 h-4 w-4" />
                View Support Tickets
            </DropdownMenuItem>
          )
      }
      return (
         <>
            <DropdownMenuItem onClick={() => router.push(communicationPath)}>
                <MessagesSquare className="mr-2 h-4 w-4" />
                Direct Messages
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => router.push(communicationPath)}>
                <Megaphone className="mr-2 h-4 w-4" />
                Announcements
            </DropdownMenuItem>
         </>
      )
  }

  return (
    <>
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 md:px-6">
      {isMobile && !isStaff && (
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleSidebar}
          className="md:hidden"
        >
          <PanelLeft className="h-5 w-5" />
          <span className="sr-only">Toggle Sidebar</span>
        </Button>
      )}
      
      {isStaff ? (
        <Link href="/" className="flex items-center gap-2 font-bold text-lg font-heading">
          <Bot className="h-6 w-6 text-primary" />
          <span>Academix</span>
        </Link>
      ) : (
        <div className="flex-1"></div>
      )}

      <div className="ml-auto flex items-center gap-2">
        {(isInstructor || isIndependentInstructor) && <LiveClassActions />}

        {isStudent && (
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Video className="h-5 w-5" />
                <span className="sr-only">Live Classes</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Live Classes</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => router.push('/student/live-classes')}>
                <Calendar className="mr-2 h-4 w-4" />
                Upcoming
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => router.push('/student/live-classes?tab=past')}>
                <History className="mr-2 h-4 w-4" />
                Past Classes
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        )}

        {(isStudent || isInstructor || isIndependentInstructor || isParent || isStaff) && (
           <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                  <MessageSquare className="h-5 w-5"/>
                  <span className="absolute top-1 right-1 flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-primary text-primary-foreground text-[10px] items-center justify-center">{isParent ? '1' : '2'}</span>
                  </span>
                  <span className="sr-only">Messages</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Communication</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {getMessageDropdownItems()}
            </DropdownMenuContent>
        </DropdownMenu>
        )}
        
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full relative">
                    <Bell className="h-5 w-5"/>
                     <span className="absolute top-1 right-1 flex h-3 w-3">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-primary text-primary-foreground text-[10px] items-center justify-center">2</span>
                    </span>
                    <span className="sr-only">Notifications</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                {isParent ? (
                    <>
                        <DropdownMenuItem>
                            <div className="flex items-start gap-3">
                                <Award className="h-4 w-4 text-green-500 mt-1" />
                                <div>
                                <p className="font-medium text-sm">Alex earned a new badge!</p>
                                <p className="text-xs text-muted-foreground">15 minutes ago</p>
                                </div>
                            </div>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                            <div className="flex items-start gap-3">
                                <MessageSquare className="h-4 w-4 text-blue-500 mt-1" />
                                <div>
                                <p className="font-medium text-sm">New message from Jane Doe.</p>
                                <p className="text-xs text-muted-foreground">1 hour ago</p>
                                </div>
                            </div>
                        </DropdownMenuItem>
                    </>
                ) : (
                    <>
                        <DropdownMenuItem>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="h-4 w-4 text-green-500 mt-1" />
                            <div>
                            <p className="font-medium text-sm">New student enrolled!</p>
                            <p className="text-xs text-muted-foreground">2 minutes ago</p>
                            </div>
                        </div>
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                        <div className="flex items-start gap-3">
                            <DollarSign className="h-4 w-4 text-blue-500 mt-1" />
                            <div>
                            <p className="font-medium text-sm">Payout of $3,500.00 processed.</p>
                            <p className="text-xs text-muted-foreground">1 hour ago</p>
                            </div>
                        </div>
                        </DropdownMenuItem>
                    </>
                )}
            </DropdownMenuContent>
        </DropdownMenu>


        <ThemeToggle />

        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="User" />
                      <AvatarFallback>{currentRole ? currentRole.charAt(0) : 'U'}</AvatarFallback>
                    </Avatar>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
                <DropdownMenuLabel>{currentRole || 'My Account'}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                 <DropdownMenuItem onClick={() => isStaff ? setProfileOpen(true) : router.push('/profile')}>
                  <User className="mr-2 h-4 w-4" />
                  Profile
                </DropdownMenuItem>
                {currentRole === 'Independent Instructor' && (
                  <DropdownMenuItem onClick={() => router.push('/independent-instructor/billing')}>
                    <DollarSign className="mr-2 h-4 w-4" />
                    Billing
                  </DropdownMenuItem>
                )}
                <DropdownMenuItem onClick={() => isStaff ? setSettingsOpen(true) : router.push('/settings')}>
                  <Settings className="mr-2 h-4 w-4" />
                  Settings
                </DropdownMenuItem>
                 <DropdownMenuItem onClick={() => isStaff ? setSupportOpen(true) : router.push('/support')}>
                  <LifeBuoy className="mr-2 h-4 w-4" />
                  Support
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>

    {isStaff && (
      <>
        <Dialog open={isProfileOpen} onOpenChange={setProfileOpen}>
            <DialogContent>
                <ProfileContent />
            </DialogContent>
        </Dialog>
        <Dialog open={isSettingsOpen} onOpenChange={setSettingsOpen}>
            <DialogContent>
                <SettingsContent />
            </DialogContent>
        </Dialog>
        <Dialog open={isSupportOpen} onOpenChange={setSupportOpen}>
          <DialogContent>
             <SupportContent />
          </DialogContent>
        </Dialog>
      </>
    )}
    </>
  );
}
