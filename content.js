// content.js

// Check if window.localStorage is available (it always is in a content script at document_start)
if (window.localStorage) {
  // Set the first key
  window.localStorage.setItem("gurukulLoggedIn", "\"true\"");

  // Set the second key
  window.localStorage.setItem("gurukulAppVersion", "\"1.9.0\"");

  console.log(
    "Brightchamps Local Storage Set: gurukulLoggedIn='true', gurukulAppVersion='1.9.0'"
  );
} else {
  console.error("Local Storage is not available.");
}
