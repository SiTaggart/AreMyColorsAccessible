import React, { ReactNode, ReactElement } from "react";
import styled from "@emotion/styled";

interface FormLabelProps {
  children: ReactNode;
  htmlFor: string;
  variant?: "large" | "compact" | undefined;
}

interface StyledLabelProps {
  variant?: "large" | "compact" | undefined;
}

const getFontSize = (props: StyledLabelProps): string => {
  switch (props.variant) {
    case "large": {
      return "2.5rem";
    }

    case "compact": {
      return "1rem";
    }

    default: {
      return "1.2rem";
    }
  }
};

const StyledLabel = styled.label<StyledLabelProps>`
  display: inline-block;
  font-size: ${getFontSize};
  margin-bottom: ${(props: StyledLabelProps): string =>
    props.variant === "compact" ? "0" : "0.5rem"};
  width: 100%;
`;

const FormLabel: React.FC<FormLabelProps> = ({
  children,
  htmlFor,
  variant,
}: FormLabelProps): ReactElement<HTMLLabelElement> => (
  <StyledLabel htmlFor={htmlFor} variant={variant}>
    {children}
  </StyledLabel>
);

export { FormLabel };
