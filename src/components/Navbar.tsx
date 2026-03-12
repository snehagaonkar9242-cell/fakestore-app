import { Link } from "react-router-dom"

function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between">

        <Link to="/" className="text-xl font-bold">
        
        </Link>

        <div>
          <Link to="/" className="mr-4">
        
          </Link>
        </div>

      </div>
    </nav>
  )
}

export default Navbar