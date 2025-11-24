const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto text-center">
        <p className="text-muted-foreground">
          © {new Date().getFullYear()} Rishikesh Kumar. Built with passion for data engineering.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
