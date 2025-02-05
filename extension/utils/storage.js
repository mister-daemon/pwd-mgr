import { encrypt, decrypt } from './crypto.js';

export function savePassword(key, password, encryptionKey) {
    try {
        const encryptedPassword = encrypt(password, encryptionKey);
        chrome.storage.sync.set({ [key]: encryptedPassword }, () => {
            console.log(`Saved password for key: "${key}".`);
        });
    } catch (error) {
        console.error("Error saving password: ", error.message);
    }
}

export function getPassword(key, encryptionKey, callback) {
    chrome.storage.sync.get([key], (result) => {
        if (result[key]) {
            try {
                const decrypted = decrypt(result[key], encryptionKey);
                callback(decrypted);
            } catch (error) {
                console.error("Error decrypting password: ", error.message);
                callback(null);
            }
        } else {
            callback(null);
        }
    });
}

export function deletePassword(key) {
    chrome.storage.sync.remove(key, () => {
        console.log(`Deleted password for key: "${key}".`);
    });
}
