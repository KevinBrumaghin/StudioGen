// Mock implementation of Firebase services to bypass module resolution errors
// and allow the application to run in environments where firebase package
// is not correctly installed or configured.

// Mock User Interface matching Firebase Auth User
export interface User {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
}

// Mock Auth State
let currentUser: User | null = null;
const authListeners: ((user: User | null) => void)[] = [];

// Mock Auth Service
export const auth = {
  get currentUser() { return currentUser; }
};

export const googleProvider = { providerId: 'google.com' };

export const signInWithPopup = async (authInstance: any, provider: any) => {
  // Simulate successful login with a demo user
  currentUser = {
    uid: 'mock-user-123',
    email: 'demo@studiogen.ai',
    displayName: 'Demo User',
    photoURL: null
  };
  
  // Persist mock session to localStorage
  try {
    localStorage.setItem('studiogen_mock_user', JSON.stringify(currentUser));
  } catch (e) {
    console.warn('LocalStorage not available for mock auth');
  }

  // Notify listeners
  authListeners.forEach(listener => listener(currentUser));
  
  return { user: currentUser };
};

export const signOut = async (authInstance: any) => {
  currentUser = null;
  try {
    localStorage.removeItem('studiogen_mock_user');
  } catch (e) {
    console.warn('LocalStorage not available for mock auth');
  }
  
  authListeners.forEach(listener => listener(null));
};

export const onAuthStateChanged = (authInstance: any, callback: (user: User | null) => void) => {
  // Check for persisted mock user on initialization
  if (!currentUser) {
    try {
      const stored = localStorage.getItem('studiogen_mock_user');
      if (stored) {
        currentUser = JSON.parse(stored);
      }
    } catch (e) {}
  }

  authListeners.push(callback);
  // Trigger callback immediately with current state
  callback(currentUser);
  
  // Return unsubscribe function
  return () => {
    const index = authListeners.indexOf(callback);
    if (index > -1) {
      authListeners.splice(index, 1);
    }
  };
};

// Mock Firestore Service
export const db = {};

export const doc = (dbInstance: any, collection: string, id: string) => {
  return { path: `${collection}/${id}`, id };
};

export const getDoc = async (ref: any) => {
  // Return a mock snapshot mimicking a registered "Pro" user if logged in
  return {
    exists: () => !!currentUser, // Only exists if we have a user
    data: () => ({
      email: currentUser?.email,
      displayName: currentUser?.displayName,
      generationCount: 0,
      plan: 'pro'
    })
  };
};

export const setDoc = async (ref: any, data: any) => {
  console.log('Mock Firestore setDoc:', ref.path, data);
  return;
};

export const updateDoc = async (ref: any, data: any) => {
  console.log('Mock Firestore updateDoc:', ref.path, data);
  return;
};

export const increment = (amount: number) => {
  return { type: 'increment', payload: amount };
};
