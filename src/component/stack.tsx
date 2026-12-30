import { styled } from 'styled-components';
import Javascript from '../asset/Javascript.svg';
import ReactLogo from '../asset/React.svg';
import Typescript from '../asset/Typescript.svg';
import HTML5 from '../asset/HTML5.svg';
import CSS3 from '../asset/CSS3.svg';
import Redux from '../asset/Redux.svg';
import Vite from '../asset/Vite.svg';
import Git from '../asset/Git.svg';
import Amazon_S3 from '../asset/Amazon_S3.svg';

const Stack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  font-size: 1em;
  line-height: 1.6em;
  color: #333;
  padding: 0;
`;

const Stackli = styled.li`
  font-size: 1em;
  line-height: 1.6em;
  list-style-type: none;
`;

const skills = [
  ['Javascript', Javascript],
  ['React', ReactLogo],
  ['Typescript', Typescript],
  ['HTML5', HTML5],
  ['CSS3', CSS3],
  ['Redux', Redux],
  ['Vite', Vite],
  ['Git', Git],
  ['Amazon S3', Amazon_S3],
] as const;

export default function Stackcom() {
  return (
    <Stack>
      {skills.map(([name, icon]) => (
        <Stackli key={name}>
          <img src={icon} alt={name} />
        </Stackli>
      ))}
    </Stack>
  );
}
