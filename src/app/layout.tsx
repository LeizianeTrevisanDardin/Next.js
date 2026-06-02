import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata = {
    title: 'Next.js App',
    description: 'A simple Next.js app with routing',
}

export default function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    return (
        <html lang="en">
            <body>
                <Header />

                {children}

                <Footer />

            </body>
        </html>
    )
}