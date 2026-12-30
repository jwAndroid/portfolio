import { memo, type CSSProperties } from "react";

import SectionTitle from "../SectionTitle";

import { nowFlow, pastFlow, type FlowEntry } from "./data";
import {
  Flow,
  FlowItem,
  FlowItems,
  FlowLine,
  ItemDesc,
  ItemRole,
  ItemYear,
  Section,
} from "./styles";

function FlowRow({
  dir,
  cols,
  items,
}: {
  dir: "past" | "now";
  cols: number;
  items: FlowEntry[];
}) {
  return (
    <Flow>
      <FlowLine dir={dir} />
      <FlowItems cols={cols}>
        {items.map((item) => (
          <FlowItem key={item.year} now={item.now}>
            <ItemYear>{item.year}</ItemYear>
            <ItemRole>{item.role}</ItemRole>
            <ItemDesc>{item.desc}</ItemDesc>
          </FlowItem>
        ))}
      </FlowItems>
    </Flow>
  );
}

function CareerTimeline({ style }: { style?: CSSProperties }) {
  return (
    <Section style={style}>
      <SectionTitle>Experience</SectionTitle>
      <FlowRow dir="past" cols={4} items={pastFlow} />
      <FlowRow dir="now" cols={3} items={nowFlow} />
    </Section>
  );
}

export default memo(CareerTimeline);
