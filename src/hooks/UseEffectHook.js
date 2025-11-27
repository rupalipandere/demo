import { useEffect, useState } from 'react';

function UseEffectHook() {
  const [count, setCount] = useState(0);

  // const [data, setData] = React.useState(0);
  var _UseState = useState(0);
  const data = _UseState[0];
  const setData = _UseState[1];


  useEffect(() => {
    document.title = `You clicked ${count} times`;
    console.log('UseEffect Hook Called');
    setCount(() => data * 2);
  }, [data]);

  //it will be called two times whem component is rendered first time
  // one for initial render and second for updating the title

  return (
    <div>
      <h1>UseEffect Hook</h1>
      <h2>Data: {count}</h2>
      <button onClick={() => setData(data + 1)}>Update Data {data}</button>
    </div>
  );
}

export default UseEffectHook;
