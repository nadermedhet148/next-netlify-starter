import Head from 'next/head'
import Script from 'next/script'
import Header from '@components/Header'
import Footer from '@components/Footer'

export default function Home() {
  return (
    <div className="container">
      <Head>
        <title>Next.js Starter!</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <Header title="Welcome to my app!" />
        <p className="description">
          Get started by editing <code>pages/index.js</code>
        </p>
      </main>

      <Footer />

      <Script id="agentic-widget-config" strategy="afterInteractive">
        {`window.AgenticWidget = { widgetId: "01a1ee80-1a7e-7490-9ea8-a953a3665218",
          apiBaseUrl: "https://agentic-studio.int.gcp.dmm.private.unifonic.com"
        };`}
      </Script>
      <Script
        src="https://agentic-widget.int.dev.unifonic.com/widget/v1/widget.js"
        strategy="afterInteractive"
      />
    </div>
  )
}
