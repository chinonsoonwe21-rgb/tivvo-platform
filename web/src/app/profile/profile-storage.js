const DB_NAME = "tivvo-profile-preview";
const STORE_NAME = "profile";
const PROFILE_KEY = "current";

function openProfileDB() {
  return new Promise((resolve, reject) => {
    if (typeof indexedDB === "undefined") {
      reject(new Error("This browser does not support local profile storage."));
      return;
    }

    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error || new Error("Could not open profile storage."));
  });
}

export async function loadProfile() {
  const db = await openProfileDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readonly");
    const request = transaction.objectStore(STORE_NAME).get(PROFILE_KEY);
    request.onsuccess = () => {
      resolve(request.result || {
        displayName: "TIVVO Creator",
        username: "tivvo_creator",
        bio: "Sharing ideas, stories and discoveries. Welcome to my corner of TIVVO.",
        avatar: null,
        banner: null,
      });
      db.close();
    };
    request.onerror = () => {
      reject(request.error || new Error("Could not load your profile."));
      db.close();
    };
  });
}

export async function saveProfile(profile) {
  const db = await openProfileDB();
  return new Promise((resolve, reject) => {
    const transaction = db.transaction(STORE_NAME, "readwrite");
    transaction.objectStore(STORE_NAME).put(profile, PROFILE_KEY);
    transaction.oncomplete = () => {
      db.close();
      resolve();
    };
    transaction.onerror = () => {
      const error = transaction.error || new Error("Could not save your profile on this device.");
      db.close();
      reject(error);
    };
    transaction.onabort = () => {
      const error = transaction.error || new Error("Profile saving was interrupted.");
      db.close();
      reject(error);
    };
  });
}
