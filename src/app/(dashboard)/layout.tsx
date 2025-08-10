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

export default function DashboardLayout({ children }: PropsWithChildren) {
  const [instituteName, setInstituteName] = useState('');
  const [institutePhoto, setInstitutePhoto] = useState('');

  useEffect(() => {
    try {
      const name = localStorage.getItem('instituteName');
      const photo = localStorage.getItem('institutePhoto');
      if (name) setInstituteName(name);
      if (photo) setInstitutePhoto(photo);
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
                <p className="text-muted-foreground">Welcome to your dashboard.</p>
              </div>
            </div>
          )}
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
