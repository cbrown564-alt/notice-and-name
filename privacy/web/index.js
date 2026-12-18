export function implementation() {
  return {
    privacyStatus: () => ({ ready: true, ios: false, enabled: false, locked: false, excluded: false, protectedFiles: false }),
    changeLock: () => ({ message: 'App lock is available in the iOS app.' }),
  };
}
