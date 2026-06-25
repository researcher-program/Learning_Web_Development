
// pages/index.js -> http://localhost:3000/

import Link from 'next/link';

export default function Home() {
  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1>Welcome to My Website</h1>
      <Link href="/about">Go to About</Link>
    </div>
  );
}
