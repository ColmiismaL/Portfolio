import styled from 'styled-components';
import { useState } from 'react';
import Stackcom from '../component/stack';
import Projectcom from '../component/project';
import Educom from '../component/edu';
import Introcom from '../component/int';
import ProjectDetail from '../component/projectDetail';
import InstructionPopup from '../component/instructionpopup';
import type { ProjectId } from '../component/projectStyles';

const Container = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #1d1d1d;
`;

const Card = styled.div`
  display: flex;
  width: 70%;
  height: 85vh;
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const LeftSection = styled.div`
  width: 25%;
  padding: 30px;
  box-sizing: border-box;
  overflow-y: auto;
`;

const RightSection = styled.div`
  width: 75%;
  padding: 30px;
  background-color: #f9f9f9;
  box-sizing: border-box;
  overflow-y: auto;
`;

const Title = styled.h1`
  font-size: 2.5em;
  margin-bottom: 20px;
`;

const Subtitle = styled.h2`
  font-size: 1.5em;
  margin-bottom: 20px;
  color: #666;
`;

const Section = styled.section`
  margin-bottom: 30px;
`;

export default function Mainpage() {
  const [activeProject, setActiveProject] = useState<ProjectId | null>(null);

  return (
    <Container>
      <InstructionPopup />
      <Card>
        <LeftSection>
          <Title>서강의</Title>
          <Subtitle>프론트엔드 개발자</Subtitle>
          <Introcom />
        </LeftSection>
        <RightSection key={activeProject ?? 'list'}>
          {activeProject ? (
            <ProjectDetail
              project={activeProject}
              onBack={() => setActiveProject(null)}
            />
          ) : (
            <>
              <Section>
                <Subtitle>스택 & 기술</Subtitle>
                <Stackcom />
              </Section>
              <Section>
                <Subtitle>프로젝트</Subtitle>
                <Projectcom onSelect={setActiveProject} />
              </Section>
              <Section>
                <Subtitle>교육</Subtitle>
                <Educom />
              </Section>
            </>
          )}
        </RightSection>
      </Card>
    </Container>
  );
}
