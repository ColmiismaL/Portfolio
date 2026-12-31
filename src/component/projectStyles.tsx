import styled from 'styled-components';
export type ProjectId = 'cinema' | 'next' | 'portfolio' | 'ascii';

export const refactorCommit =
  'https://github.com/ColmiismaL/Portfolio/commit/bfa84174a54272c98afef2448cad92b7757ec6c7';

export const ProjectRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
`;

export const ProjectButton = styled.button`
  width: 80px;
  height: 32px;
  background-color: #ffbb00;
  color: #1d1d1d;
  border: none;
  text-align: center;
  align-items: center;
  text-decoration: none;
  display: inline-block;
  font-size: 12px;
  margin: 4px 2px;
  cursor: pointer;
  border-radius: 2px;
  transition: background-color 0.3s;
  margin-right: 5%;

  &:hover {
    background-color: #ffd76a;
  }
`;
