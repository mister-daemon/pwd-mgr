import CryptoJS from '../node_modules/crypto-js/index.js';

export function encrypt(data, key) {
    return CryptoJS.AES.encrypt(data, key).toString();
}

export function decrypt(cipherText, key) {
    try {
        const bytes = CryptoJS.AES.decrypt(cipherText, key);
        const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
        if (!decryptedData) {
            throw new Error("Decryption failed. Invalid key or ciphertext.");
        }
        return decryptedData;
    } catch (error) {
        throw new Error("Decryption error: " + error.message);
    }
}
