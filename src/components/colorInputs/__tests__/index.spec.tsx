import { render, fireEvent } from "@testing-library/react";
import ColorCombos, { ColorCombo } from "color-combos";
import { ColorInputs } from "..";
import { type HomeContextInterface } from "../../../context/home";

const homeContext = await import("../../../context/home");

describe("ColorInputs", (): void => {
  let colorCombos: Array<ColorCombo> | false;
  let mockContext: HomeContextInterface;
  let handleAlgorithmChange: HomeContextInterface["handleAlgorithmChange"];
  let handleBackgroundColorInputChange: (value: string) => void;
  let handleTextColorInputChange: (value: string) => void;

  vi.spyOn(homeContext, "useSiteData").mockImplementation((): HomeContextInterface => mockContext);

  beforeAll((): void => {
    handleAlgorithmChange = vi.fn();
    handleBackgroundColorInputChange = vi.fn<(value: string) => void>();
    handleTextColorInputChange = vi.fn<(value: string) => void>();
  });

  beforeEach((): void => {
    vi.clearAllMocks();
    colorCombos = ColorCombos(["#fff", "#000"]);

    if (colorCombos !== false) {
      mockContext = {
        handleAlgorithmChange,
        handleBackgroundColorInputChange,
        handleTextColorInputChange,
        siteData: {
          algorithm: "wcag2",
          background: "#000",
          colorCombos,
          isLight: false,
          textColor: "#fff",
        },
      };
    }
  });

  it("renders without crashing", (): void => {
    const { asFragment } = render(<ColorInputs />);
    expect(asFragment()).toMatchSnapshot();
  });

  it("should call the handleTextColorInputChange callback on text color change", (): void => {
    const { getByTestId } = render(<ColorInputs />);
    fireEvent.change(getByTestId("textColor"), { target: { value: "#ccc" } });
    expect(handleTextColorInputChange).toHaveBeenCalledWith("#ccc");
  });

  it("should call the handleBackgroundColorInputChange callback on background color change", (): void => {
    const { getByTestId } = render(<ColorInputs />);
    fireEvent.change(getByTestId("background"), { target: { value: "#ccc" } });
    expect(handleBackgroundColorInputChange).toHaveBeenCalledWith("#ccc");
  });

  it("should call the handleAlgorithmChange callback on algorithm change", (): void => {
    const { getByRole } = render(<ColorInputs />);
    fireEvent.click(getByRole("radio", { name: "APCA" }));
    expect(handleAlgorithmChange).toHaveBeenCalledWith("apca");
  });

  it("should call the handleTextColorInputChange callback on text color slider change", (): void => {
    const { getByTestId } = render(<ColorInputs />);
    fireEvent.change(getByTestId("textColor-hsl-Lightness"), { target: { value: 12 } });
    expect(handleTextColorInputChange).toHaveBeenCalledWith("#1F1F1F", "textColor-hsl");
  });

  it("should call the handleBackgroundColorInputChange callback on background color slider change", (): void => {
    const { getByTestId } = render(<ColorInputs />);
    fireEvent.change(getByTestId("background-hsl-Lightness"), { target: { value: "90" } });
    expect(handleBackgroundColorInputChange).toHaveBeenCalledWith("#E6E6E6", "background-hsl");
  });
});
