const currentYear = new Date().getFullYear()

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark footer-wordmark" href="#home">
        <span className="wordmark-mark">P<span>.</span></span>
        <span className="wordmark-name">Puja Adhikary</span>
      </a>
      <p>Designed with curiosity &amp; a little bit of code.</p>
      <a href="#home" className="back-top">BACK TO TOP ↑</a>
      <span className="copyright">© {currentYear} PUJA ADHIKARY</span>
    </footer>
  )
}

export default Footer
