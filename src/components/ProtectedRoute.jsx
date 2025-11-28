'use client';
import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
    const { user } = useAuth();
    const router = useRouter();
    console.log("ProtectedRoute: user is", user);

    useEffect(() => {
        if (!user) {
            console.log("ProtectedRoute: Redirecting to login");
            router.push('/login');
        }
    }, [user, router]);

    if (!user) {
        return null; // Or a loading spinner
    }

    return children;
};

export default ProtectedRoute;
