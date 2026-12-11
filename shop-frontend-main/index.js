/**
 * @format
 */
import Login from './src/screens/auth/login';
import { AppRegistry } from 'react-native';
import App from './App';
import { name as appName } from './app.json';
import Wellcome from './src/screens/auth/Wellcome';

AppRegistry.registerComponent(appName, () => App);
// AppRegistry.registerComponent(appName, () => Login);

// AppRegistry.registerComponent(appName, () => Wellcome);
