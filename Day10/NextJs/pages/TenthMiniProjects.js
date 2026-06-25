
/*
    Multi-Page App
 1.Home Page: Welcome message + link to About
 2.About Page: Info about yourself + link back Home
 */
// All of files under the One files/folder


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



// pages/contact.js -> http://localhost:3000/contact


import Link from 'next/link';

export default function contact() {
  return (
    <div style={{textAlign: "center", marginTop: "50px"}}>
      <h1> Contact Me</h1>
      <p>I am learning Full-Stack Development!</p>
      <Link href='/'> Here My Email Id</Link>
      <br/>
      
      <Link href="/">Back to Home</Link>
    </div>
  );
}