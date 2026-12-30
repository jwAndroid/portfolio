import { css } from "@emotion/react";
import type { Theme } from "@emotion/react";
import styled from "@emotion/styled";
import { FaGithub } from "react-icons/fa";
import { MdMail } from "react-icons/md";

import { SMALL } from "../../styles/breakpoints";

export const Root = styled.footer`
  background: ${({ theme }) => theme.color.surface};
  border-top: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.text};
  padding: 56px 32px;

  ${SMALL} {
    padding: 40px 20px;
  }
`;

export const Inner = styled.div`
  max-width: 1280px;
  margin: 0 auto;
`;

export const Sub = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  margin-bottom: 24px;
`;

export const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  padding-top: 28px;

  ${SMALL} {
    gap: 20px;
  }
`;

export const rowLinkStyles = ({ theme }: { theme: Theme }) => css`
  font-size: 14px;
  color: ${theme.color.text};
  transition: color 0.2s;

  &:hover {
    color: ${theme.color.chip};
  }
`;

export const RowLink = styled.a`
  ${rowLinkStyles}
`;

export const Copy = styled.div`
  margin-top: 24px;
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
`;

export const MailIcon = styled(MdMail)(({ theme }) => ({
  color: theme.color.text,
  fontSize: 28,
  marginLeft: 14,
  cursor: "grabbing",
  marginBottom: 24,
}));

export const GithubIcon = styled(FaGithub)(({ theme }) => ({
  color: theme.color.text,
  fontSize: 28,
  cursor: "grabbing",
  marginBottom: 24,
}));
