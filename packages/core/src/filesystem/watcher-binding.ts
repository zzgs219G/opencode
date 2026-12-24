import { createRequire } from "node:module"

declare const OPENCODE_LIBC: string | undefined

// Lazy: on workerd import.meta.url is undefined and the watcher is never
// loaded, so createRequire must not run at module scope.
export default function load() {
  const require = createRequire(import.meta.url)
  const libc = typeof OPENCODE_LIBC === "undefined" ? undefined : OPENCODE_LIBC
  // Android/Termux uses the NDK build, which has no libc suffix.
  const name =
    process.platform === "android"
      ? `@parcel/watcher-android-${process.arch}`
      : `@parcel/watcher-${process.platform}-${process.arch}${process.platform === "linux" ? `-${libc || "glibc"}` : ""}`
  return require(process.env.OPENCODE_PARCEL_WATCHER_PATH ?? name)
}
