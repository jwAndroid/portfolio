import { memo } from "react";
import { useNavigate } from "react-router-dom";
import { css } from "@emotion/react";
import type { Theme } from "@emotion/react";
import styled from "@emotion/styled";
import { FaGithub } from "react-icons/fa";
import { MdMail } from "react-icons/md";

import Mark from "./Mark";

/* ---------- types ---------- */
interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
}

const pageLinks: FooterLinkItem[] = [
  { label: "Projects", href: "/projects" },
  { label: "Skills", href: "/skills" },
  { label: "Contact", href: "/contact" },
];

/* ---------- styles ---------- */
const mobile = "@media (max-width: 640px)";

const Root = styled.footer`
  background: ${({ theme }) => theme.color.surface};
  border-top: 1px solid ${({ theme }) => theme.color.border};
  color: ${({ theme }) => theme.color.text};
  padding: 56px 32px;

  ${mobile} {
    padding: 40px 20px;
  }
`;

const Inner = styled.div`
  max-width: 1140px;
  margin: 0 auto;
`;

const TopRow = styled.div(({ theme }) => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  fontSize: 13,
  color: theme.color.textSecondary,
  paddingBottom: 28,
  marginBottom: 32,
  borderBottom: `1px solid ${theme.color.border}`,

  [mobile]: {
    flexDirection: "column",
    alignItems: "flex-start",
    gap: 8,
  },
}));

const StatusDot = styled.span`
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #22c55e;
  margin-right: 6px;
  box-shadow: 0 0 8px #22c55e;
`;

const Sub = styled.p`
  color: ${({ theme }) => theme.color.textSecondary};
  font-size: 15px;
  margin-bottom: 24px;
`;

const Row = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  border-top: 1px solid ${({ theme }) => theme.color.border};
  padding-top: 28px;

  ${mobile} {
    gap: 20px;
  }
`;

const rowLinkStyles = ({ theme }: { theme: Theme }) => css`
  font-size: 14px;
  color: ${theme.color.text};
  transition: color 0.2s;

  &:hover {
    color: ${theme.color.chip};
  }
`;

const RowLink = styled.a`
  ${rowLinkStyles}
`;

const Copy = styled.div`
  margin-top: 48px;
  font-size: 12px;
  color: ${({ theme }) => theme.color.textSecondary};
`;

/* ---------- components ---------- */
function FooterNavLink({ label, href, external }: FooterLinkItem) {
  const navigate = useNavigate();

  if (external) {
    return (
      <RowLink href={href} target="_blank" rel="noreferrer">
        {label}
      </RowLink>
    );
  }

  if (href.startsWith("/")) {
    return (
      <RowLink
        href={href}
        onClick={(e) => {
          e.preventDefault();
          navigate(href);
        }}
      >
        {label}
      </RowLink>
    );
  }

  return <RowLink href={href}>{label}</RowLink>;
}

const MailIcon = styled(MdMail)(({ theme }) => ({
  color: theme.color.text,
  fontSize: 28,
  marginLeft: 14,
  cursor: "grabbing",
  marginBottom: 24,
}));

const GithubIcon = styled(FaGithub)(({ theme }) => ({
  color: theme.color.text,
  fontSize: 28,
  cursor: "grabbing",
  marginBottom: 24,
}));

function Footer() {
  const navigate = useNavigate();

  return (
    <Root>
      <Inner>
        <TopRow>
          <span>
            <StatusDot />
            Available for work
          </span>

          <span>Seoul, KR — {new Date().getFullYear()}</span>
        </TopRow>

        <Mark fontSize={56}>JW</Mark>

        <Sub>Software Developer &amp; Builder</Sub>

        <a href="https://github.com/jwAndroid" target="_blank" rel="noreferrer">
          <GithubIcon />
        </a>

        <MailIcon onClick={() => navigate("/contact")} />

        <Row>
          {pageLinks.map((link) => (
            <FooterNavLink
              key={link.label}
              label={link.label}
              href={link.href}
              external={link.external}
            />
          ))}
        </Row>

        <Copy>© {new Date().getFullYear()} JW. All rights reserved.</Copy>
      </Inner>
    </Root>
  );
}

export default memo(Footer);
