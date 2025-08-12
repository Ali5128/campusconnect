'use client';
import type { PropsWithChildren } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from '@/components/ui/sidebar';
import { DashboardSidebar } from '@/components/dashboard-sidebar';
import { DashboardHeader } from '@/components/dashboard-header';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Phone } from 'lucide-react';

export default function DashboardLayout({ children }: PropsWithChildren) {
  const [instituteName, setInstituteName] = useState('');
  const [institutePhoto, setInstitutePhoto] = useState('');
  const [adminContact, setAdminContact] = useState('');

  useEffect(() => {
    try {
      const name = localStorage.getItem('instituteName');
      const photo = localStorage.getItem('institutePhoto');
      const contact = localStorage.getItem('adminContactNumber');
      if (name) setInstituteName(name);
      if (photo) setInstitutePhoto(photo);
      if (contact) setAdminContact(contact);
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
  }, []);

  return (
    <SidebarProvider>
      <DashboardSidebar />
      <SidebarInset>
        <DashboardHeader />
        <main className="p-4 lg:p-6">
          {instituteName && (
            <div className="mb-6 flex items-center gap-4 rounded-lg border bg-card p-4">
              {institutePhoto && (
                <Image
                  src={institutePhoto}
                  alt="Institute Logo"
                  width={64}
                  height={64}
                  className="rounded-md object-cover"
                  data-ai-hint="logo"
                />
              )}
              <div>
                <h2 className="text-2xl font-bold tracking-tight">
                  {instituteName}
                </h2>
                <div className="flex items-center gap-4">
                    <p className="text-muted-foreground">Welcome to your dashboard.</p>
                    {adminContact && (
                        <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
                            <Phone className="h-4 w-4"/>
                            <span>Admin Contact: {adminContact}</span>
                        </div>
                    )}
                </div>
              </div>
            </div>
          )}
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
