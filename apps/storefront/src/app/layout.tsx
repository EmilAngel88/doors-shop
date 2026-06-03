import { getBaseURL } from "@lib/util/env"
import { Metadata } from "next"
import "styles/globals.css"

export const metadata: Metadata = {
  metadataBase: new URL(getBaseURL()),
}

export default function RootLayout(props: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-mode="light">
      <body className="bg-stone-50 text-stone-900 antialiased">
        <main className="relative">{props.children}</main>
      </body>
    </html>
  )
}
