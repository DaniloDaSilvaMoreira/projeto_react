import './styles/theme.css';
import './styles/global.css';
import {Heading} from './components/Heading';

export function App() {
  console.log('0i');

  return (
    <>
    <Heading attr={123} attr2='String'>Olá mundo!</Heading>
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua.
      </p>
      <p>
        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi
        ut aliquip ex ea commodo consequat.
      </p>
    </>
  );
}
