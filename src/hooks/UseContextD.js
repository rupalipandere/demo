import { useContext } from 'react';
import { AddressContext, UserContenxt } from '../App';
import UseContextE from './UseContextE';

function UseContextD() {
  const user = useContext(UserContenxt);
  const address = useContext(AddressContext);

  return (
    <div>
      <hr />
      <h>UseContextD Component</h>
      <h6>User Name is {user}</h6>
      <h6>User Address is {address}</h6>
      <hr />
      <UseContextE />
    </div>
  );
}

export default UseContextD;
