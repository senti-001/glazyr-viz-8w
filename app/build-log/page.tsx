import { permanentRedirect } from "next/navigation"

export default function BuildLogRedirect() {
  permanentRedirect("/log")
}
