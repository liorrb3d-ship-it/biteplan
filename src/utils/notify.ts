export type PermissionState = NotificationPermission | 'unsupported'

export const notifyPermission = (): PermissionState => ('Notification' in window ? Notification.permission : 'unsupported')

/** Asks once; returns the resulting state. */
export const requestNotifyPermission = async (): Promise<PermissionState> =>
  'Notification' in window ? Notification.requestPermission().catch(notifyPermission) : 'unsupported'

/** Shows a notification; uses the service worker when present (required on Android). */
export async function notify(title: string, body: string, tag?: string) {
  const opts: NotificationOptions = { body, tag, icon: 'icons/icon-192.png', lang: 'he', dir: 'rtl' }
  const reg = await navigator.serviceWorker?.getRegistration().catch(() => undefined)
  if (reg) return reg.showNotification(title, opts)
  new Notification(title, opts)
}
