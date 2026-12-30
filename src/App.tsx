import { createGlobalStyle } from 'styled-components';
import Mainpage from './page/main';

const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
  }
`;

export default function App() {
  return (
    <>
      <GlobalStyle />
      <Mainpage />
    </>
  );
}
