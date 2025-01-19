import { encrypt, decrypt } from './crypto.js';

export function savePassword(key, password) {
    const encryptedPassword = encrypt(password, key);
    chrome.storage.sync.set({ [key]: encryptedPassword });
}

export function getPassword(key, encryptionKey, callback) {
    chrome.storage.sync.get([key], (result) => {
        if (result[key]) {
            const decrypted = decrypt(result[key], encryptionKey);
            callback(decrypted);
        } else {
            callback(null);
        }
    });
}

export function deletePassword(key) {
    chrome.storage.sync.remove(key);
}
