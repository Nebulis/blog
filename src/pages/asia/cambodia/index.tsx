import React, { useContext, useState } from "react"
import SEO from "../../../components/layout/seo"
import angkorWat from "../../../images/asia/cambodia/angkor-wat.svg"
import { getArticles, isLinkPublished } from "../../../components/core/links/links.utils"
import { ApplicationContext } from "../../../components/application"
import {
  CityHomeSection,
  HomeSection,
  HomeSubSection,
  MainTitleSection,
  SectionContent,
  SubHomeSectionTwoLines,
  SubSubHomeSection,
} from "../../../components/core/section"
import { useCustomTranslation } from "../../../i18n-hook"
import { PageProps } from "gatsby"
import { Divider } from "../../../components/core/divider"
import { PageQuote } from "../../../components/core/quote"
import i18n from "i18next"
import indexFr from "../../../locales/fr/asia/cambodia/index.json"
import indexEn from "../../../locales/en/asia/cambodia/index.json"
import {
  ArticlesContainer,
  CityArticleContainer,
  GoToAllArticlesContainer,
  MainCardContainer,
} from "../../../components/layout/layout"
import { ButtonLink } from "../../../components/core/links/link"
import { css } from "@emotion/react"
import { WeatherForHomePage } from "../../../components/core/weather"
import { MouseToolTip, TooltipContent } from "../../../components/core/tooltipPortal"
import { PointOfInterestSection } from "../../../components/core/point-of-interest"
import { TitleImage } from "../../../components/images/layout"
import { CambodiaBlogLayout, cambodiaWeatherEntries } from "../../../components/core/asia/cambodia/cambodia"
import { DiscoverCambodiaCard } from "../../../components/core/asia/cambodia/cambodia.cards"

const namespace = "asia/cambodia/index"
i18n.addResourceBundle("fr", namespace, indexFr)
i18n.addResourceBundle("en", namespace, indexEn)
const currentPageId = "cambodia"

const IndexPage: React.FunctionComponent<PageProps> = ({ location }) => {
  const { development } = useContext(ApplicationContext)
  const { t, i18n } = useCustomTranslation([namespace, "common"])
  const [tooltipLabel, setTooltipLabel] = useState("")
  const country = t("common:country.cambodia.title")
  const articles = getArticles({
    kind: "other",
    tags: ["cambodia"],
    development,
    filter: (cachedLink) => cachedLink.id !== "discover-cambodia",
  })
  const highlights = getArticles({
    kind: "highlight",
    development,
    tags: ["cambodia"],
  })
  return (
    <>
      <SEO
        title={country}
        fullTitle={t("full-title")}
        location={location}
        namespace={namespace}
        r2ImageName="angkor-wat-temple-reflection-pond"
        socialNetworkDescription={t("social-network-description")}
        googleDescription={t("google-description")}
        noindex={!isLinkPublished(currentPageId)}
      />
      <CambodiaBlogLayout page={currentPageId} location={location}>
        <MainTitleSection>
          <TitleImage src={angkorWat} alt="angkor wat" />
          &nbsp;{country}&nbsp;
          <TitleImage src={angkorWat} alt="angkor wat" />
        </MainTitleSection>
        <Divider />
        <SectionContent>
          <PageQuote>{t("introduction.section1")}</PageQuote>
          <PageQuote position="none">{t("introduction.section2")}</PageQuote>
          <PageQuote position="none">{t("introduction.section3")}</PageQuote>
        </SectionContent>
        <Divider />
        <SubSubHomeSection>{t("section1")}</SubSubHomeSection>
        <PointOfInterestSection page={currentPageId} />
        <Divider />
        <CityHomeSection>{t("section2")}</CityHomeSection>
        <MainCardContainer>
          <DiscoverCambodiaCard aspectRatio={4 / 3} />
        </MainCardContainer>
        {highlights.length > 0 && (
          <>
            <Divider />
            <CityHomeSection>{t("section3")}</CityHomeSection>
            <CityArticleContainer>
              {highlights.map(({ card: Card, id }) =>
                Card ? <Card key={id} fluidObject={{ aspectRatio: 4 / 3 }} /> : null
              )}
            </CityArticleContainer>
          </>
        )}
        {articles.length > 0 && (
          <>
            <Divider />
            <HomeSection>{t("inform.title")}</HomeSection>
            <HomeSubSection>{t("inform.subtitle")}</HomeSubSection>
            <ArticlesContainer>
              {articles.map(({ card: Card }, index) =>
                Card ? <Card key={index} fluidObject={{ aspectRatio: 4 / 3 }} /> : null
              )}
            </ArticlesContainer>
          </>
        )}
        <Divider />
        <SubHomeSectionTwoLines title={t("weather")} country={t("weather-country")} />
        <WeatherForHomePage
          css={css`
            tr > td:first-of-type {
              min-width: 160px;
              width: 160px;
            }
          `}
          entries={cambodiaWeatherEntries(i18n.languageCode)}
          onMouseLeave={() => setTooltipLabel("")}
          onMouseEnter={setTooltipLabel}
        />
        <Divider />
        <GoToAllArticlesContainer>
          <ButtonLink to="articles?country=cambodia">{t("common:allArticles")}</ButtonLink>
        </GoToAllArticlesContainer>
        <Divider />
        <MouseToolTip>
          {tooltipLabel ? (
            <TooltipContent>
              {tooltipLabel.split("\n").map((item, index) => {
                return (
                  <span key={index}>
                    {item}
                    <br />
                  </span>
                )
              })}
            </TooltipContent>
          ) : null}
        </MouseToolTip>
      </CambodiaBlogLayout>
    </>
  )
}

export default IndexPage
