import React from "react"
import { PageProps } from "gatsby"
import i18n from "i18next"
import SEO from "../../../components/layout/seo"
import { useCustomTranslation } from "../../../i18n-hook"
import { Comments } from "../../../components/core/comments"
import { isLinkPublished } from "../../../components/core/links/links.utils"
import translationFr from "../../../locales/fr/asia/cambodia/kampong-phluk.json"
import translationEn from "../../../locales/en/asia/cambodia/kampong-phluk.json"
import { CambodiaBlogLayout, CambodiaHeadline, CambodiaTitle } from "../../../components/core/asia/cambodia/cambodia"
import {
  How,
  HowLong,
  HowMuch,
  Introduction,
  SectionContent,
  Visit,
  WhatTimeOfYear,
  Where,
} from "../../../components/core/section"
import { Conclusion } from "../../../components/core/conclusion"
import { Divider } from "../../../components/core/divider"
import { Quote } from "../../../components/core/quote"
import {
  ImageAsLandscape,
  R2Image,
  GroupOfImages,
  TwoImagesSameSizeOrToGroup,
  ImageAsPortrait,
  ImageAsPortraitOnTheLeft,
  ImageAsPortraitOnTheRight,
} from "../../../components/images/layout"
import { buildR2ImageUrl } from "../../../components/images/r2-image"

const namespace = "asia/cambodia/kampong-phluk"
const id = "kampong-phluk"
i18n.addResourceBundle("fr", namespace, translationFr)
i18n.addResourceBundle("en", namespace, translationEn)

const IndexPage: React.FunctionComponent<PageProps> = ({ location }) => {
  const { t, i18n } = useCustomTranslation([namespace, "common"])
  const title = t(`common:country.cambodia.card.${id}`)

  return (
    <>
      <SEO
        title={title}
        fullTitle={t("full-title")}
        socialNetworkDescription={t("social-network-description")}
        googleDescription={t("google-description")}
        namespace={namespace}
        r2ImageName="kampong-phluk-stilt-houses-boats"
        location={location}
        noindex={!isLinkPublished(id)}
      />
      <CambodiaBlogLayout page={id} location={location}>
        <CambodiaTitle title={title} linkId={id} />
        <ImageAsLandscape>
          <R2Image namespace={namespace} name="kampong-phluk-stilt-houses-boats" aspectRatio={3 / 2} loading="eager" />
        </ImageAsLandscape>
        <Quote>{t("quote")}</Quote>
        <Divider />
        <Introduction>{t("introduction")}</Introduction>
        <Divider />
        <Where title={t("where.title")}>
          <p>{t("where.part1")}</p>
        </Where>
        <WhatTimeOfYear title={t("what-time-of-year.title")}>
          <p>{t("what-time-of-year.part1")}</p>
          <p>{t("what-time-of-year.part2")}</p>
          <p>{t("what-time-of-year.part3")}</p>
          <p>{t("what-time-of-year.part4")}</p>
        </WhatTimeOfYear>
        <HowLong title={t("how-long.title")}>
          <p>{t("how-long.part1")}</p>
        </HowLong>
        <How title={t("how.title")}>
          <p>{t("how.part1")}</p>
          <p>{t("how.part2")}</p>
        </How>
        <HowMuch title={t("how-much.title")}>
          <p>{t("how-much.part1")}</p>
        </HowMuch>
        <SectionContent>
          <h2>{t("where-to-book.title")}</h2>
          <p>{t("where-to-book.part1")}</p>
          <p>{t("where-to-book.part2")}</p>
          <p>{t("where-to-book.part3")}</p>
        </SectionContent>
        <Divider />
        <Visit>
          <CambodiaHeadline>{t("visit.title")}</CambodiaHeadline>
          <SectionContent>
            <p>{t("visit.part1")}</p>
            <p>{t("visit.part2")}</p>
          </SectionContent>
          <Divider />
          <CambodiaHeadline>{t("visit1.title")}</CambodiaHeadline>
          <Divider />
          <SectionContent>
            <p>{t("visit1.part1")}</p>
            <p>{t("visit1.part2")}</p>
            <p>{t("visit1.part3")}</p>
            <GroupOfImages>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="kampong-phluk-dirt-road-stall" aspectRatio={4 / 3} />
              </ImageAsLandscape>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="kampong-phluk-dirt-road-canal" aspectRatio={4 / 3} />
              </ImageAsLandscape>
            </GroupOfImages>
            <p>{t("visit1.part4")}</p>
            <GroupOfImages>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-grounded-wooden-boats" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="kampong-phluk-wooden-boats-riverbank" aspectRatio={3 / 4} />
              </TwoImagesSameSizeOrToGroup>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-boatman-pushing-boat" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="kampong-phluk-boatman-green-boat" aspectRatio={3 / 4} />
              </TwoImagesSameSizeOrToGroup>
            </GroupOfImages>
            <p>{t("visit1.part5")}</p>
            <p>{t("visit1.part6")}</p>
          </SectionContent>
          <Divider />
          <CambodiaHeadline>{t("visit2.title")}</CambodiaHeadline>
          <Divider />
          <SectionContent>
            <p>{t("visit2.part1")}</p>
            <p>{t("visit2.part2")}</p>
            <p>{t("visit2.part3")}</p>
            <GroupOfImages>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-wooden-boats-river" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="kampong-phluk-blue-boat-stilts" aspectRatio={3 / 4} />
              </TwoImagesSameSizeOrToGroup>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="kampong-phluk-children-swimming-boats" aspectRatio={3 / 4} />
              </ImageAsPortrait>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="kampong-phluk-boy-wading-river" aspectRatio={0.78} />
              </ImageAsPortrait>
            </GroupOfImages>
          </SectionContent>
          <Divider />
          <CambodiaHeadline>{t("visit3.title")}</CambodiaHeadline>
          <Divider />
          <SectionContent>
            <p>{t("visit3.part1")}</p>
            <p>{t("visit3.part2")}</p>
            <p>{t("visit3.part3")}</p>
            <p>{t("visit3.part4")}</p>
            <p>{t("visit3.part5")}</p>
            <p>{t("visit3.part6")}</p>
            <GroupOfImages>
              <ImageAsPortraitOnTheLeft>
                <R2Image namespace={namespace} name="kampong-phluk-stilt-houses-river" aspectRatio={3 / 4} />
              </ImageAsPortraitOnTheLeft>
              <ImageAsPortraitOnTheRight>
                <R2Image namespace={namespace} name="kampong-phluk-stilt-village-boats" aspectRatio={3 / 4} />
              </ImageAsPortraitOnTheRight>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="kampong-phluk-colorful-passenger-boat" aspectRatio={3 / 4} />
              </ImageAsPortrait>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-blue-stilt-building" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="kampong-phluk-wooden-stilt-structure" aspectRatio={3 / 4} />
              </TwoImagesSameSizeOrToGroup>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-wooden-boat-shacks" aspectRatio={9 / 16} />
                <R2Image namespace={namespace} name="kampong-phluk-stilt-houses-riverbank" aspectRatio={9 / 16} />
              </TwoImagesSameSizeOrToGroup>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-riverbank-boats-shrine" aspectRatio={9 / 16} />
                <R2Image namespace={namespace} name="kampong-phluk-bamboo-stilt-dwellings" aspectRatio={9 / 16} />
              </TwoImagesSameSizeOrToGroup>
              <ImageAsPortraitOnTheLeft>
                <R2Image namespace={namespace} name="kampong-phluk-bamboo-bridge-riverbank" aspectRatio={3 / 4} />
              </ImageAsPortraitOnTheLeft>
              <ImageAsPortraitOnTheRight>
                <R2Image namespace={namespace} name="kampong-phluk-stilt-house-bridge" aspectRatio={3 / 4} />
              </ImageAsPortraitOnTheRight>
              <ImageAsPortrait>
                <R2Image namespace={namespace} name="kampong-phluk-children-wooden-canoes" aspectRatio={3 / 4} />
              </ImageAsPortrait>
            </GroupOfImages>
            <p>{t("visit3.part7")}</p>
            <p>{t("visit3.part8")}</p>
            <p>{t("visit3.part9")}</p>
            <p>{t("visit3.part10")}</p>
            <p>{t("visit3.part11")}</p>
            <GroupOfImages>
              <TwoImagesSameSizeOrToGroup>
                <R2Image namespace={namespace} name="kampong-phluk-fisherman-flooded-field" aspectRatio={3 / 4} />
                <R2Image namespace={namespace} name="kampong-phluk-floating-house-lake" aspectRatio={9 / 16} />
              </TwoImagesSameSizeOrToGroup>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="tonle-sap-floating-houses-lake" aspectRatio={16 / 9} />
              </ImageAsLandscape>
              <ImageAsLandscape>
                <R2Image namespace={namespace} name="kampong-phluk-crocodile-farm-pen" aspectRatio={16 / 9} />
              </ImageAsLandscape>
            </GroupOfImages>
            <p>{t("visit3.part12")}</p>
            <p>{t("visit3.part13")}</p>
            <ImageAsLandscape>
              <R2Image namespace={namespace} name="kampong-phluk-tour-boats-village" aspectRatio={2.53} />
            </ImageAsLandscape>
            <Divider />
            <p>{t("visit3.part14")}</p>
            <p>{t("visit3.part15")}</p>
          </SectionContent>
        </Visit>
        <Divider />
        <Conclusion>
          <p>{t("conclusion")}</p>
          <ul>
            <li>{t("question1")}</li>
            <li>{t("question2")}</li>
          </ul>
          <p>{t("love")}</p>
        </Conclusion>
        <Divider />
        <Comments
          collectionName={namespace}
          location={location}
          facebookQuote={`${t("facebook.part1")}\n${t("facebook.part2")}`}
          pinterest={{
            description: t("pinterest"),
            nodes:
              i18n.languageCode === "fr"
                ? [
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-fr1")}
                      key="cardFr1"
                      alt="Carte Pinterest : Village flottant de Kampong Phluk"
                    />,
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-fr2")}
                      key="cardFr2"
                      alt="Carte Pinterest : Village flottant de Kampong Phluk"
                    />,
                  ]
                : [
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-en1")}
                      key="cardEn1"
                      alt="Pinterest Card: Kampong Phluk Floating Village"
                    />,
                    <img
                      src={buildR2ImageUrl(namespace, "pinterest-card-en2")}
                      key="cardEn2"
                      alt="Pinterest Card: Kampong Phluk Floating Village"
                    />,
                  ],
          }}
        />
      </CambodiaBlogLayout>
    </>
  )
}

export default IndexPage
