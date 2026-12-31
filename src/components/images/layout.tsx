import React, { FunctionComponent, HTMLAttributes, useContext, useEffect, useState, ImgHTMLAttributes } from "react"
import { css, SerializedStyles } from "@emotion/react"
import styled from "@emotion/styled"
import { useWindowSize } from "../hooks/useWindowSize"
import { cloneElement } from "../core/cloneElement"
import { mediumEnd, mediumStart, mobileEnd, primaryColor, smallEnd, smallStart } from "../core/variables"
import { MenuContext } from "../layout/menu.context"
import { buildCurrentSharedUrl, buildPinterestUrl, buildSharedUrl } from "../../utils"
import { PageProps } from "gatsby"
import { ApplicationContext } from "../application"
import { useCustomTranslation } from "../../i18n-hook"
import { buildR2SrcSet, buildR2ImagePath, buildR2Path, buildR2ImageUrl, buildR2SrcSetFromPath } from "./r2-image"

type Orientation = "landscape" | "portrait" | "panorama"

const BREAKPOINTS: Record<Orientation, number[]> = {
  landscape: [1800, 1200, 600],
  portrait: [1200, 600],
  panorama: [2400, 1800, 1200, 600],
}

const DEFAULT_RATIOS: Record<Orientation, number> = {
  landscape: 1.5, // 3:2
  portrait: 2 / 3, // 2:3 = 0.667
  panorama: 2.0, // 2:1 typical panorama
}

// Portrait sizes: cap at 800px to avoid downloading huge 1200w files for narrow columns
// Panorama: full viewport width
const DEFAULT_SIZES: Record<Orientation, string> = {
  landscape: "(max-width: 1800px) 100vw, 1800px",
  portrait: "(max-width: 800px) 100vw, 800px",
  panorama: "100vw",
}

// Shared helper: inject orientation into R2Image children
// Only injects if orientation not already explicitly set on the child
export function injectOrientation(children: React.ReactNode, orientation: Orientation) {
  return React.Children.map(children, (child) => {
    if (React.isValidElement(child) && child.type === R2Image) {
      // Only inject if orientation not already explicitly set
      const hasExplicitOrientation = child.props.orientation !== undefined
      if (hasExplicitOrientation) {
        return child
      }
      return React.cloneElement(child, { orientation })
    }
    return child
  })
}

interface R2ImageProps extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "srcSet" | "sizes"> {
  /** Namespace/path prefix in R2 (e.g., "asia/cambodia/angkor-wat") - also used for i18n namespace */
  namespace?: string
  /** Photo name/slug (e.g., "angkor-wat-spires") - combined with namespace to form full path */
  name?: string
  /** Legacy: full image path (used if namespace/name not provided) */
  image?: string
  /** Alt text for accessibility (if not using translation) */
  alt?: string
  /** Orientation - auto-sets breakpoints, ratio, and sizes */
  orientation?: Orientation
  /** Breakpoint widths (overrides orientation default) */
  breakpoints?: number[]
  /** Custom sizes attribute (overrides orientation default) */
  sizes?: string
  /** Loading strategy */
  loading?: "lazy" | "eager"
  /** Aspect ratio for placeholder (width/height) - overrides orientation default */
  aspectRatio?: number
  /** Css style for image */
  imageStyle?: React.CSSProperties
  /** Emotion css prop for wrapper styling */
  css?: SerializedStyles
}

export const R2Image: FunctionComponent<R2ImageProps> = ({
  namespace,
  name,
  image,
  alt,
  orientation = "landscape",
  breakpoints,
  sizes,
  loading = "lazy",
  aspectRatio,
  className = "",
  style = {},
  imageStyle = {},
  css,
  ...imgProps
}) => {
  // Build image path from namespace + name, or use legacy image prop
  const imagePath = image ?? (namespace && name ? buildR2Path(namespace, name) : "")
  if (!imagePath) {
    throw new Error("R2Image requires either `image` prop or both `namespace` and `name` props")
  }

  // Use custom translation hook with namespace + common
  const { t } = useCustomTranslation(namespace ? [namespace, "common"] : ["common"])

  // Auto-generate alt from translation if name provided (keys are under "photos" namespace)
  const effectiveAlt = alt ?? (name ? t(`photos.${name}`) : "") ?? ""

  const effectiveBreakpoints = breakpoints ?? BREAKPOINTS[orientation]
  const effectiveSizes = sizes ?? DEFAULT_SIZES[orientation]
  const effectiveRatio = aspectRatio ?? DEFAULT_RATIOS[orientation]
  const srcSet =
    namespace && name
      ? buildR2SrcSet(namespace, name, effectiveBreakpoints)
      : buildR2SrcSetFromPath(imagePath, effectiveBreakpoints)

  // Dynamic fallback: prefer 1200w (-lg) if available, else largest breakpoint
  const fallbackWidth = effectiveBreakpoints.includes(1200) ? 1200 : Math.max(...effectiveBreakpoints)
  const fallbackSrc =
    namespace && name ? buildR2ImageUrl(namespace, name, fallbackWidth) : buildR2ImagePath(imagePath, fallbackWidth)

  // Width/height for crawlers & early layout (match fallbackSrc dimensions)
  const fallbackHeight = Math.round(fallbackWidth / effectiveRatio)

  const placeholderStyle = { paddingBottom: `${(1 / effectiveRatio) * 100}%` }
  const fetchPriority = loading === "eager" ? "high" : undefined
  const finalImgProps = fetchPriority ? { ...imgProps, fetchPriority } : imgProps

  return (
    <div
      className={`r2-image-wrapper ${className}`}
      css={css}
      style={{
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      {/* Aspect ratio placeholder */}
      <div aria-hidden="true" style={placeholderStyle} />
      {/* Responsive WebP - simple img with srcSet, no picture/noscript needed */}
      <img
        src={fallbackSrc}
        srcSet={srcSet}
        sizes={effectiveSizes}
        alt={effectiveAlt}
        loading={loading}
        decoding="async"
        width={fallbackWidth}
        height={fallbackHeight}
        {...finalImgProps}
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center center",
          opacity: 1,
          transition: "opacity 0.3s ease",
          ...imageStyle,
        }}
      />
    </div>
  )
}

const ImageTitle: React.FunctionComponent<HTMLAttributes<any>> = ({ children, className = "tc ttu" }) => {
  return <div className={`image-title ${className}`}>{children}</div>
}

const creditStyle = css`
  .credit {
    position: absolute;
    opacity: 0.8;
    bottom: 0.4px; // it looks a bit cleaner with this ?
    right: 0.4px; // it looks a bit cleaner with this ?
    background-color: black;
    line-height: initial;
    color: white;
    font-size: 0.7rem;
  }
`
const margin = css`
  @media (max-width: ${mobileEnd}) {
    flex-direction: row;
  }
  & > *:not(:last-of-type) {
    margin-right: 0.725rem;
  }
  & > *:not(:first-of-type) {
    margin-left: 0.725rem;
  }
  @media (max-width: ${mobileEnd}) {
    & > *:not(:last-of-type) {
      margin-right: 5px;
    }
    & > *:not(:first-of-type) {
      margin-left: 5px;
    }
  }
  @media (min-width: ${smallStart}) and (max-width: ${smallEnd}) {
    & > *:not(:last-of-type) {
      margin-right: 7.5px;
    }
    & > *:not(:first-of-type) {
      margin-left: 7.5px;
    }
  }
  @media (min-width: ${mediumStart}) and (max-width: ${mediumEnd}) {
    & > *:not(:last-of-type) {
      margin-right: 10px;
    }
    & > *:not(:first-of-type) {
      margin-left: 10px;
    }
  }
`

const allButLastImageStyle = css`
  // needed for ImageAsTwoLandscapeLeftAndOnePortraitRight under GroupOfImages
  margin-bottom: 0;
  .image-layout {
    margin-bottom: 0px;
  }
`
const allButFirstImageStyle = css`
  &.image-layout {
    margin-top: 1.3rem;
  }
  @media (max-width: ${mobileEnd}) {
    &.image-layout {
      margin-top: 10px;
    }
  }
  @media (min-width: ${smallStart}) and (max-width: ${smallEnd}) {
    &.image-layout {
      margin-top: 15px;
    }
  }
  @media (min-width: ${mediumStart}) and (max-width: ${mediumEnd}) {
    &.image-layout {
      margin-top: 20px;
    }
  }
`
export const GroupOfImages: FunctionComponent<{ className?: string }> = ({ children, className = "" }) => {
  const size = React.Children.count(children)
  return (
    <>
      {React.Children.map(children, (child, index) => {
        if (!React.isValidElement(child)) return child
        if (index > 0 && index < size - 1) {
          return cloneElement(child, {
            css: css(allButLastImageStyle, allButFirstImageStyle, child.props.css),
            className: className + " " + (child.props.className || ""),
          })
        } else if (index === 0) {
          return cloneElement(child, {
            css: css(allButLastImageStyle, child.props.css),
            className: className + " " + (child.props.className || ""),
          })
        } else if (index === size - 1) {
          return cloneElement(child, {
            css: css(allButFirstImageStyle, child.props.css),
            className: className + " " + (child.props.className || ""),
          })
        }
        throw new Error("Damned")
      })}
    </>
  )
}

const imageAsPortraitStyle = css`
  .gatsby-image-wrapper,
  .r2-image-wrapper {
    max-height: calc(100vh - 40px);
  }
  max-width: 600px;
  margin-right: auto;
  margin-left: auto;
  ${creditStyle}
`
export const ImageAsPortrait: FunctionComponent<
  HTMLAttributes<any> & {
    credit?: React.ReactNode
    titlePosition?: TitlePosition
    orientation?: "portrait" | "landscape" | "panorama"
  }
> = ({ children, className = "", credit, title, titlePosition = "bottom", orientation = "portrait" }) => {
  const { instagramInAppBrowser } = useContext(ApplicationContext)
  const [style, setStyle] = useState(css``)
  useEffect(() => {
    // see application.tsx for explanations
    if (instagramInAppBrowser)
      setStyle(
        css`
          .gatsby-image-wrapper.gatsby-image-wrapper,
          .r2-image-wrapper {
            max-height: ${window.innerHeight - 40}px;
          }
        `
      )
  }, [instagramInAppBrowser])
  return (
    <div css={[imageAsPortraitStyle, style]} className={`${className} image-layout`}>
      {title && titlePosition === "top" && <ImageTitle>{title}</ImageTitle>}
      <div className="flex relative image-layout-image-container">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && child.type === R2Image) {
            return React.cloneElement(child, { orientation })
          }
          return child
        })}
        {credit && <div className="credit">{credit}</div>}
      </div>
      {title && titlePosition === "bottom" && <ImageTitle>{title}</ImageTitle>}
    </div>
  )
}
const pinterestImageStyle = css`
  ${margin}
  margin-bottom: 1.3rem;
  > div {
    width: 100%;
    max-width: 350px;
  }
  .pin {
    bottom: 10px;
    right: 10px;
    z-index: 10;
    padding: 2px 0.75rem;
    background-color: lightgray;
    opacity: 0;
    transition: opacity 0.3s linear;
  }
  > div:hover .overlay,
  > div.active .overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: black;
    opacity: 0.15;
    z-index: 5;
    pointer-events: none;
  }
  > div.active .pin,
  > div:hover .pin {
    opacity: 0.9;
  }
  @media (max-width: ${mobileEnd}) {
    flex-direction: column;
    align-items: center;
    > div {
      margin: 0;
    }
    > div:not(:first-of-type) {
      margin-left: 0;
    }
    > div:not(:last-of-type) {
      margin-bottom: 1.3rem;
      margin-right: 0;
    }
  }
`
interface PinterestImageElementProps {
  selectedPin: string
  onSelectPin: (pin: string) => void
  location: PageProps["location"]
  description: string
}
const PinterestImageElement: FunctionComponent<PinterestImageElementProps> = ({
  children,
  selectedPin,
  onSelectPin,
  location,
  description,
}) => {
  const [path, setPath] = useState("")

  const url = buildPinterestUrl({
    url: buildCurrentSharedUrl(location),
    description,
    media: React.isValidElement(children) && children.props.src ? children.props.src : buildSharedUrl(location, path),
  })
  if (!React.isValidElement(children)) return null
  return (
    <div
      className={`relative ${children.props.image === selectedPin ? "active" : ""}`}
      onClick={(event) => {
        event.stopPropagation()
        onSelectPin(children.props.image)
      }}
    >
      <div className="overlay" />
      <a className="absolute z-index ttu pin" href={url} target="_blank" rel="noopener noreferrer">
        Pin
      </a>
      {cloneElement(children, {
        onLoad: setPath,
      })}
    </div>
  )
}

export const PinterestImage: FunctionComponent<HTMLAttributes<any> & PinterestImageElementProps> = ({
  children,
  className,
  selectedPin,
  onSelectPin,
  location,
  description,
}) => {
  return (
    <div css={pinterestImageStyle} className={`${className} flex relative justify-center`}>
      {React.Children.map(children, (child, index) => {
        return (
          <PinterestImageElement
            key={index}
            selectedPin={selectedPin}
            onSelectPin={onSelectPin}
            location={location}
            description={description}
          >
            {child}
          </PinterestImageElement>
        )
      })}
    </div>
  )
}

const imageAsLandscapeStyle = css`
  .gatsby-image-wrapper,
  .r2-image-wrapper {
    max-height: calc(100vh - 40px);
  }
  ${creditStyle}
`
type TitlePosition = "bottom" | "top"
export const ImageAsLandscape: FunctionComponent<
  HTMLAttributes<any> & { credit?: React.ReactNode; titlePosition?: TitlePosition; titleClassName?: string }
> = ({ children, className = "", credit, title, titlePosition = "bottom", titleClassName }) => {
  const { instagramInAppBrowser } = useContext(ApplicationContext)
  const [style, setStyle] = useState(css``)
  useEffect(() => {
    // see application.tsx for explanations
    if (instagramInAppBrowser)
      setStyle(
        css`
          .gatsby-image-wrapper.gatsby-image-wrapper,
          .r2-image-wrapper {
            max-height: ${window.innerHeight - 40}px;
          }
        `
      )
  }, [instagramInAppBrowser])

  // Auto-inject orientation="landscape" into R2Image children
  const childrenWithOrientation = React.Children.map(children, (child) => {
    if (React.isValidElement(child) && child.type === R2Image) {
      return React.cloneElement(child, { orientation: "landscape" })
    }
    return child
  })

  return (
    <div css={[imageAsLandscapeStyle, style]} className={`${className} image-layout`}>
      {title && titlePosition === "top" && <ImageTitle className={titleClassName}>{title}</ImageTitle>}
      <div className="flex justify-center relative image-layout-image-container">
        {childrenWithOrientation}
        {credit && <div className="credit">{credit}</div>}
      </div>
      {title && titlePosition === "bottom" && <ImageTitle className={titleClassName}>{title}</ImageTitle>}
    </div>
  )
}

export const Panorama: FunctionComponent<
  HTMLAttributes<any> & { credit?: React.ReactNode; titlePosition?: TitlePosition; titleClassName?: string }
> = ({ children, className = "", credit, title, titlePosition = "bottom", titleClassName }) => {
  const { instagramInAppBrowser } = useContext(ApplicationContext)
  const [style, setStyle] = useState(css``)
  useEffect(() => {
    if (instagramInAppBrowser)
      setStyle(
        css`
          .gatsby-image-wrapper.gatsby-image-wrapper,
          .r2-image-wrapper {
            max-height: ${window.innerHeight - 40}px;
          }
        `
      )
  }, [instagramInAppBrowser])

  return (
    <div css={[imageAsLandscapeStyle, panoramaStyle, style]} className={`${className} image-layout`}>
      {title && titlePosition === "top" && <ImageTitle className={titleClassName}>{title}</ImageTitle>}
      <div className="flex justify-center relative image-layout-image-container">
        {injectOrientation(children, "panorama")}
        {credit && <div className="credit">{credit}</div>}
      </div>
      {title && titlePosition === "bottom" && <ImageTitle className={titleClassName}>{title}</ImageTitle>}
    </div>
  )
}

const panoramaStyle = css`
  @media (min-width: ${mediumStart}) {
    width: 100vw;
    margin-left: 50%;
    transform: translateX(-50%);
    .gatsby-image-wrapper,
    .r2-image-wrapper {
      max-height: 70vh;
    }
  }
`

const twoImagesSameSizeStyles = css`
  margin-right: auto;
  margin-left: auto;
  .panel-image {
    // add min-height otherwise if there are two images with different dimensions, they don't take the same height
    min-height: min(100%, calc(100vh - 40px));
    max-height: calc(100vh - 40px);
  }
  & .left-panel {
    flex-basis: 100%;
  }
  & .right-panel {
    flex-basis: 100%;
  }
  ${margin}
`
export const TwoImagesSameSize: FunctionComponent<
  HTMLAttributes<any> & { title1?: string; title2?: string; titleClassName?: string }
> = ({ children, className, title1, title2, titleClassName }) => {
  if (!children || !Array.isArray(children) || children.length !== 2)
    throw new Error("This component expect 2 children")
  const { instagramInAppBrowser } = useContext(ApplicationContext)
  const [style, setStyle] = useState(css``)
  useEffect(() => {
    // see application.tsx for explanations
    if (instagramInAppBrowser)
      setStyle(
        css`
          .panel-image.panel-image {
            max-height: ${window.innerHeight - 40}px;
          }
        `
      )
  }, [instagramInAppBrowser])
  return (
    <div className={`flex image-layout ${className}`} css={[twoImagesSameSizeStyles, style]}>
      <div className="left-panel">
        <div className="flex panel-image">{injectOrientation(children[0], "portrait")}</div>
        {title1 && <ImageTitle className={titleClassName}>{title1}</ImageTitle>}
      </div>
      <div className="right-panel">
        <div className="flex panel-image">{injectOrientation(children[1], "portrait")}</div>
        {title2 && <ImageTitle className={titleClassName}>{title2}</ImageTitle>}
      </div>
    </div>
  )
}

export const TwoImagesLeftBigger = styled(TwoImagesSameSize)`
  & .left-panel {
    flex-basis: 65%;
  }
  & .right-panel {
    flex-basis: 35%;
  }
`
export const TwoImagesRightBigger = styled(TwoImagesSameSize)`
  & .left-panel {
    flex-basis: 35%;
  }
  & .right-panel {
    flex-basis: 65%;
  }
`
// this component will adapt to smaller devices and display images in different rows when the device is too small
export const TwoImagesSameSizeOrToGroup: FunctionComponent<
  HTMLAttributes<any> & { title1?: string; title2?: string; titleClassName?: string; orientation?: Orientation }
> = ({ children, className = "", title1, title2, titleClassName, orientation = "portrait" }) => {
  const { windowWidth: width } = useWindowSize()
  if (!children || !Array.isArray(children) || children.length !== 2)
    throw new Error("This component expect 2 children")
  return width <= 768 ? (
    <GroupOfImages className={className}>
      <ImageAsLandscape title={title1} titleClassName={titleClassName}>
        {injectOrientation(children[0], orientation)}
      </ImageAsLandscape>
      <ImageAsLandscape title={title2} titleClassName={titleClassName}>
        {injectOrientation(children[1], orientation)}
      </ImageAsLandscape>
    </GroupOfImages>
  ) : (
    <TwoImagesSameSize className={className} title1={title1} title2={title2} titleClassName={titleClassName}>
      {injectOrientation(children[0], orientation)}
      {injectOrientation(children[1], orientation)}
    </TwoImagesSameSize>
  )
}

export const TwoImagesSameSizeOrToGroupContainOnSmallScreen = styled(TwoImagesSameSizeOrToGroup)`
  @media (min-width: ${smallStart} and max-width: ${smallEnd}) {
    img {
      // applying this on mid-size screen (roughly screens where  height and width are close), because object-fit: cover zoom too much on the content
      // using important because the object-fit is applied as style
      object-fit: contain !important;
    }
  }
`

const imageAsLandscapeOnTheLeft = css`
  &.image-layout {
    max-width: 65%;
  }
  ${creditStyle}
`
export const ImageAsLandscapeOnTheLeft: FunctionComponent<
  HTMLAttributes<any> & {
    credit?: React.ReactNode
    titlePosition?: TitlePosition
    orientation?: "portrait" | "landscape" | "panorama"
  }
> = ({ children, className, title, credit, titlePosition = "bottom", orientation = "landscape" }) => {
  const { instagramInAppBrowser } = useContext(ApplicationContext)
  const [style, setStyle] = useState(css``)
  useEffect(() => {
    // see application.tsx for explanations
    if (instagramInAppBrowser)
      setStyle(
        css`
          .gatsby-image-wrapper.gatsby-image-wrapper,
          .r2-image-wrapper {
            max-height: ${window.innerHeight - 40}px;
          }
        `
      )
  }, [instagramInAppBrowser])
  return (
    <div className={`image-layout ${className}`} css={[imageAsLandscapeOnTheLeft, style]}>
      {title && titlePosition === "top" && <ImageTitle>{title}</ImageTitle>}
      <div className="flex relative image-layout-image-container">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && child.type === R2Image) {
            return React.cloneElement(child, { orientation })
          }
          return child
        })}
        {credit && <div className="credit">{credit}</div>}
      </div>
      {title && titlePosition === "bottom" && <ImageTitle>{title}</ImageTitle>}
    </div>
  )
}
export const ImageAsLandscapeOnTheRight = styled(ImageAsLandscapeOnTheLeft)`
  &.image-layout {
    margin-left: auto;
  }
`

const imageAsPortraitOnTheLeft = css`
  .gatsby-image-wrapper,
  .r2-image-wrapper {
    max-height: calc(100vh - 40px);
  }
  max-width: 65%;
  ${creditStyle}
`

export const ImageAsPortraitOnTheLeft: FunctionComponent<
  HTMLAttributes<any> & {
    credit?: React.ReactNode
    titlePosition?: TitlePosition
    orientation?: "portrait" | "landscape" | "panorama"
  }
> = ({ children, className, title, credit, titlePosition = "bottom", orientation = "portrait" }) => {
  const { instagramInAppBrowser } = useContext(ApplicationContext)
  const [style, setStyle] = useState(css``)
  useEffect(() => {
    if (instagramInAppBrowser)
      setStyle(
        css`
          .gatsby-image-wrapper.gatsby-image-wrapper,
          .r2-image-wrapper {
            max-height: ${window.innerHeight - 40}px;
          }
        `
      )
  }, [instagramInAppBrowser])

  return (
    <div className={`image-layout ${className}`} css={[imageAsPortraitOnTheLeft, style]}>
      {title && titlePosition === "top" && <ImageTitle>{title}</ImageTitle>}
      <div className="flex relative image-layout-image-container">
        {React.Children.map(children, (child) => {
          if (React.isValidElement(child) && child.type === R2Image) {
            return React.cloneElement(child, { orientation })
          }
          return child
        })}
        {credit && <div className="credit">{credit}</div>}
      </div>
      {title && titlePosition === "bottom" && <ImageTitle>{title}</ImageTitle>}
    </div>
  )
}

export const ImageAsPortraitOnTheRight = styled(ImageAsPortraitOnTheLeft)`
  &.image-layout {
    margin-left: auto;
  }
`

const imageAsTwoLandscapeLeftAndOnePortraitRightStyle = css`
  align-items: flex-start;
  & .left-panel {
    flex-basis: 100%;
  }
  & .right-panel {
    flex-basis: 100%;
  }

  ${margin}
  .right-panel {
    padding-top: 1.3rem; // to align correctly
    margin-top: auto;
    margin-bottom: auto;
  }
`
const additionalMargin = css`
  margin-bottom: 1.3rem;
`
export const ImageAsTwoLandscapeLeftAndOnePortraitRight: FunctionComponent<HTMLAttributes<any>> = ({
  children,
  className,
}) => {
  const { windowWidth: width } = useWindowSize()
  if (!children || !Array.isArray(children) || children.length !== 3)
    throw new Error("This component expect 3 children")
  return (
    <div
      className={`flex ${width <= 768 ? "flex-column" : ""} w-100 ${className}`}
      css={css(imageAsTwoLandscapeLeftAndOnePortraitRightStyle, width > 768 ? additionalMargin : null)}
    >
      <div className={`flex flex-column ${width <= 768 ? "w-100" : "w-50"} left-panel`}>
        <GroupOfImages>
          <ImageAsPortrait className="w-100">{children[0]}</ImageAsPortrait>
          <ImageAsPortrait className="w-100">{children[1]}</ImageAsPortrait>
          {width <= 768 ? <ImageAsLandscape className="w-100">{children[2]}</ImageAsLandscape> : null}
        </GroupOfImages>
      </div>
      {width > 768 ? <div className="w-50 flex flex-grow-0 items right-panel">{children[2]}</div> : null}
    </div>
  )
}

const medallionDimension = "240px"
const imageAsMedallionStyle = css`
  position: relative;
  border-radius: 50%;
  width: ${medallionDimension};
  height: ${medallionDimension};
  overflow: hidden;
  border: 6px solid transparent;
  transition: border 100ms linear;
  &.mobile,
  &:hover {
    border: 6px solid ${primaryColor};
  }
  &:hover span {
    height: 65px;
    font-size: 1.4rem;
  }
  span {
    background: rgba(0, 0, 0, 0.5);
    font-size: 1.2rem;
    color: #fff;
    font-weight: bold;
    text-align: center;
    position: absolute;
    width: 100%;
    bottom: 0;
    height: 55px;
    padding-top: 12px;
    transition: all 300ms linear;
    font-family: auto;
  }
  .gatsby-image-wrapper,
  .r2-image-wrapper,
  img {
    width: ${medallionDimension};
    height: ${medallionDimension};
  }
`
export const ImageAsMedallion: FunctionComponent<HTMLAttributes<any> & { title?: string }> = ({
  children,
  className,
  title,
}) => {
  const { isMobileView } = useContext(MenuContext)

  return (
    <div css={imageAsMedallionStyle} className={`image-as-medallion ${className}${isMobileView ? " mobile" : ""}`}>
      {children}
      {title && <span>{title}</span>}
    </div>
  )
}

export const TitleImage = styled.img`
  width: 24px;
`
export const Anchor = styled.span`
  /*https://stackoverflow.com/questions/10732690/offsetting-an-html-anchor-to-adjust-for-fixed-header/21707103#21707103*/
  :target {
    display: block;
    position: relative;
    /*section bottom margin is 1.45 rem*/
    top: -2.9rem;
    visibility: hidden;
  }
`
