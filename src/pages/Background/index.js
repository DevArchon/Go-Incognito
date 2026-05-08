// Message listener for popup requests
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getCurrentTab') {
        // Get the active tab
        chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
            const tab = tabs[0];

            // Check if it's a valid URL (not special tabs like newtab, settings, etc.)
            const isValidUrl = tab && tab.url && (tab.url.startsWith('http://') || tab.url.startsWith('https://'));

            sendResponse({
                tab: isValidUrl ? tab : null,
            });
        });
        // Return true to indicate we'll send response asynchronously
        return true;
    }

    if (request.action === 'openIncognito') {
        const { url, closeTab, removeFromHistory } = request;

        // Open URL in incognito window
        chrome.windows.create({ url, incognito: true }, () => {
            // Close the original tab if user requested
            if (closeTab && request.tabId) {
                chrome.tabs.remove(request.tabId);
            }

            // Remove URL from history if user requested
            if (removeFromHistory) {
                chrome.history.deleteUrl({ url });
            }

            sendResponse({ success: true });
        });

        // Return true to indicate we'll send response asynchronously
        return true;
    }
});
