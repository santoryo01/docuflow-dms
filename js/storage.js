(function () {
  const KEYS = {
    users: 'docuflow_users',
    documents: 'docuflow_documents',
    categories: 'docuflow_categories',
    approvals: 'docuflow_approvals',
    versions: 'docuflow_versions',
    activities: 'docuflow_activities',
    settings: 'docuflow_settings',
    requests: 'docuflow_requests',
    session: 'docuflow_session'
  };


  const defaults = {
    emailNotifications: true,
    approvalReminders: true,
    compactTables: false,
    nightMode: false,
    dateFormat: 'MMM D, YYYY'
  };

  function read(key, fallback) {
    try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch (error) { return fallback; }
  }
  function write(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function uid(prefix) { return `${prefix}-${Date.now().toString(36).toUpperCase()}${Math.random().toString(36).slice(2, 6).toUpperCase()}`; }
  function now() { return new Date().toISOString(); }

  let dbPromise;
  function getDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open('docuflow-files', 1);
      request.onupgradeneeded = () => { request.result.createObjectStore('files', { keyPath: 'documentId' }); };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
    return dbPromise;
  }

  const store = {
    KEYS,
    init() {
      if (!localStorage.getItem(KEYS.users)) write(KEYS.users, []);
      if (!localStorage.getItem(KEYS.documents)) write(KEYS.documents, []);
      if (!localStorage.getItem(KEYS.categories)) write(KEYS.categories, []);
      if (!localStorage.getItem(KEYS.approvals)) write(KEYS.approvals, []);
      if (!localStorage.getItem(KEYS.versions)) write(KEYS.versions, []);
      if (!localStorage.getItem(KEYS.activities)) write(KEYS.activities, []);
      if (!localStorage.getItem(KEYS.settings)) write(KEYS.settings, defaults);
      if (!localStorage.getItem(KEYS.requests)) write(KEYS.requests, []);
    },
    reset() {
      Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
      this.init();
      this.clearFiles();
    },
    getUsers() { return read(KEYS.users, []); },
    setUsers(value) { write(KEYS.users, value); },
    getDocuments() { return read(KEYS.documents, []); },
    setDocuments(value) { write(KEYS.documents, value); },
    getCategories() { return read(KEYS.categories, []); },
    setCategories(value) { write(KEYS.categories, value); },
    getApprovals() { return read(KEYS.approvals, []); },
    setApprovals(value) { write(KEYS.approvals, value); },
    getVersions() { return read(KEYS.versions, []); },
    setVersions(value) { write(KEYS.versions, value); },
    getActivities() { return read(KEYS.activities, []); },
    setActivities(value) { write(KEYS.activities, value); },
    getRequests() { return read(KEYS.requests, []); },
    setRequests(value) { write(KEYS.requests, value); },
    getSettings() { return { ...defaults, ...read(KEYS.settings, defaults) }; },
    setSettings(value) { write(KEYS.settings, { ...this.getSettings(), ...value }); },
    getSession() { return read(KEYS.session, null); },
    setSession(user) { write(KEYS.session, user); },
    clearSession() { localStorage.removeItem(KEYS.session); },
    addActivity(userId, action, documentId) {
      const activities = this.getActivities();
      activities.unshift({ activityId: uid('ACT'), userId, action, documentId, activityDate: now() });
      this.setActivities(activities.slice(0, 100));
    },
    async saveFile(documentId, file) {
      try {
        const db = await getDB();
        await new Promise((resolve, reject) => {
          const tx = db.transaction('files', 'readwrite');
          tx.objectStore('files').put({ documentId, name: file.name, type: file.type, size: file.size, blob: file, updatedAt: now() });
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
        return true;
      } catch (error) { return false; }
    },
    async getFile(documentId) {
      try {
        const db = await getDB();
        return await new Promise((resolve, reject) => {
          const tx = db.transaction('files', 'readonly');
          const request = tx.objectStore('files').get(documentId);
          request.onsuccess = () => resolve(request.result || null);
          request.onerror = () => reject(request.error);
        });
      } catch (error) { return null; }
    },
    async deleteFile(documentId) {
      try {
        const db = await getDB();
        await new Promise((resolve, reject) => {
          const tx = db.transaction('files', 'readwrite');
          tx.objectStore('files').delete(documentId);
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      } catch (error) { /* no-op for browsers without IndexedDB */ }
    },
    async clearFiles() {
      try {
        const db = await getDB();
        await new Promise((resolve, reject) => {
          const tx = db.transaction('files', 'readwrite');
          tx.objectStore('files').clear();
          tx.oncomplete = resolve;
          tx.onerror = () => reject(tx.error);
        });
      } catch (error) { /* no-op */ }
    },
    uid,
    now
  };

  window.DMSStore = store;
})();
