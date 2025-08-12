
'use client';

import { useState, useEffect } from 'react';
import type { Role } from '@/lib/types';
import { auth, db } from '@/lib/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';

export function useRole() {
  const [role, setRole] = useState<Role | null>(null);

  useEffect(() => {
    // First, try to get the role from localStorage for immediate UI updates
    try {
      const storedRole = localStorage.getItem('userRole') as Role | null;
      if (storedRole) {
        setRole(storedRole);
      }
    } catch (error) {
       console.error('Failed to access localStorage:', error);
    }
    
    // Then, set up a listener to get the authoritative role from Firebase
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDocRef = doc(db, 'users', user.uid);
        const userDoc = await getDoc(userDocRef);
        if (userDoc.exists()) {
          const userData = userDoc.data();
          const userRole = userData.role as Role;
          setRole(userRole);
          try {
             localStorage.setItem('userRole', userRole);
          } catch(e) {
             console.error('Failed to access localStorage:', e);
          }
        } else {
          // User exists in Auth but not in Firestore, log them out.
          setRole(null);
           try {
             localStorage.removeItem('userRole');
          } catch(e) {
             console.error('Failed to access localStorage:', e);
          }
        }
      } else {
        // No user is signed in.
        setRole(null);
         try {
             localStorage.removeItem('userRole');
          } catch(e) {
             console.error('Failed to access localStorage:', e);
          }
      }
    });

    // Cleanup subscription on unmount
    return () => unsubscribe();
  }, []);

  return role;
}
