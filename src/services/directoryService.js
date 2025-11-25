import initialData from '../data/helpDirectory';

const STORAGE_KEY = 'help_directory_data';

export const getServices = () => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
        return JSON.parse(stored);
    }
    return initialData; // Si no hay nada editado, devuelve los datos originales
};

export const saveServices = (services) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(services));
};

export const resetData = () => {
    localStorage.removeItem(STORAGE_KEY);
    window.location.reload();
};