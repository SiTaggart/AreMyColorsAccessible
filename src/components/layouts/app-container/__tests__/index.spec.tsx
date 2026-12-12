import { ReactElement } from "react";
import { renderWithRouter } from "../../../../test/render-with-router";
import { AppContainer } from "..";
import { SiteDataProvider } from "../../../../context/home";

function Child(): ReactElement<HTMLDivElement> {
  return <div />;
}

describe("AppContainer", (): void => {
  it("renders without crashing", (): void => {
    const { asFragment } = renderWithRouter(
      <SiteDataProvider
        initialSiteData={{
          background: "#000",
          colorCombos: [],
          isLight: false,
          textColor: "#fff",
        }}
      >
        <AppContainer>
          <Child />
        </AppContainer>
      </SiteDataProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });

  it("changes the footer link colors based on isLight prop", (): void => {
    const { asFragment } = renderWithRouter(
      <SiteDataProvider
        initialSiteData={{
          background: "#fff",
          colorCombos: [],
          isLight: true,
          textColor: "#000",
        }}
      >
        <AppContainer>
          <Child />
        </AppContainer>
      </SiteDataProvider>,
    );

    expect(asFragment()).toMatchSnapshot();
  });
});
