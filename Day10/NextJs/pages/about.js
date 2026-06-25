
// pages/about.js -> http://localhost:3000/about

import Link from 'next/link';

export default function About() {
  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1>About Me</h1>
      <p>I am learning Full-Stack Development!</p>
      <Link href="/">Back to Home</Link>
    </div>
  );
}
