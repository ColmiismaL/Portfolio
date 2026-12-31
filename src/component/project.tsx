import { styled } from 'styled-components';
import gitcatpng from '../asset/gitcat.png';
import linkpng from '../asset/link.png';
import { useRef, type MouseEvent } from 'react';
import {
  ProjectButton,
  ProjectRow,
  refactorCommit,
  type ProjectId,
} from './projectStyles';

const previews = [
  'https://user-images.githubusercontent.com/129961035/268938150-9332c02b-38ff-46e9-aaea-6c2fc07b2819.gif',
  'https://user-images.githubusercontent.com/129961035/268938130-12a2b51c-7716-40e8-826a-580e88667142.gif',
];

const MoviePoster = styled.span`
  width: 524px;
  height: 326px;

  background-position: center;
  background-size: cover;
  background-repeat: no-repeat;
  background-color: white;

  z-index: 300;

  visibility: hidden;

  position: fixed;
  top: 0;
  left: 0;

  pointer-events: none;
`;

const CinemaTitle = styled.p`
  font-size: 1em;
  line-height: 1.6em;
  color: #ffbb00;
  cursor: default;

  font-weight: 700;

  &:hover ${MoviePoster} {
    visibility: visible;
  }
`;

const Paragraph = styled.p`
  font-size: 1em;
  line-height: 1.6em;
  color: #333;
`;

const LinkIcon = styled.img`
  margin-left: 5px;
  height: 1rem;
  width: 1rem;
`;

const ProjectTitle = styled.div`
  display: flex;
`;

const ProjectInfo = styled.div`
  display: flex;
  flex-direction: column;
`;

function CinemaPreview() {
  const poster = useRef<HTMLSpanElement>(null);
  const nextPreview = useRef(0);

  function move(event: MouseEvent) {
    if (!poster.current) return;
    poster.current.style.transform = `translate(${event.clientX + 15}px, ${event.clientY + 15}px)`;
  }

  function show(event: MouseEvent) {
    if (!poster.current) return;
    poster.current.style.backgroundImage = `url(${previews[nextPreview.current]})`;
    nextPreview.current = (nextPreview.current + 1) % previews.length;
    move(event);
  }

  return (
    <CinemaTitle onMouseEnter={show} onMouseMove={move}>
      <MoviePoster ref={poster} aria-hidden="true" />
      일요시네마
    </CinemaTitle>
  );
}

export default function Projectcom({
  onSelect,
}: {
  onSelect: (project: ProjectId) => void;
}) {
  return (
    <>
      <ProjectRow>
        <ProjectInfo>
          <ProjectTitle>
            <CinemaPreview />
            <a href="https://github.com/codestates-seb/seb45_main_001">
              <LinkIcon src={gitcatpng} alt="깃헙링크"></LinkIcon>
            </a>
            <a href="http://main-project-vite.s3-website.ap-northeast-2.amazonaws.com/">
              <LinkIcon src={linkpng} alt="배포링크"></LinkIcon>
            </a>
          </ProjectTitle>
          <Paragraph>
            &nbsp;로그인, 회원가입 및 회원정보 검색 기능 담당
          </Paragraph>
        </ProjectInfo>
        <ProjectButton onClick={() => onSelect('cinema')}>
          이슈 보기
        </ProjectButton>
      </ProjectRow>
      <ProjectRow>
        <ProjectInfo>
          <ProjectTitle>
            <Paragraph>Nextjs 써보기</Paragraph>
            <a href="https://github.com/ColmiismaL/solofullproject">
              <LinkIcon src={gitcatpng} alt="깃헙링크"></LinkIcon>
            </a>
            <a href="/">
              <LinkIcon src={linkpng} alt="배포링크"></LinkIcon>
            </a>
          </ProjectTitle>
          <Paragraph>
            &nbsp;넥스트 js를 사용하여 서버와 프론트 간의 연결 공부
          </Paragraph>
        </ProjectInfo>
        <ProjectButton onClick={() => onSelect('next')}>
          이슈 보기
        </ProjectButton>
      </ProjectRow>
      <ProjectRow>
        <ProjectInfo>
          <ProjectTitle>
            <Paragraph>포트폴리오 리팩토링</Paragraph>
            <a href="https://github.com/ColmiismaL/Portfolio">
              <LinkIcon src={gitcatpng} alt="포트폴리오 저장소" />
            </a>
            <a href={refactorCommit}>
              <LinkIcon src={linkpng} alt="리팩토링 변경 내역" />
            </a>
          </ProjectTitle>
          <Paragraph>
            &nbsp;기존 화면을 유지하며 JavaScript 용량 74% 절감
          </Paragraph>
        </ProjectInfo>
        <ProjectButton onClick={() => onSelect('portfolio')}>
          이슈 보기
        </ProjectButton>
      </ProjectRow>
      <ProjectRow>
        <ProjectInfo>
          <ProjectTitle>
            <Paragraph>Photo to ASCII</Paragraph>
          </ProjectTitle>
          <Paragraph>
            &nbsp;자체 이미지 변환 알고리즘 구현 · ASCII 썸네일 데이터 크기
            98.04% 감소
          </Paragraph>
        </ProjectInfo>
        <ProjectButton onClick={() => onSelect('ascii')}>
          이슈 보기
        </ProjectButton>
      </ProjectRow>
    </>
  );
}
