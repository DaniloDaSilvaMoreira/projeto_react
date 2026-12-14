import { Container } from '../../components/Container';
import { CountDown } from '../../components/CountDown';
import { MainTemplate } from '../../templates/MainTemplate';
import { Mainform } from '../../components/MainForm';

export function Home() {
  return (
    <MainTemplate>
      <Container>
        <CountDown />
      </Container>

      <Container>
        <Mainform />
      </Container>
    </MainTemplate>
  );
}
