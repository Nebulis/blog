import React from "react"
import renderer from "react-test-renderer"
import {
  ImageAsLandscape,
  ImageAsPortrait,
  ImageAsLandscapeOnTheLeft,
  ImageAsLandscapeOnTheRight,
  ImageAsPortraitOnTheLeft,
  ImageAsPortraitOnTheRight,
  Panorama,
  TwoImagesSameSizeOrToGroup,
  ImageAsTwoLandscapeLeftAndOnePortraitRight,
  R2Image,
} from "./layout"

// Helper to find rendered img elements and extract their srcSet
const findImgSrcSets = (tree: any): string[] => {
  const srcSets: string[] = []
  const collectSrcSets = (node: any) => {
    if (node && node.type === "img" && node.props && node.props.srcSet) {
      srcSets.push(node.props.srcSet)
    }
    if (node && node.children) {
      const children = Array.isArray(node.children) ? node.children : [node.children]
      children.forEach(collectSrcSets)
    }
  }
  collectSrcSets(tree)
  return srcSets
}

// Assertion helpers - ensure EXACTLY these breakpoints, no more
const expectLandscapeBreakpoints = (srcSet: string) => {
  expect(srcSet).toContain("1800w")
  expect(srcSet).toContain("1200w")
  expect(srcSet).toContain("600w")
  // Ensure no other breakpoints
  expect(srcSet).not.toContain("2400w")
}

const expectPortraitBreakpoints = (srcSet: string) => {
  expect(srcSet).toContain("1200w")
  expect(srcSet).toContain("600w")
  // Ensure no other breakpoints
  expect(srcSet).not.toContain("1800w")
  expect(srcSet).not.toContain("2400w")
}

const expectPanoramaBreakpoints = (srcSet: string) => {
  expect(srcSet).toContain("2400w")
  expect(srcSet).toContain("1800w")
  expect(srcSet).toContain("1200w")
  expect(srcSet).toContain("600w")
}

describe("rendered img srcSet breakpoints for each layout component", () => {
  it("imageAsLandscape - renders img with landscape breakpoints [1800, 1200, 600]", () => {
    const tree = renderer
      .create(
        <ImageAsLandscape>
          <R2Image namespace="test" name="test" />
        </ImageAsLandscape>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectLandscapeBreakpoints(srcSets[0])
  })

  it("imageAsPortrait - renders img with portrait breakpoints [1200, 600]", () => {
    const tree = renderer
      .create(
        <ImageAsPortrait>
          <R2Image namespace="test" name="test" />
        </ImageAsPortrait>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPortraitBreakpoints(srcSets[0])
  })

  it("imageAsLandscapeOnTheLeft - renders img with landscape breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsLandscapeOnTheLeft>
          <R2Image namespace="test" name="test" />
        </ImageAsLandscapeOnTheLeft>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectLandscapeBreakpoints(srcSets[0])
  })

  it("imageAsLandscapeOnTheRight - renders img with landscape breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsLandscapeOnTheRight>
          <R2Image namespace="test" name="test" />
        </ImageAsLandscapeOnTheRight>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectLandscapeBreakpoints(srcSets[0])
  })

  it("imageAsPortraitOnTheLeft - renders img with portrait breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortraitOnTheLeft>
          <R2Image namespace="test" name="test" />
        </ImageAsPortraitOnTheLeft>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPortraitBreakpoints(srcSets[0])
  })

  it("imageAsPortraitOnTheRight - renders img with portrait breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortraitOnTheRight>
          <R2Image namespace="test" name="test" />
        </ImageAsPortraitOnTheRight>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPortraitBreakpoints(srcSets[0])
  })

  it("panorama - renders img with panorama breakpoints [2400, 1800, 1200, 600]", () => {
    const tree = renderer
      .create(
        <Panorama>
          <R2Image namespace="test" name="test" />
        </Panorama>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPanoramaBreakpoints(srcSets[0])
  })

  it("twoImagesSameSizeOrToGroup - renders two imgs with portrait breakpoints", () => {
    const tree = renderer
      .create(
        <TwoImagesSameSizeOrToGroup>
          <R2Image namespace="test" name="test1" />
          <R2Image namespace="test" name="test2" />
        </TwoImagesSameSizeOrToGroup>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(2)
    srcSets.forEach(expectPortraitBreakpoints)
  })

  it("imageAsTwoLandscapeLeftAndOnePortraitRight - renders three imgs", () => {
    const tree = renderer
      .create(
        <ImageAsTwoLandscapeLeftAndOnePortraitRight>
          <R2Image namespace="test" name="test1" />
          <R2Image namespace="test" name="test2" />
          <R2Image namespace="test" name="test3" />
        </ImageAsTwoLandscapeLeftAndOnePortraitRight>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(3)
  })

  it("explicit orientation prop is NOT preserved (falls back to component default)", () => {
    const tree = renderer
      .create(
        <ImageAsPortrait>
          <R2Image namespace="test" name="test" orientation="landscape" />
        </ImageAsPortrait>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    // Default behavior: falls back to portrait breakpoints
    expectPortraitBreakpoints(srcSets[0])
    expect(srcSets[0]).not.toContain("1800w")
  })

  it("imageAsPortrait with orientation='landscape' prop - renders img with landscape breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortrait orientation="landscape">
          <R2Image namespace="test" name="test" />
        </ImageAsPortrait>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectLandscapeBreakpoints(srcSets[0])
  })

  it("imageAsPortrait with orientation='panorama' prop - renders img with panorama breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortrait orientation="panorama">
          <R2Image namespace="test" name="test" />
        </ImageAsPortrait>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPanoramaBreakpoints(srcSets[0])
  })

  it("imageAsPortrait with orientation='portrait' prop (explicit) - renders img with portrait breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortrait orientation="portrait">
          <R2Image namespace="test" name="test" />
        </ImageAsPortrait>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPortraitBreakpoints(srcSets[0])
  })

  it("imageAsLandscapeOnTheLeft with orientation='portrait' prop - renders img with portrait breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsLandscapeOnTheLeft orientation="portrait">
          <R2Image namespace="test" name="test" />
        </ImageAsLandscapeOnTheLeft>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPortraitBreakpoints(srcSets[0])
  })

  it("imageAsLandscapeOnTheRight with orientation='portrait' prop - renders img with portrait breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsLandscapeOnTheRight orientation="portrait">
          <R2Image namespace="test" name="test" />
        </ImageAsLandscapeOnTheRight>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectPortraitBreakpoints(srcSets[0])
  })

  it("imageAsPortraitOnTheLeft with orientation='landscape' prop - renders img with landscape breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortraitOnTheLeft orientation="landscape">
          <R2Image namespace="test" name="test" />
        </ImageAsPortraitOnTheLeft>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectLandscapeBreakpoints(srcSets[0])
  })

  it("imageAsPortraitOnTheRight with orientation='landscape' prop - renders img with landscape breakpoints", () => {
    const tree = renderer
      .create(
        <ImageAsPortraitOnTheRight orientation="landscape">
          <R2Image namespace="test" name="test" />
        </ImageAsPortraitOnTheRight>
      )
      .toJSON()
    const srcSets = findImgSrcSets(tree)
    expect(srcSets).toHaveLength(1)
    expectLandscapeBreakpoints(srcSets[0])
  })
})
