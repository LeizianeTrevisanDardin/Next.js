export default function Footer() {
    return(
        <footer 
         style={{
            backgroundColor: "lightgray",
            position: "fixed",
            left: 0,
            bottom: 0,
            width: "100%",
            textAlign: "center",
            padding: "20px"
         }}
        >
        <p>© {new Date().getFullYear()} Leiziane Trevisan Dardin. Built with ❤️  using Next.js.</p>
        </footer>
    );
}