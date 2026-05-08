# Privacy Policy

**Last Updated: May 8, 2026**

## Overview

Go Incognito ("we", "us", "our", or the "Extension") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our Chrome extension.

Please read this Privacy Policy carefully. If you do not agree with our policies and practices, please do not use our Extension.

---

## 1. Information We Collect

### 1.1 Information You Provide Directly

The Go Incognito extension collects minimal information:

- **Active Tab Information**: When you click the extension icon, we temporarily access the URL and favicon of your currently active browser tab to display it in the popup.
- **User Preferences**: We store your toggle preferences locally in your browser's storage (e.g., "Close the tab?" and "Remove site from history?" settings).

### 1.2 Information We Do NOT Collect

- **Browsing History**: We do NOT collect or store your complete browsing history
- **Personal Data**: We do NOT collect names, email addresses, phone numbers, or any personal identifiable information
- **Tracking Data**: We do NOT track your online activity or create user profiles
- **Cookie Data**: We do NOT use cookies or tracking technologies
- **Analytics**: We do NOT send analytics or diagnostic data to external servers
- **Usage Statistics**: We do NOT collect data about how frequently you use the extension

---

## 2. How We Use Your Information

### 2.1 Local Storage Only

All information collected by the extension is stored **locally on your device** using Chrome's `chrome.storage.local` API. This means:

- Your preferences are stored only on your computer
- We cannot access this data from our servers
- Your data remains under your complete control

### 2.2 Temporary Processing

When you use the extension, we:

1. **Retrieve your active tab URL** - Used only to display it in the popup and open it in incognito mode
2. **Remove URLs from history** (if you enable this option) - Uses Chrome's built-in history API to delete specific URLs from your browser history
3. **Close tabs** (if you enable this option) - Uses Chrome's tab management API to close the current tab

**All of this processing happens locally on your device.**

---

## 3. Data Sharing and Disclosure

### 3.1 No Third-Party Sharing

We **do NOT**:

- Share your data with third parties
- Sell your information
- Rent or lease your information
- Use your data for marketing purposes
- Send your data to external servers

### 3.2 Limited Data Processing

The only time your URL data is processed externally is if you explicitly choose to:

- Open a website in incognito mode (Chrome's built-in functionality)

---

## 4. Chrome APIs and Permissions

The extension uses the following Chrome permissions:

| Permission | Purpose                          | Data Shared                |
| ---------- | -------------------------------- | -------------------------- |
| `tabs`     | Access current tab URL and ID    | None (local use only)      |
| `windows`  | Create new incognito windows     | None (local use only)      |
| `history`  | Remove URLs from browser history | None (local use only)      |
| `storage`  | Store your preferences locally   | Stored locally, not shared |

**None of these permissions allow us to transmit data to external servers.**

---

## 5. Security

### 5.1 Local-First Architecture

The Go Incognito extension is designed with privacy and security as core principles:

- All data processing occurs locally on your device
- No data is transmitted to our servers
- Your preferences are encrypted by Chrome's storage system
- URLs are never logged or stored permanently

### 5.2 Your Control

You maintain complete control over:

- When the extension processes data (only when you click it)
- Which URLs are processed (only the active tab)
- What data is stored (your preferences)
- Whether to delete stored preferences (through Chrome settings)

---

## 6. Data Retention

### 6.1 Preference Data

Your toggle preferences ("Close the tab?", "Remove site from history?") are retained until you:

- Manually clear your browser's extension storage
- Uninstall the extension
- Clear your Chrome profile

### 6.2 URL Data

URL data is **never permanently stored**. It is only:

- Temporarily accessed to display in the popup
- Processed to open the incognito window
- Used for history removal (if you enable that option)

Then it is immediately discarded.

---

## 7. Children's Privacy

The Go Incognito extension is not intended for children under 13 years old. We do not knowingly collect information from children under 13. If we become aware that a child under 13 is using the extension, we will take steps to ensure such information is securely deleted.

---

## 8. Changes to This Privacy Policy

We may update this Privacy Policy from time to time to reflect changes in our practices, technology, legal requirements, and other factors. We will notify you of any material changes by updating the "Last Updated" date of this Privacy Policy.

Your continued use of the extension following the posting of revised Privacy Policy means you accept and agree to the changes.

---

## 9. Contact Us

If you have questions about this Privacy Policy or the privacy practices of the Go Incognito extension, please contact us:

- **GitHub Issues**: [Report via GitHub](https://github.com/yourusername/go-incognito/issues)
- **Email**: your-email@example.com

---

## 10. Compliance

This Privacy Policy complies with:

- Chrome Web Store Developer Program Policies
- Google Chrome Privacy Policies
- GDPR (General Data Protection Regulation)
- CCPA (California Consumer Privacy Act)

---

## Summary

**Go Incognito prioritizes your privacy:**

- ✅ No data collection or tracking
- ✅ No external servers or cloud storage
- ✅ No advertising or analytics
- ✅ Complete local storage
- ✅ Full user control
- ✅ Transparent operations

Your privacy is not a feature we add—it's the foundation of how we operate.
