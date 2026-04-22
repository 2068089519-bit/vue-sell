import storage from 'good-storage'

const USER_KEY = '__user__'
const VOUCHER_KEY = '__voucher__'

export function saveUser(user) {
  storage.set(USER_KEY, user)
}

export function loadUser() {
  return storage.get(USER_KEY, null)
}

export function removeUser() {
  storage.remove(USER_KEY)
}

export function isLoggedIn() {
  const user = loadUser()
  return user !== null
}

export function saveVouchers(vouchers) {
  storage.set(VOUCHER_KEY, vouchers)
}

export function loadVouchers() {
  return storage.get(VOUCHER_KEY, [])
}

export function addVoucher(voucher) {
  const vouchers = loadVouchers()
  vouchers.push({
    ...voucher,
    id: Date.now(),
    createdAt: Date.now()
  })
  saveVouchers(vouchers)
}

export function getAvailableVouchers() {
  const vouchers = loadVouchers()
  const now = Date.now()
  return vouchers.filter(voucher => {
    if (voucher.used) return false
    if (voucher.expireTime && now > voucher.expireTime) return false
    return true
  })
}

export function useVoucher(voucherId) {
  const vouchers = loadVouchers()
  const updated = vouchers.map(voucher => {
    if (voucher.id === voucherId) {
      return { ...voucher, used: true, usedAt: Date.now() }
    }
    return voucher
  })
  saveVouchers(updated)
}

export function getUsedVouchers() {
  const vouchers = loadVouchers()
  return vouchers.filter(voucher => voucher.used)
}

export function getExpiredVouchers() {
  const vouchers = loadVouchers()
  const now = Date.now()
  return vouchers.filter(voucher => {
    if (!voucher.used && voucher.expireTime && now > voucher.expireTime) {
      return true
    }
    return false
  })
}
