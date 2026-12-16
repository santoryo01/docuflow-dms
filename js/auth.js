(function () {
  const roleRules = {
    Administrator: { dashboard: true, documents: true, upload: true, classification: true, approvals: true, versions: true, users: true, access: true, settings: true },
    'Manager / Approver': { dashboard: true, documents: true, upload: true, classification: false, approvals: true, versions: true, users: false, access: false, settings: true },
    'Regular User': { dashboard: true, documents: true, upload: true, classification: false, approvals: false, versions: true, users: false, access: false, settings: true },
    Staff: { dashboard: true, documents: true, upload: true, classification: false, approvals: false, versions: true, users: false, access: false, settings: true }
  };

  const auth = {
    currentUser() { return DMSStore.getSession(); },
    login(identifier, password, remember = true) {
      const needle = String(identifier || '').trim().toLowerCase();
      const users = DMSStore.getUsers();
      const user = users.find((item) => (item.email.toLowerCase() === needle || item.username.toLowerCase() === needle) && item.password === password);
      if (!user) return { ok: false, message: 'That email or password does not match our records.' };
      if (user.accountStatus !== 'Active') return { ok: false, message: 'This account is inactive. Ask an administrator to restore access.' };
      const session = { userId: user.userId, fullName: user.fullName, username: user.username, email: user.email, role: user.role, remember };
      DMSStore.setSession(session);
      return { ok: true, user: session };
    },
    register(fullName, email, password) {
      const users = DMSStore.getUsers();
      const normalized = email.trim().toLowerCase();
      if (users.some((item) => item.email.toLowerCase() === normalized)) return { ok: false, message: 'An account with that email already exists.' };
      const username = normalized.split('@')[0].replace(/[^a-z0-9]+/g, '.');
      const role = users.length === 0 ? 'Administrator' : 'Regular User';
      const user = { userId: DMSStore.uid('USR'), fullName: fullName.trim(), username, email: normalized, password, role, accountStatus: 'Active', joinedDate: DMSStore.now().slice(0, 10) };
      DMSStore.setUsers([...users, user]);
      return this.login(normalized, password);
    },
    logout() { DMSStore.clearSession(); },
    can(view, user = this.currentUser()) { return Boolean(user && roleRules[user.role] && roleRules[user.role][view]); },
    roles() { return roleRules; }
  };

  window.DMSAuth = auth;
})();
