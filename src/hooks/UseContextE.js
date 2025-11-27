import React, { useContext } from 'react';
import { AddressContext, UserContenxt } from '../App';

function UseContextE() {
  const user = useContext(UserContenxt);
  const address = useContext(AddressContext);

  return (
    <div>
      <h>UseContextE Component</h>
      <h6>User Name is {user}</h6>
      <h6>User Address is {address}</h6>
      <hr />
      <UserContenxt.Consumer>
        {(user) => {
          return (
            <AddressContext.Consumer>
              {(address) => {
                return (
                  <div>
                    <h>Using Consumer Component</h>
                    <h6>User Name is {user}</h6>
                    <h6>User Address is {address}</h6>
                  </div>
                );
              }}
            </AddressContext.Consumer>
          );
        }}
      </UserContenxt.Consumer>
    </div>
  );
}

export default UseContextE;
