import React, { useEffect } from 'react'

export default function Test() {
  const nameRef = React.useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted name:", nameRef.current.value);
  };

  const [name, setName] = React.useState("");

  const handleSubmite = (e) => {
    e.preventDefault();
    console.log("Submitted name:", name);
  };


  const [count, setCount] = React.useState(0);
  useEffect(() => {
    setCount(1)
  }, [])


  useEffect(() => {
    const id = setInterval(() => {
      setCount(c => c + 1);
    }, 1000);

    return () => clearInterval(id);
  }, []);



  return (
    <>
      <h1>{count}</h1>
      <form onSubmit={handleSubmit}>
        <input ref={nameRef} placeholder="Your name" />
        <button>Submit</button>
      </form>

      <form onSubmit={handleSubmite}>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
        />
        <p>Live preview: {name}</p>
        <button>Submit</button>
      </form>
    </>
  );
}



//   function RenderCounter() {
//   const [renders, setRenders] = React.useState(0);

//   setRenders(renders + 1);

//   return <h1>Renders: {renders}</h1>;
// }

// function RenderCounter() {
//   const renders = React.useRef(0);

//   renders.current++;

//   return <h1>Renders: {renders.current}</h1>;
// }
