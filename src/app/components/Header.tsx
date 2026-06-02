import Link from 'next/link';


const linkStyle ={
    textDecoration: 'none',
    color: "#333"
};


export default function Header() {
    return (

        <header
        
            style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                backgroundColor: "#f8fafc",
                padding: '20px',

            }}
        >

        <nav
            style={{
                 marginLeft: 'auto',
            }}
        >
            <ul style={{ 
                display: 'flex', 
                listStyle: 'none', 
                textDecoration: 'none',
                alignItems: 'center',
                gap: '20px',
                }}
            >
            
           <li>
            <Link href="/"
                style={linkStyle}
                >
                Home
                </Link>
           </li>

           <li>
            <Link href="/products"
                style={linkStyle}
                >
                Products
                </Link>
           </li>

           <li>
            <Link href="/about"
                style={linkStyle}
                >
                About
                </Link>
           </li>

           <li>
            <Link href="/blog"
                style={linkStyle}
                >
                Blog
                </Link>
           </li>

           <li>
            <Link href="/login"
                style={linkStyle}
                >
                Login
                </Link>
           </li>

           <li>
            <Link href="/register"
                style={linkStyle}
                >
                Register
                </Link>
           </li>
           
            </ul>
        </nav>
    </header>
    );
}