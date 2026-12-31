import styled from 'styled-components';

const Article = styled.article`
  font-size: 0.9em;
  line-height: 1.6;
  color: #333;

  p,
  h3,
  figure {
    margin-top: 1em;
  }

  h3 {
    font-size: 1em;
  }

  figure {
    container-type: inline-size;
    overflow-x: auto;
  }

  pre {
    color: #000;
    background: #fff;
    font-family: Consolas, monospace;
    font-size: clamp(8px, 2.6cqi, 14px);
    line-height: 1.08;
    width: max-content;
    margin: 0 auto;
  }

  figcaption {
    text-align: center;
    color: #666;
  }
`;

// 합성 풍경 이미지를 작품 등록과 같은 설정으로 변환한 뒤 실제 썸네일 함수로 축소했다.
const landscape = `+----------------------------------------------------------+
| :::::::::::::::::::::::::::::::::::::::::::::::::::::::: |
| :::::::::::::::::::::::::::::::::::::::::::::::::::::::: |
| ......................................   ............... |
| ...................................         ............ |
| .............-=+-.................          ............ |
| ...........-++++++-...............          ............ |
| ........:-++++++++++-..............         ............ |
| ......:=++++++++++++++-...:-+=-:....      .............: |
| d+:.:=++++++++++++++++++-=+++++++-:.........==:.....:=++ |
| fffdac+++++++++++++++++++++++++++++=-:...-cdffffa+++++++ |
| fffffffac+++++++++++++++++++++++++++++++dffffffffffffdac |
| ffffffffffdc+++++cadffdac+++++++++++cdffffffffffffffffff |
| fffffffffffffddffffffffffdac+++++cafffffffffffffffffffff |
| Offffffffffffffffffffffffffffacadfffffffffffffffffffffff |
| %%H#Odaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaccccccccccc |
| %%%%%%HOdc+-----------------------dfffffffff+----------- |
| %%%%%%%%%%%HOac========--====--===addddddddd+=-===+adfOH |
| %%%%%%%%%%%%%%%%#fa+--------------adffdddffdddfOH%%%%%%% |
| %%%%%%%%%%%%%%%%%%%%%Oda===--===--addf#H%%%%%%%%%%%%%%%% |
| %%%%%%%%%%%%%%%%%%%%%%%%%HOdcadfO#%%%%%%%%%%%%%%%%%%%%%% |
+----------------------------------------------------------+`;

export default function AsciiIssues() {
  return (
    <Article>
      <p>
        사진을 올리면 밝기에 따라 문자를 배치해 그림을 만드는 작품 게시판입니다.
        TypeScript로 이미지 변환 알고리즘을 직접 구현하고, 갤러리에서는 작은
        썸네일도 문자로 그려 ASCII 아트의 질감을 살렸습니다.
      </p>
      <h3>1. 사진의 밝기를 어떻게 문자로 표현할까?</h3>
      <p>
        Sharp로 투명한 부분을 흰색 배경에 합성하고 사진을 흑백으로 바꿨습니다.
        그다음 가로를 420칸으로 나누고, 글자가 가로보다 세로로 긴 점을 고려해
        원본 비율로 계산한 줄 수를 1.8로 나눴습니다.
      </p>
      <p>
        각 칸의 픽셀 밝기를 평균 내고 밝은 곳은 공백이나 점으로, 어두운 곳은
        #이나 @처럼 획이 많은 문자로 채웠습니다. 처음에는 가장 어두운 부분이
        하얗게 비었습니다. 검은색에 대응하는 문자표 끝에 공백이 남아 있어 이를
        제거했습니다.
      </p>
      <h3>2. 작은 썸네일에서도 명암을 유지하려면?</h3>
      <p>
        원문의 문자를 농도에 따라 숫자로 바꾸고, 한 구역의 평균 농도에 가장
        가까운 문자 하나를 골랐습니다. 작품 비율을 유지해 가로 56자, 세로 20줄
        안에 배치하고 여백과 테두리를 더했습니다.
      </p>
      <figure>
        <pre
          role="img"
          aria-label="겹쳐진 산과 호수 위에 해가 떠 있는 ASCII 풍경"
        >
          {landscape}
        </pre>
        <figcaption>풍경 예시를 변환한 문자 썸네일 · 60자 × 22줄</figcaption>
      </figure>
      <h3>3. ASCII 썸네일 데이터 크기 98.04% 감소</h3>
      <p>
        저장된 작품 54개의 ASCII 원문과 썸네일을 각각 합산했습니다. 압축 전
        UTF-8 텍스트 크기는 <strong>3,686,958바이트에서 72,414바이트</strong>로
        줄었습니다. 테두리와 줄바꿈을 포함해 썸네일 한 개는 1,341바이트입니다.
      </p>
      <p>
        게시글 목록에서는 원문을 제외했습니다. 갤러리에서는 Intersection
        Observer로 화면에 가까워진 작품의 썸네일만 요청하고, 작품을 선택했을 때
        원문을 불러옵니다.
      </p>
    </Article>
  );
}
