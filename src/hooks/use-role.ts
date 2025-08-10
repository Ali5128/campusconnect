'use client';

import { useState, useEffect } from 'react';
import type { Role } from '@/lib/types';

export function useRole() {
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    try {
      const storedRole = localStorage.getItem('userRole') as Role | null;
      if (storedRole) {
        setRole(storedRole);
      }
    } catch (error) {
      console.error('Failed to access localStorage:', error);
    }
  }, []);

  return role;
}
