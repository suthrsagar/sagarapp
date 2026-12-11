import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import Pagenavication from './src/navications/pagenavicatin.js';
import { Provider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
// import { store, persistor } from './src/Redux/store.js';
import mystore from './src/Redux/store/mystore.js';

const App = () => {
  // const getActiveRouteDetails = (state: any): any => {
  //   if (!state || !state.routes) return null;
  //   const route = state.routes[state.index];
  //   if (route.state) {
  //     return getActiveRouteDetails(route.state);
  //   }
  //   return route;
  // };

  return (
    <Provider store={mystore}>
      {/* <PersistGate loading={null} persistor={persistor}> */}
        <NavigationContainer>
          <Pagenavication />
        </NavigationContainer>
      {/* </PersistGate> */}
    </Provider>
  );
};

export default App;