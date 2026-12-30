import { useTheme } from "@emotion/react";
import { memo } from "react";

import { defaultItems, TickerItem } from "./data";
import {
  Category,
  CopyGroup,
  Icon,
  Item,
  MaskView,
  FxWrap,
  Name,
  Strip,
  Track,
  Veil,
} from "./styles";

type TechTickerProps = {
  items?: TickerItem[];
  duration?: number;
  ctaLabel?: string;
  ctaHref?: string;
};

function TechTicker({
  items = defaultItems,
  duration = 64,
  ctaLabel,
  ctaHref,
}: TechTickerProps) {
  const theme = useTheme();
  const { isLight } = theme;

  return (
    <Strip>
      <FxWrap className="tt-mask">
        <MaskView>
          <Track className="tt-track" duration={duration}>
            {[0, 1].map((copy) => (
              <CopyGroup key={copy} aria-hidden={copy === 1 || undefined}>
                {items.map((item) => (
                  <Item key={item.name}>
                    <Icon
                      src={item.icon}
                      alt=""
                      style={
                        item.invertOnLight && isLight
                          ? { filter: "invert(1)" }
                          : undefined
                      }
                    />
                    <Name>{item.name}</Name>
                    <Category>{item.category}</Category>
                  </Item>
                ))}
              </CopyGroup>
            ))}
          </Track>
        </MaskView>
      </FxWrap>

      {ctaLabel && ctaHref && (
        <Veil className="tt-veil" to={ctaHref}>
          {ctaLabel} <b>→</b>
        </Veil>
      )}
    </Strip>
  );
}

export default memo(TechTicker);
