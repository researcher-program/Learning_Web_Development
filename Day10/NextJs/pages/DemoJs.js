/* 1. File-Based Routing(page)*/

// pages/about.js
export default function About() {
  return <h1>About Page</h1>;
}

/*2.Linking Between Pages(Home Page)*/
// pages/index.js
import Link from 'next/link';

export default function Home() {
  return (
    <div>
      <h1>Home Page</h1>
      <Link href="/about">Go to About</Link>
    </div>
  );
}

/*3. Dynamic Pages: {square brackets} for dynamic routes*/

//pages/user/[id].js

import { useRouter } from 'next/router';

export default function User() {
  const router = useRouter();
  const { id } = router.query;

  return <h1>User ID: {id}</h1>;
}