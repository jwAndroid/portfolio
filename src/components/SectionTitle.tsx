import styled from "@emotion/styled";

const SectionTitle = styled.h2(({ theme }) => ({
  margin: 0,
  display: "flex",
  alignItems: "center",
  gap: 12,
  fontSize: 14,
  fontWeight: 700,
  letterSpacing: "0.15em",
  textTransform: "uppercase",
  color: theme.color.chip,

  "&::before": {
    content: '""',
    width: 28,
    height: 1,
    background: theme.color.chip,
  },
}));

export default SectionTitle;
