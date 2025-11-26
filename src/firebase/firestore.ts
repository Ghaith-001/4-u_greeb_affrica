import {
    collection,
    doc,
    setDoc,
    getDoc,
    getDocs,
    updateDoc,
    onSnapshot,
    Timestamp,
    addDoc,
} from 'firebase/firestore';
import { db } from './config';

// User data interface
export interface UserData {
    uid: string;
    email: string;
    fullName: string;
    organization?: string;
    phone?: string;
    userType: 'mobile' | 'fixed' | 'both';
    createdAt: Timestamp;
}

// Fixed station data interface
export interface FixedStationData {
    id: string;
    name: string;
    location: {
        lat: number;
        lng: number;
        address: string;
    };
    pm25: number;
    no2: number;
    co: number;
    status: 'online' | 'offline';
    lastUpdate: Timestamp;
}

// Mobile sensor data interface
export interface MobileSensorData {
    id: string;
    vehicleName: string;
    route: string;
    location: {
        lat: number;
        lng: number;
    };
    pm25: number;
    speed: number;
    battery: number;
    status: 'active' | 'idle';
    lastUpdate: Timestamp;
}

// Contact submission interface
export interface ContactSubmission {
    name: string;
    email: string;
    message: string;
    organization?: string;
    timestamp: Timestamp;
}

// ===== USER OPERATIONS =====

export const createUser = async (uid: string, userData: Omit<UserData, 'uid' | 'createdAt'>) => {
    try {
        const userRef = doc(db, 'users', uid);
        await setDoc(userRef, {
            ...userData,
            uid,
            createdAt: Timestamp.now(),
        });
    } catch (error: any) {
        throw new Error(`Error creating user: ${error.message}`);
    }
};

export const getUser = async (uid: string): Promise<UserData | null> => {
    try {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);
        return userSnap.exists() ? (userSnap.data() as UserData) : null;
    } catch (error: any) {
        throw new Error(`Error getting user: ${error.message}`);
    }
};

export const updateUser = async (uid: string, data: Partial<UserData>) => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, data);
    } catch (error: any) {
        throw new Error(`Error updating user: ${error.message}`);
    }
};

// ===== FIXED STATIONS OPERATIONS =====

export const getFixedStations = async (): Promise<FixedStationData[]> => {
    try {
        const stationsRef = collection(db, 'fixedStations');
        const snapshot = await getDocs(stationsRef);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FixedStationData));
    } catch (error: any) {
        throw new Error(`Error getting fixed stations: ${error.message}`);
    }
};

export const subscribeToFixedStations = (callback: (stations: FixedStationData[]) => void) => {
    const stationsRef = collection(db, 'fixedStations');
    return onSnapshot(stationsRef, (snapshot) => {
        const stations = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as FixedStationData));
        callback(stations);
    });
};

// ===== MOBILE SENSORS OPERATIONS =====

export const getMobileSensors = async (): Promise<MobileSensorData[]> => {
    try {
        const sensorsRef = collection(db, 'mobileSensors');
        const snapshot = await getDocs(sensorsRef);
        return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MobileSensorData));
    } catch (error: any) {
        throw new Error(`Error getting mobile sensors: ${error.message}`);
    }
};

export const subscribeToMobileSensors = (callback: (sensors: MobileSensorData[]) => void) => {
    const sensorsRef = collection(db, 'mobileSensors');
    return onSnapshot(sensorsRef, (snapshot) => {
        const sensors = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as MobileSensorData));
        callback(sensors);
    });
};

// ===== CONTACT SUBMISSIONS =====

export const submitContactForm = async (data: Omit<ContactSubmission, 'timestamp'>) => {
    try {
        const contactRef = collection(db, 'contactSubmissions');
        await addDoc(contactRef, {
            ...data,
            timestamp: Timestamp.now(),
        });
    } catch (error: any) {
        throw new Error(`Error submitting contact form: ${error.message}`);
    }
};
