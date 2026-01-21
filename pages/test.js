import Head from 'next/head'

export default function Test() {
  return (
    <div className="container">
      <Head>
        <title>Test Page</title>
        <link rel="icon" href="/favicon.ico" />
        <script
          src="https://app.wotnot.unifonic.com/chat-widget/3bb9ffadea0942cc850aa667bf7457ffc016539fdf5e4eb3928456a12b1709.js"
          defer
        />
      </Head>

      <main>
        <h1>Test Page</h1>
        <p>This is a test page with the WotNot chat widget.</p>
      </main>
    </div>
  )
}
