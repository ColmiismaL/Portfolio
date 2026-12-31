import styled from 'styled-components';
import Code from './highlight';
import AsciiIssues from './asciiIssues';
import {
  ProjectButton,
  ProjectRow,
  refactorCommit,
  type ProjectId,
} from './projectStyles';

const Paragraph = styled.p`
  font-size: 0.9em;
  line-height: 1.6em;
  color: #333;
`;

const Subtitle = styled.h2`
  font-size: 1.5em;
  color: #666;
`;

interface DetailProps {
  project: ProjectId;
  onBack: () => void;
}

const details = {
  cinema: { title: '일요시네마', Issues: CinemaIssues },
  next: { title: 'Next.js 써보기', Issues: NextIssues },
  portfolio: { title: '포트폴리오 리팩토링', Issues: PortfolioIssues },
  ascii: { title: 'Photo to ASCII', Issues: AsciiIssues },
} satisfies Record<ProjectId, { title: string; Issues: React.ComponentType }>;

export default function ProjectDetail({ project, onBack }: DetailProps) {
  const { title, Issues } = details[project];
  return (
    <div>
      <ProjectRow>
        <Subtitle>{title}</Subtitle>
        <ProjectButton onClick={onBack}>돌아가기</ProjectButton>
      </ProjectRow>
      <Issues />
    </div>
  );
}

function NextIssues() {
  return (
    <Paragraph>
      <br />
      넥스트 js를 사용하여 서버와 프론트 간의 연결 공부 <br />
      프로젝트 기간 : 2023.10.07 ~ 2023..
    </Paragraph>
  );
}

function PortfolioIssues() {
  return (
    <>
      <Paragraph>
        <br />
        2023년에 만든 이 페이지를 다시 빌드하면서, 방문자가 보던 화면과 동작을
        유지하는 것을 첫 번째 목표로 삼았습니다. 비교 기준은 당시 GitHub Pages에
        배포했던 파일입니다.
      </Paragraph>
      <Paragraph>
        <br />
        <strong>1. 코드 예제 세 개에 얼마나 많은 문법이 필요할까?</strong>
        <br />
        일요시네마 상세 화면에는 예제가 세 개뿐인데 Highlight.js 전체와
        Prism.js를 함께 불러오고 있었습니다. 기존 화면에서 자동 감지된 문법 세
        개만 등록하고, Prism.js를 제거하면서 달라진 글꼴과 줄 간격은 CSS로
        맞췄습니다.
      </Paragraph>
      <Code
        language="plaintext"
        codeInput={`import hljs from 'highlight.js/lib/core';
import lasso from 'highlight.js/lib/languages/lasso';

hljs.registerLanguage('lasso', lasso);`}
      />
      <Paragraph>
        <strong>2. 마우스를 움직일 때마다 목록도 다시 그려야 할까?</strong>
        <br />
        일요시네마 제목에 마우스를 올리면 미리보기가 포인터를 따라갑니다. 좌표를
        React 상태로 관리하니 포인터가 움직일 때마다 프로젝트 목록도 다시
        렌더링됐습니다. 미리보기 요소를 useRef로 참조하고 위치만 바꾸도록
        수정했습니다.
      </Paragraph>
      <Code
        language="plaintext"
        codeInput={`const poster = useRef<HTMLSpanElement>(null);

function move(event: MouseEvent) {
  if (!poster.current) return;
  const x = event.clientX + 15;
  const y = event.clientY + 15;
  poster.current.style.transform = \`translate(\${x}px, \${y}px)\`;
}`}
      />
      <Paragraph>
        <strong>3. 바뀐 코드가 같은 화면을 보여 주는지 어떻게 확인할까?</strong>
        <br />
        프로젝트 선택은 한 화면에서만 쓰여 Redux 대신 useState로 관리했습니다.
        이때 소스에서 빠져 있던 Next.js 상세 화면을 배포본에 남은 내용으로
        복원했습니다. Playwright로 상세 화면 진입과 복귀, 6초 뒤 안내창 닫힘,
        미리보기 이동과 이미지 교체를 검사했습니다.
      </Paragraph>
      <Paragraph>
        <br />
        데스크톱과 모바일에서 메인과 두 상세 화면을 비교했습니다. 여섯 화면의
        문구가 모두 일치했고, 데스크톱 두 화면에서 카드 모서리만 각각 10픽셀,
        5픽셀 차이가 났습니다.
      </Paragraph>
      <Paragraph>
        <br />
        <strong>리팩토링 직후 JavaScript 파일 크기</strong>
        <br />
        압축 전 1,198 KB → 307 KB (약 74% 감소)
        <br />
        gzip 압축 후 391 KB → 104 KB (약 73% 감소)
        <br />
        <a href={refactorCommit}>GitHub에서 변경 내역 보기</a>
      </Paragraph>
    </>
  );
}

function CinemaIssues() {
  return (
    <>
      <Paragraph>
        <br />
        영화 소개(예고편), 유튜브 요약본!! /별점/리뷰 사이트 <br />팀 명 :
        일요시네마 <br /> 프로젝트 명 : 일요시네마 <br /> 프로젝트 기간 :
        2023.08.25 ~ 2023.09.19
      </Paragraph>
      <Paragraph>
        <br />
        1. 스타일드 컴포넌트 관련 props 이슈
      </Paragraph>
      <Code
        language="lasso"
        codeInput={`const HeaderStyle = styled.header<{ $scrolled: boolean }>'
        background-color: \${(props) =>
          props.$scrolled ? '#1d1d1d' : 'transparent'};
        ';`}
      />
      <Paragraph>
        스타일드 컴포넌트에 props를 건네줄 때 $를 붙여야 자식 요소에 예를 들어
        다른 하위 div에 div scrolled:=false 같은 불필요한 요소가 붙는 경우를
        막을 수 있습니다. 처음 작업할 때는 그걸 모르고 그냥 넘겨버려서 에러가
        여러 차례 나기도 했었습니다.
      </Paragraph>
      <Paragraph>
        <br />
        2. typescript의 type을 any로 설정하는 부분
      </Paragraph>
      <Code
        language="perl"
        codeInput={`"@typescript-eslint/no-explicit-any": "warn",
"no-unused-vars": "off",
"@typescript-eslint/no-unused-vars": "warn",`}
      />
      <Paragraph>
        원래 typescript에서 type을 any로 설정하는 것을 지양하는 것이 맞기 때문에
        에러를 주지만 저는 당장에 서버에서 들어오는 리스폰스가 아직 정해져있지
        않기 때문에 any를 warn으로 해주는 것으로 처리했었습니다. 초창기나
        테스트등이 필요할 때는 타입스크립트 설정을 통해서 경고를 주고 안주고를
        바꿔두는게 편할 듯 싶습니다.
      </Paragraph>
      <Paragraph>
        <br />
        3. seo와 웹표준화 등과 관련한 이슈
      </Paragraph>
      <Code
        language="abnf"
        codeInput={` <meta charset="UTF-8" />
<meta name="title" content="일요시네마" />
<meta name="description" content="추천영화(예고편) 별점/댓글 프로젝트" />
<meta name="keywords" content="영화, 평점, 예고편" />
<meta name="author" content="FE 김희목, FE 서강의, FE 정진용, BE 박찬우, BE 김동주, Be 장정규" />
<meta name="copyright" content="© 2023, 이 작품은 MIT 라이센스에 따라 배포됩니다." />
<meta property="og:title" content="일요시네마" />
<meta property="og:description" content="추천영화(예고편) 별점/댓글 프로젝트" />
<meta property="og:image" content="https://main-project-vite.s3.amazonaws.com/Group35.png" />
<title>일요시네마 - 추천영화(예고편) 별점/댓글 프로젝트</title>`}
      />
      <Paragraph>
        seo 최적화와 웹표준화 등을 시도하려 했었으며 meta 부분을 만들고
        section이나 title등 웹표준화 등을 시도하려고 하는 중입니다.
      </Paragraph>
    </>
  );
}
