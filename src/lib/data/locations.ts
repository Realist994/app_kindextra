import { Location } from '@/types';

// Abuja fitness-friendly locations
export const ABUJA_LOCATIONS: Location[] = [
    // Asokoro
    { id: 'yakubu-gowon', name: 'Yakubu Gowon Crescent', area: 'Asokoro' },
    { id: 'nelson-mandela', name: 'Nelson Mandela Street', area: 'Asokoro' },
    // Maitama
    { id: 'aguiyi-ironsi', name: 'Aguiyi Ironsi Street', area: 'Maitama' },
    { id: 'maitama-hills', name: 'Maitama Hills / Ibrahim Babangida Way', area: 'Maitama' },
    // Wuse/Central
    { id: 'aminu-kano', name: 'Aminu Kano Crescent', area: 'Wuse/Central' },
    { id: 'moshood-abiola', name: 'Moshood Abiola Stadium Grounds', area: 'Wuse/Central' },
    // Garki
    { id: 'old-parade', name: 'Old Parade Ground (Area 10)', area: 'Garki' },
    { id: 'ahmadu-bello', name: 'Ahmadu Bello Way (Area 8 → CBD)', area: 'Garki' },
    // Jabi/Utako
    { id: 'jabi-lake', name: 'Jabi Lake Loop Road', area: 'Jabi/Utako' },
    { id: 'alex-ekwueme', name: 'Alex Ekwueme Street', area: 'Jabi/Utako' },
    // Gwarinpa
    { id: 'first-avenue', name: '1st Avenue', area: 'Gwarinpa' },
    { id: 'setraco-road', name: 'Setraco Road', area: 'Gwarinpa' },
    // Others
    { id: 'mpape-rock', name: 'Mpape Crushed Rock', area: 'Mpape' },
    { id: 'katampe-hill', name: 'Katampe Hill', area: 'Katampe' },
];

// Group locations by area
export const LOCATIONS_BY_AREA = ABUJA_LOCATIONS.reduce((acc, location) => {
    if (!acc[location.area]) {
        acc[location.area] = [];
    }
    acc[location.area].push(location);
    return acc;
}, {} as Record<string, Location[]>);

// Get location by ID
export const getLocationById = (id: string): Location | undefined => {
    return ABUJA_LOCATIONS.find((loc) => loc.id === id);
};

// Get location display name
export const getLocationDisplayName = (id: string): string => {
    const location = getLocationById(id);
    return location ? `${location.name}, ${location.area}` : id;
};
