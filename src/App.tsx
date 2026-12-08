import './styles/theme.css';
import './styles/global.css';
import {Heading} from './components/Heading';
import { TimerIcon } from 'lucide-react';

export function App() {
  return (
    <>
    <Heading>
      Olá mundo! 
      <button>
       <TimerIcon />
        Click me
      </button>
    </Heading>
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
