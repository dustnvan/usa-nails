const Header = () => {
  return (
    <header className="flex flex-col items-center">
      <h1 className="text-3xl font-bold">
        <span className="text-blue">USA</span>
        <span className="text-red ml-2">Nails</span>
      </h1>
      <h2 className="text-xl">
        <a href="tel:6625550100">(662) 555-0100</a>
      </h2>
      <h2 className="mt-1">645 N Craft St</h2>
    </header>
  );
};
export default Header;
