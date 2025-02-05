chrome.alarms.create('checkExpiry', { periodInMinutes: 1 });

chrome.alarms.onAlarm.addListener((alarm) => {
if (alarm.name === 'checkExpiry') {
chrome.storage.sync.get(['logins'], (result) => {
    const logins = result.logins?.filter(login => login.expiry > Date.now());
    chrome.storage.sync.set({ logins });
});
}
}); 