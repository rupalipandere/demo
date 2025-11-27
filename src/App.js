// import { Route, Routes } from 'react-router-dom';
// import './App.css';
// import Navbar from './routing/Navbar';
// import Home from './routing/Home';
// import NoMatch from './routing/NoMatch';
// import ContactUs from './routing/ContactUs';
// import About from './routing/About';

// // export const UserContenxt = createContext();
// // export const AddressContext = createContext();

// function App() {
//   return (
//     <div className='App'>
//       {/* <div className='App-header'> */}
//       {/* <UserContenxt.Provider value={'Rupali'}>
//           <AddressContext.Provider value={'Pune'}>
//             <UseContextC />
//           </AddressContext.Provider>
//         </UserContenxt.Provider> */}
//       {/* <ControlledForm/> */}
//       <Navbar />
//       <Routes>
//         <Route path='/' element={<Home />}></Route>
//         <Route path='about' element={<About />}></Route>
//         <Route path='contactus' element={<ContactUs />}></Route>
//         <Route path='*' element={<NoMatch />}></Route>
//       </Routes>

//       {/* </div> */}
//     </div>
//   );
// }

// export default App;

import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { decrement, increment, reset, twice } from './Redux/CounterSlice';

function App() {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>

      <h1>Redux Toolkit</h1>
      <h2>Counter Value: {count}</h2>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
      <button onClick={() => dispatch(twice())}>Twice</button>
      
    </div>
  );
}

export default App;
