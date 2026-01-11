'use client';

import {
    createContext,
    useContext,
    useState,
    useEffect,
    ReactNode,
    useCallback,
} from 'react';
import {
    User as FirebaseUser,
    onAuthStateChanged,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signInWithPopup,
    signOut,
    updateProfile,
} from 'firebase/auth';
import {
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp,
} from 'firebase/firestore';
import { auth, googleProvider, db, isFirebaseConfigured } from '@/lib/firebase/config';
import { User, UserPreferences } from '@/types';

interface AuthContextType {
    user: User | null;
    firebaseUser: FirebaseUser | null;
    loading: boolean;
    error: string | null;
    login: (email: string, password: string) => Promise<void>;
    register: (data: RegisterData) => Promise<void>;
    loginWithGoogle: () => Promise<void>;
    logout: () => Promise<void>;
    updateUserProfile: (data: Partial<User>) => Promise<void>;
    clearError: () => void;
}

interface RegisterData {
    name: string;
    email: string;
    password: string;
    phone: string;
    location: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}

const defaultPreferences: UserPreferences = {
    notifications: true,
    emailUpdates: true,
    preferredSessionTypes: [],
    preferredLocations: [],
};

// Create user object from Firebase user (without Firestore)
const createUserFromFirebase = (fbUser: FirebaseUser): User => ({
    uid: fbUser.uid,
    name: fbUser.displayName || '',
    email: fbUser.email || '',
    phone: fbUser.phoneNumber || '',
    location: '',
    role: 'user',
    preferences: defaultPreferences,
    badges: [],
    createdAt: new Date(),
    updatedAt: new Date(),
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [firebaseUser, setFirebaseUser] = useState<FirebaseUser | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Fetch user data from Firestore (with fallback)
    const fetchUserData = useCallback(async (fbUser: FirebaseUser): Promise<User> => {
        // Try to get from Firestore, but fallback to Firebase user data
        try {
            const userDoc = await getDoc(doc(db, 'users', fbUser.uid));
            if (userDoc.exists()) {
                const data = userDoc.data();
                return {
                    uid: fbUser.uid,
                    name: data.name || fbUser.displayName || '',
                    email: data.email || fbUser.email || '',
                    phone: data.phone || '',
                    location: data.location || '',
                    role: data.role || 'user',
                    preferences: data.preferences || defaultPreferences,
                    badges: data.badges || [],
                    createdAt: data.createdAt?.toDate() || new Date(),
                    updatedAt: data.updatedAt?.toDate() || new Date(),
                };
            }
        } catch (err) {
            console.warn('Firestore not available, using Firebase Auth data:', err);
        }

        // Fallback: create user from Firebase Auth data
        return createUserFromFirebase(fbUser);
    }, []);

    // Create user document in Firestore (non-blocking)
    const createUserDocument = async (
        uid: string,
        data: Partial<User>
    ): Promise<void> => {
        try {
            await setDoc(doc(db, 'users', uid), {
                ...data,
                role: 'user',
                preferences: defaultPreferences,
                badges: [],
                createdAt: serverTimestamp(),
                updatedAt: serverTimestamp(),
            });
        } catch (err) {
            console.warn('Could not save to Firestore:', err);
            // Don't throw - continue without Firestore
        }
    };

    // Listen to auth state changes
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, async (fbUser) => {
            setFirebaseUser(fbUser);
            if (fbUser) {
                const userData = await fetchUserData(fbUser);
                setUser(userData);
            } else {
                setUser(null);
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, [fetchUserData]);

    // Login with email/password
    const login = async (email: string, password: string) => {
        try {
            setError(null);
            setLoading(true);
            await signInWithEmailAndPassword(auth, email, password);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Login failed';
            setError(message);
            setLoading(false);
            throw err;
        }
    };

    // Register new user
    const register = async (data: RegisterData) => {
        try {
            setError(null);
            setLoading(true);
            const result = await createUserWithEmailAndPassword(
                auth,
                data.email,
                data.password
            );

            // Update display name
            await updateProfile(result.user, { displayName: data.name });

            // Create user document (non-blocking)
            createUserDocument(result.user.uid, {
                uid: result.user.uid,
                name: data.name,
                email: data.email,
                phone: data.phone,
                location: data.location,
            });

            // Set user immediately from Firebase data
            setUser({
                uid: result.user.uid,
                name: data.name,
                email: data.email,
                phone: data.phone,
                location: data.location,
                role: 'user',
                preferences: defaultPreferences,
                badges: [],
                createdAt: new Date(),
                updatedAt: new Date(),
            });
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Registration failed';
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Login with Google
    const loginWithGoogle = async () => {
        try {
            setError(null);
            setLoading(true);
            const result = await signInWithPopup(auth, googleProvider);

            // Create user from Firebase data immediately
            const userData = createUserFromFirebase(result.user);
            setUser(userData);

            // Try to save to Firestore in background (non-blocking)
            createUserDocument(result.user.uid, {
                uid: result.user.uid,
                name: result.user.displayName || '',
                email: result.user.email || '',
                phone: result.user.phoneNumber || '',
                location: '',
            });

        } catch (err) {
            const message = err instanceof Error ? err.message : 'Google login failed';
            setError(message);
            throw err;
        } finally {
            setLoading(false);
        }
    };

    // Logout
    const logout = async () => {
        try {
            await signOut(auth);
            setUser(null);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Logout failed';
            setError(message);
            throw err;
        }
    };

    // Update user profile
    const updateUserProfile = async (data: Partial<User>) => {
        if (!user || !firebaseUser) throw new Error('Not authenticated');

        try {
            setError(null);

            // Try Firestore update
            try {
                await updateDoc(doc(db, 'users', user.uid), {
                    ...data,
                    updatedAt: serverTimestamp(),
                });
            } catch (err) {
                console.warn('Could not update Firestore:', err);
            }

            // Update local state
            setUser((prev) => prev ? { ...prev, ...data } : null);

            // Update Firebase profile if name changed
            if (data.name) {
                await updateProfile(firebaseUser, { displayName: data.name });
            }
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Update failed';
            setError(message);
            throw err;
        }
    };

    const clearError = () => setError(null);

    const value = {
        user,
        firebaseUser,
        loading,
        error,
        login,
        register,
        loginWithGoogle,
        logout,
        updateUserProfile,
        clearError,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
