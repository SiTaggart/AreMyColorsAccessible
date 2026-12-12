import React, { ReactElement } from "react";
import styled from "@emotion/styled";
import { ColorCombo } from "color-combos";
import { ColorCard } from "../color-card";
import { FormInput } from "../form-input";
import { HslSliders } from "../hsl-sliders";
import type { ContrastAlgorithm } from "../../types";
import { getContrastDisplayResult } from "../../utils/contrast-results";

export interface ColorMatrixProps {
  algorithm: ContrastAlgorithm;
  colorCombos: Array<ColorCombo>;
  colors: Array<string>;
  onColorChange: (newColor: string, index: number) => void;
}

const StyledColorMatrix = styled.section`
  margin-top: 3rem;
  overflow-x: auto;
`;

const StyledColorMatrixTable = styled.table`
  border-collapse: collapse;
  width: 100%;
`;

const StyledColorMatrixTr = styled.tr``;

const StyledColorMatrixTh = styled.th`
  font-weight: bold;
  padding: 0.5rem;

  &:first-of-type {
    padding-left: 0;
  }
`;

const StyledColorMatrixTd = styled.td`
  border: solid 1px #fff;
  padding: 0.5rem;
`;

const slotIdsForLength = (length: number, current: Array<string>): Array<string> => {
  if (current.length === length) {
    return current;
  }

  const next = current.slice(0, length);

  while (next.length < length) {
    next.push(crypto.randomUUID());
  }

  return next;
};

const ColorMatrix: React.FC<ColorMatrixProps> = ({
  algorithm,
  colorCombos,
  colors,
  onColorChange,
}: ColorMatrixProps): ReactElement<HTMLDivElement> => {
  const [storedSlotIds, setStoredSlotIds] = React.useState<Array<string>>(() =>
    slotIdsForLength(colorCombos.length, []),
  );

  const slotIds = slotIdsForLength(colorCombos.length, storedSlotIds);

  if (slotIds !== storedSlotIds) {
    setStoredSlotIds(slotIds);
  }

  return (
    <StyledColorMatrix>
      <StyledColorMatrixTable>
        <thead>
          <StyledColorMatrixTr data-testid="colorMatrix-tr">
            <td
              style={{
                width: "6rem",
              }}
            />
            {colorCombos.map((color, index): ReactElement => (
              <StyledColorMatrixTh data-testid="colorMatrix-th" key={slotIds[index]} scope="col">
                <FormInput
                  ariaLabel="hex colour code"
                  css={{
                    marginBottom: "0.5rem",
                  }}
                  data-testid={`colorhex-${index}`}
                  id={`colorhex-${index}`}
                  onChange={(e): void => onColorChange(e.target.value, index)}
                  value={colors[index]}
                />
                <HslSliders
                  data-testid={`hsl-${index}`}
                  id={`hsl-${index}`}
                  onChange={(hex): void => onColorChange(hex, index)}
                  value={color.hex}
                  variant="compact"
                />
              </StyledColorMatrixTh>
            ))}
          </StyledColorMatrixTr>
        </thead>
        <tbody>
          {colorCombos.map((color, index): ReactElement => (
            <StyledColorMatrixTr data-testid="colorMatrix-tr" key={slotIds[index]}>
              <StyledColorMatrixTh data-testid="colorMatrix-th" scope="row">
                {color.hex}
              </StyledColorMatrixTh>
              {color.combinations.map((combo, comboIndex): ReactElement => {
                const result = getContrastDisplayResult(combo, algorithm, "compact");

                return (
                  <React.Fragment key={`${slotIds[index]}-${slotIds[comboIndex]}`}>
                    {index === comboIndex && <StyledColorMatrixTd>&nbsp;</StyledColorMatrixTd>}
                    <StyledColorMatrixTd
                      style={{
                        backgroundColor: combo.hex,
                      }}
                    >
                      <ColorCard
                        color={color.hex}
                        heading={result.heading}
                        metricLabel={result.metricLabel}
                        metricValue={result.metricValue}
                        rows={result.rows}
                      />
                    </StyledColorMatrixTd>
                  </React.Fragment>
                );
              })}
            </StyledColorMatrixTr>
          ))}
        </tbody>
      </StyledColorMatrixTable>
    </StyledColorMatrix>
  );
};

export { ColorMatrix };
