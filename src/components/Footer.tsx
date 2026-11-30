export const Footer = () => {
  return (
    <footer className="border-t-2 border-rose text-black">
      <div className="px-4 sm:px-6 lg:px-8 py-8 text-center text-sm">
        <p>
          © {new Date().getFullYear()} SYLVIA YUNG - Oslo & Trondheim |{" "}
          <a
            href="mailto:syung314@gmail.com"
            className="text-black hover:underline"
          >
            syung314@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
};
