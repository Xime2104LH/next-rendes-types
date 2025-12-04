export const HeaderLanding = () => {
  return (
    <div className="bg-[#17494c]">
      <header className="flex justify-between items-center py-5 text-white max-w-4xl mx-auto">
        <h2 className="text-xl">Zendeck</h2>
        <menu>
          <ul className="flex justify-center gap-16 items-center">
            <li>Product</li>
            <li>Pricing</li>
            <li>Solutions</li>
            <li>Demo</li>
            <li>Resources</li>
            <li className="bg-[#e4f0d3] text-[#03363e] p-3 font-bold">
              Free Trial
            </li>
          </ul>
        </menu>
      </header>
    </div>
  )
}
