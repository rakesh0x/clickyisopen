// start the extension. it will listen all your voices, 
/// <reference types="chrome"/>

const BLOCKED_WEBSITE = new Set([
  "youtube.com",
  "google.com",
  "reddit.com",
  "web.whatsapp.com",
  "x.com",
  "linkedin.com"
])

chrome.runtime.onInstalled.addListener(() => {
  console.log("extension installed");
});

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  const tab = await chrome.tabs.get(activeInfo.tabId);
  if (!tab.url) return;
  const hostname = new URL(tab.url).hostname;
  if (BLOCKED_WEBSITE.has(hostname)) {
    console.log("website blocked for understanding content");
    return;
  }   

  if (tab.id == undefined || !tab.url) {
    return 
  }

  chrome.tabs.sendMessage(tab.id, {
    type: "CHECK_STATUS"
  })

});