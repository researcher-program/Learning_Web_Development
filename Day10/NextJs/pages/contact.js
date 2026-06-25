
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