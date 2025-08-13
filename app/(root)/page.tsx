import Hello from "../components/hello";


export default async function Home() {

  const data = await fetch('https://jsonplaceholder.typicode.com/posts');
  const posts = await data.json();


  return (

    <>

      <h1 className="text-3xl">Welcome to Next.js</h1>
      <Hello />
      <ul className="list-disc pl-5">
        {posts.map((post) => (
          <li key={post.id}>{post.title}</li>
        ))}
      </ul>
    </>
  );
}
