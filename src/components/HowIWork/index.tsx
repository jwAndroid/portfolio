import { Fragment, memo } from "react";

import SectionTitle from "../SectionTitle";

import { rows } from "./data";
import {
  Arrow,
  Card,
  CardDesc,
  CardNum,
  CardTitle,
  Pyramid,
  Row,
  Section,
} from "./styles";

function HowIWork() {
  return (
    <Section>
      <SectionTitle>How I Work</SectionTitle>
      <Pyramid>
        {rows.map((row, i) => (
          <Fragment key={row.cols}>
            {i > 0 && <Arrow />}
            <Row cols={row.cols}>
              {row.steps.map((step) => (
                <Card key={step.n} apex={row.cols === 1}>
                  <CardNum>{step.n}</CardNum>
                  <CardTitle>{step.title}</CardTitle>
                  <CardDesc>{step.desc}</CardDesc>
                </Card>
              ))}
            </Row>
          </Fragment>
        ))}
      </Pyramid>
    </Section>
  );
}

export default memo(HowIWork);
