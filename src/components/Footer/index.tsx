import { memo } from "react";
import { useNavigate } from "react-router-dom";

import Logo from "../Logo";

import { pageLinks, type FooterLinkItem } from "./data";
import {
  Copy,
  GithubIcon,
  Inner,
  MailIcon,
  Root,
  Row,
  RowLink,
  Sub,
} from "./styles";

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

function Footer() {
  const navigate = useNavigate();

  return (
    <Root>
      <Inner>
        <Logo fontSize={56}>JW</Logo>

        <Sub>Mobile / Frontend Developer</Sub>

        <a href="https://github.com/jwAndroid" target="_blank" rel="noreferrer">
          <GithubIcon />
        </a>
        <MailIcon onClick={() => navigate("/about")} />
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

        <Copy>
          © {new Date().getFullYear()} JW. All rights reserved.
          <br />
          <span>Seoul, KR — {new Date().getFullYear()}</span>
        </Copy>
      </Inner>
    </Root>
  );
}

export default memo(Footer);
