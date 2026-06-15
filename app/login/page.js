'use client';
import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const LoginPage = () => {
  const router = useRouter();
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);

  const handleCredentialResponse = async (response) => {
    console.log("Google Token:", response.credential);
    
    try {
      const res = await fetch('/api/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: response.credential })
      });
      
      const data = await res.json();
      console.log('Backend response:', data);
      
      if (data.success) {
        localStorage.setItem('user', JSON.stringify(data.user));
        localStorage.setItem('isLoggedIn', 'true');
        router.push('/DashBoard');
      }
    } catch (error) {
      console.error('Login error:', error);
    }
  };

  useEffect(() => {
    // Check if Google script is loaded
    const checkGoogle = setInterval(() => {
      if (typeof window.google !== 'undefined') {
        setIsGoogleLoaded(true);
        clearInterval(checkGoogle);
        
        // Initialize Google Sign-In
        window.google.accounts.id.initialize({
          client_id: "316477215129-fd6pqfpljbhs1c18jbhhlsmjbthm1ajs.apps.googleusercontent.com",
          callback: handleCredentialResponse,
        });
        
        // Render the button
        window.google.accounts.id.renderButton(
          document.getElementById("googleButton"),
          { 
            theme: "outline", 
            size: "large",
            text: "continue_with",
            shape: "rectangular",
            width: "250"
          }
        );
        
        // Show One Tap prompt
        window.google.accounts.id.prompt();
      }
    }, 100);
    
    return () => clearInterval(checkGoogle);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-96 text-center border border-gray-700">
        <h1 className="text-2xl font-bold mb-6">Login with Google</h1>
        
        {!isGoogleLoaded && (
          <div className="text-gray-500 mb-4">Loading Google Sign-In...</div>
        )}
        
        <div id="googleButton" className="flex justify-center"></div>
        
        <div className="mt-6 text-sm text-gray-500">
          Secure login with your Google account
        </div>
      </div>
    </div>
  );
};

export default LoginPage;