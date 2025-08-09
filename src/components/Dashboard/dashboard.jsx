export default function Dashboard() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-white text-black">
      <h1 className="text-4xl font-bold mb-4">Welcome to Poka</h1>
      <p className="text-lg">Your modern web application starts here.</p>
      <details className="dropdown mt-4">
        <summary className="btn m-1">Open or Close</summary>
        <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
          <li><a>Item 1</a></li>
          <li><a>Item 2</a></li>
        </ul>
      </details>
    </div>
  );
}