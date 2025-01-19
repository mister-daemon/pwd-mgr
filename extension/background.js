//handling self-destruction
chrome.runtime.onInstalled.addListener(() => {
    console.log("Ninja Password Manager installed.");
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name.startsWith("ninja_")) {
        const key = alarm.name.split("ninja_")[1];
        chrome.storage.sync.remove(key, () => {
            console.log(`Ninja Mode: Deleted password for ${key}`);
        });
    }
});

// Schedule deletion
export function schedulePasswordDeletion(key, timeInMinutes) {
    chrome.alarms.create(`ninja_${key}`, { delayInMinutes: timeInMinutes });
}
