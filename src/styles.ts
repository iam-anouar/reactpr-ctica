import { css } from '@emotion/react';
import styled from '@emotion/styled';

export const globalStyles = css`
  * { box-sizing: border-box; }
  body { margin: 0; background: #eef2f6; color: #17283d; font: 16px system-ui; }
  h1 { font-size: 36px; margin: 8px 0; }
  h2 { margin: 8px 0; }
  small { font-weight: 700; letter-spacing: .07em; color: #168d9a; }
`;

export const Layout = styled.main`
  max-width: 980px;
  margin: auto;
  padding: 24px;
`;

export const Header = styled.header`
  background: #142c46;
  color: white;
  padding: 28px;
  border-radius: 16px;
  small { color: #7fe0e0; }
`;

export const Section = styled.section`
  background: white;
  border: 1px solid #d5dee8;
  border-radius: 12px;
  padding: 18px;
  margin: 12px 0;
`;

export const Controls = styled(Section)`
  display: flex;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
`;

export const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 12px;
  section { margin: 0; }
`;

const fieldStyles = css`
  font: inherit;
  padding: 9px 12px;
  border: 1px solid #b8c5d3;
  border-radius: 7px;
  margin: 3px;
`;

export const Button = styled.button`
  ${fieldStyles}
  background: #174d68;
  color: white;
  cursor: pointer;
  &:disabled { opacity: .45; cursor: default; }
`;

export const Select = styled.select`${fieldStyles}`;

export const Input = styled.input`
  ${fieldStyles}
  &:focus { outline: 3px solid #48b8c5; }
`;

export const ProductRow = styled.article`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #e0e6ec;
  padding: 5px;
`;
