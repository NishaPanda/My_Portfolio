import './globals.css'

export const metadata = {
  title: 'Nisha Panda - Portfolio',
  description: 'Final year student portfolio showcasing projects and skills',
  keywords: 'portfolio, student, developer, projects, skills',
  author: 'Nisha Panda',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  )
}